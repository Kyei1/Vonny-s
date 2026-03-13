const db = require('../db/connection');
const DatabaseQueries = require('../db/queries');

class OrderService {
  /**
   * Create a new order with stock safety validation
   * @param {Object} orderData - Order information
   * @param {Array} orderItems - Array of order items with materialId, quantity, unitPrice
   * @returns {Object} Created order with items and remaining stock
   */
  static async createOrder(orderData, orderItems) {
    return await db.transaction(async (trx) => {
      try {
        // 1. Validate stock availability before proceeding
        const stockIssues = await this.validateStockAvailability(orderItems, trx);
        
        if (stockIssues.length > 0) {
          throw new Error('Insufficient stock for some materials');
        }

        // 2. Calculate total amount
        const totalAmount = orderItems.reduce((sum, item) => {
          return sum + (item.quantity * item.unitPrice);
        }, 0);

        // 3. Create the order
        const orderPayload = {
          ...orderData,
          TotalAmount: totalAmount,
          OrderDate: new Date()
        };

        const [orderId] = await trx('Orders').insert(orderPayload);

        // 4. Create order items
        const itemsWithOrderId = orderItems.map(item => ({
          OrderID: orderId,
          MaterialID: item.materialId,
          Description: item.description || '',
          Quantity: item.quantity,
          UnitPrice: item.unitPrice
        }));

        await trx('OrderItems').insert(itemsWithOrderId);

        // 5. Update stock levels (decrement by order quantities)
        for (const item of orderItems) {
          await trx('Materials')
            .where({ MaterialID: item.materialId })
            .decrement('QuantityInStock', item.quantity);
        }

        // 6. Create order-measurement link if measurementId is provided
        if (orderData.measurementId) {
          await trx('OrderMeasurements').insert({
            OrderID: orderId,
            MeasurementID: orderData.measurementId,
            Notes: 'Linked during order creation'
          });
        }

        // 7. Get the created order with items
        const createdOrder = await trx('Orders')
          .select('*')
          .where({ OrderID: orderId })
          .first();

        const createdItems = await trx('OrderItems')
          .select('*')
          .where({ OrderID: orderId });

        // 8. Get remaining stock for affected materials
        const materialIds = orderItems.map(item => item.materialId);
        const remainingStock = await trx('Materials')
          .select('MaterialID', 'MaterialName', 'QuantityInStock')
          .whereIn('MaterialID', materialIds);

        return {
          order: { ...createdOrder, items: createdItems },
          remainingStock,
          message: 'Order created successfully'
        };

      } catch (error) {
        // Transaction will automatically rollback on error
        throw error;
      }
    });
  }

  /**
   * Validate stock availability for order items
   * @param {Array} orderItems - Array of order items
   * @param {Object} trx - Transaction object (optional)
   * @returns {Array} Array of stock issues, empty if all items are available
   */
  static async validateStockAvailability(orderItems, trx = null) {
    const dbInstance = trx || db;
    const materialIds = orderItems.map(item => item.materialId);
    
    const materials = await dbInstance('Materials')
      .select('MaterialID', 'MaterialName', 'QuantityInStock')
      .whereIn('MaterialID', materialIds);
    
    const stockIssues = [];
    
    for (const item of orderItems) {
      const material = materials.find(m => m.MaterialID === item.materialId);
      
      if (!material) {
        stockIssues.push({
          materialId: item.materialId,
          error: 'Material not found',
          type: 'NOT_FOUND'
        });
        continue;
      }
      
      if (material.QuantityInStock < item.quantity) {
        stockIssues.push({
          materialId: item.materialId,
          materialName: material.MaterialName,
          requested: item.quantity,
          available: material.QuantityInStock,
          shortfall: item.quantity - material.QuantityInStock,
          type: 'INSUFFICIENT_STOCK'
        });
      }
    }
    
    return stockIssues;
  }

  /**
   * Get order by ID with all related information
   * @param {number} orderId - Order ID
   * @returns {Object} Order with items, measurements, and customer info
   */
  static async getOrderById(orderId) {
    const order = await db('Orders')
      .select('Orders.*', 'Customers.FirstName', 'Customers.LastName', 'Customers.PhoneNumber')
      .join('Customers', 'Orders.CustomerID', 'Customers.CustomerID')
      .where({ OrderID: orderId })
      .first();

    if (!order) {
      return null;
    }

    const orderItems = await db('OrderItems')
      .select('OrderItems.*', 'Materials.MaterialName', 'Materials.MaterialType')
      .join('Materials', 'OrderItems.MaterialID', 'Materials.MaterialID')
      .where({ OrderID: orderId });

    const measurements = await db('OrderMeasurements')
      .select('Measurements.*')
      .join('Measurements', 'OrderMeasurements.MeasurementID', 'Measurements.MeasurementID')
      .where({ OrderID: orderId });

    const payments = await db('Payments')
      .select('*')
      .where({ OrderID: orderId });

    return {
      ...order,
      items: orderItems,
      measurements,
      payments
    };
  }

  /**
   * Get all orders with optional filtering
   * @param {Object} filters - Optional filters
   * @returns {Array} Array of orders
   */
  static async getOrders(filters = {}) {
    let query = db('Orders')
      .select('Orders.*', 'Customers.FirstName', 'Customers.LastName')
      .join('Customers', 'Orders.CustomerID', 'Customers.CustomerID');

    if (filters.status) {
      query = query.where('Orders.Status', filters.status);
    }

    if (filters.customerId) {
      query = query.where('Orders.CustomerID', filters.customerId);
    }

    if (filters.dateFrom) {
      query = query.where('Orders.OrderDate', '>=', filters.dateFrom);
    }

    if (filters.dateTo) {
      query = query.where('Orders.OrderDate', '<=', filters.dateTo);
    }

    return await query.orderBy('Orders.OrderDate', 'desc');
  }

  /**
   * Update order status
   * @param {number} orderId - Order ID
   * @param {string} newStatus - New status
   * @returns {boolean} Success status
   */
  static async updateOrderStatus(orderId, newStatus) {
    const validStatuses = ['Pending', 'In Progress', 'Completed', 'Delivered', 'Cancelled'];
    
    if (!validStatuses.includes(newStatus)) {
      throw new Error('Invalid order status');
    }

    const result = await db('Orders')
      .where({ OrderID: orderId })
      .update({ Status: newStatus });

    return result > 0;
  }

  /**
   * Cancel an order and restore stock
   * @param {number} orderId - Order ID
   * @param {string} reason - Cancellation reason
   * @returns {Object} Result of cancellation
   */
  static async cancelOrder(orderId, reason) {
    return await db.transaction(async (trx) => {
      try {
        // Get order items to restore stock
        const orderItems = await trx('OrderItems')
          .select('MaterialID', 'Quantity')
          .where({ OrderID: orderId });

        if (orderItems.length === 0) {
          throw new Error('Order not found or has no items');
        }

        // Restore stock for each material
        for (const item of orderItems) {
          await trx('Materials')
            .where({ MaterialID: item.MaterialID })
            .increment('QuantityInStock', item.Quantity);
        }

        // Update order status
        await trx('Orders')
          .where({ OrderID: orderId })
          .update({ 
            Status: 'Cancelled',
            Notes: `Cancelled: ${reason}`
          });

        return {
          success: true,
          message: 'Order cancelled and stock restored',
          restoredItems: orderItems
        };

      } catch (error) {
        throw error;
      }
    });
  }
}

module.exports = OrderService;
