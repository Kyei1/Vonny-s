const OrderService = require('../services/orderService');
const { validationResult } = require('express-validator');

class OrderController {
  /**
   * Create a new order
   * POST /api/orders
   */
  static async createOrder(req, res) {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { customerId, employeeId, measurementId, items, notes } = req.body;

      // Validate items array
      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Order must contain at least one item'
        });
      }

      // Validate each item
      for (const item of items) {
        if (!item.materialId || !item.quantity || !item.unitPrice) {
          return res.status(400).json({
            success: false,
            message: 'Each item must have materialId, quantity, and unitPrice'
          });
        }

        if (item.quantity <= 0) {
          return res.status(400).json({
            success: false,
            message: 'Item quantity must be greater than 0'
          });
        }

        if (item.unitPrice <= 0) {
          return res.status(400).json({
            success: false,
            message: 'Item unit price must be greater than 0'
          });
        }
      }

      // Prepare order data
      const orderData = {
        CustomerID: customerId,
        EmployeeID: employeeId,
        measurementId,
        Notes: notes
      };

      // Create the order
      const result = await OrderService.createOrder(orderData, items);

      return res.status(201).json({
        success: true,
        message: 'Order created successfully',
        data: result
      });

    } catch (error) {
      console.error('Error creating order:', error);

      // Handle specific error types
      if (error.message === 'Insufficient stock for some materials') {
        // This error should not occur here as we validate stock before creating order
        // But we'll handle it just in case
        return res.status(400).json({
          success: false,
          message: 'Insufficient stock for some materials',
          error: 'STOCK_INSUFFICIENT'
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Failed to create order',
        error: error.message
      });
    }
  }

  /**
   * Get order by ID
   * GET /api/orders/:id
   */
  static async getOrderById(req, res) {
    try {
      const { id } = req.params;
      const orderId = parseInt(id);

      if (isNaN(orderId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid order ID'
        });
      }

      const order = await OrderService.getOrderById(orderId);

      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found'
        });
      }

      return res.status(200).json({
        success: true,
        data: order
      });

    } catch (error) {
      console.error('Error fetching order:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch order',
        error: error.message
      });
    }
  }

  /**
   * Get all orders with optional filtering
   * GET /api/orders
   */
  static async getOrders(req, res) {
    try {
      const { status, customerId, dateFrom, dateTo, page = 1, limit = 20 } = req.query;

      const filters = {};
      if (status) filters.status = status;
      if (customerId) filters.customerId = parseInt(customerId);
      if (dateFrom) filters.dateFrom = dateFrom;
      if (dateTo) filters.dateTo = dateTo;

      const orders = await OrderService.getOrders(filters);

      // Simple pagination
      const startIndex = (page - 1) * limit;
      const endIndex = page * limit;
      const paginatedOrders = orders.slice(startIndex, endIndex);

      return res.status(200).json({
        success: true,
        data: {
          orders: paginatedOrders,
          pagination: {
            currentPage: parseInt(page),
            totalPages: Math.ceil(orders.length / limit),
            totalOrders: orders.length,
            hasNextPage: endIndex < orders.length,
            hasPrevPage: page > 1
          }
        }
      });

    } catch (error) {
      console.error('Error fetching orders:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch orders',
        error: error.message
      });
    }
  }

  /**
   * Update order status
   * PATCH /api/orders/:id/status
   */
  static async updateOrderStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const orderId = parseInt(id);
      if (isNaN(orderId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid order ID'
        });
      }

      if (!status) {
        return res.status(400).json({
          success: false,
          message: 'Status is required'
        });
      }

      const validStatuses = ['Pending', 'In Progress', 'Completed', 'Delivered', 'Cancelled'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status. Must be one of: ' + validStatuses.join(', ')
        });
      }

      const success = await OrderService.updateOrderStatus(orderId, status);

      if (!success) {
        return res.status(404).json({
          success: false,
          message: 'Order not found'
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Order status updated successfully',
        data: { orderId, status }
      });

    } catch (error) {
      console.error('Error updating order status:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to update order status',
        error: error.message
      });
    }
  }

  /**
   * Cancel an order
   * POST /api/orders/:id/cancel
   */
  static async cancelOrder(req, res) {
    try {
      const { id } = req.params;
      const { reason } = req.body;

      const orderId = parseInt(id);
      if (isNaN(orderId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid order ID'
        });
      }

      if (!reason) {
        return res.status(400).json({
          success: false,
          message: 'Cancellation reason is required'
        });
      }

      const result = await OrderService.cancelOrder(orderId, reason);

      return res.status(200).json({
        success: true,
        message: 'Order cancelled successfully',
        data: result
      });

    } catch (error) {
      console.error('Error cancelling order:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to cancel order',
        error: error.message
      });
    }
  }

  /**
   * Get order statistics
   * GET /api/orders/stats
   */
  static async getOrderStats(req, res) {
    try {
      const db = require('../db/connection');

      // Get total orders
      const totalOrders = await db('Orders').count('* as count').first();

      // Get orders by status
      const ordersByStatus = await db('Orders')
        .select('Status')
        .count('* as count')
        .groupBy('Status');

      // Get total revenue
      const totalRevenue = await db('Orders')
        .sum('TotalAmount as total')
        .first();

      // Get recent orders count (last 30 days)
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const recentOrders = await db('Orders')
        .count('* as count')
        .where('OrderDate', '>=', thirtyDaysAgo)
        .first();

      return res.status(200).json({
        success: true,
        data: {
          totalOrders: totalOrders.count,
          totalRevenue: totalRevenue.total || 0,
          recentOrders: recentOrders.count,
          ordersByStatus: ordersByStatus.reduce((acc, item) => {
            acc[item.Status] = item.count;
            return acc;
          }, {})
        }
      });

    } catch (error) {
      console.error('Error fetching order stats:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch order statistics',
        error: error.message
      });
    }
  }
}

module.exports = OrderController;
