const express = require('express');
const { body, param, query } = require('express-validator');
const OrderController = require('../controllers/orderController');

const router = express.Router();

// Validation middleware for order creation
const validateCreateOrder = [
  body('customerId')
    .isInt({ min: 1 })
    .withMessage('Customer ID must be a positive integer'),
  
  body('employeeId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Employee ID must be a positive integer'),
  
  body('measurementId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Measurement ID must be a positive integer'),
  
  body('items')
    .isArray({ min: 1 })
    .withMessage('Order must contain at least one item'),
  
  body('items.*.materialId')
    .isInt({ min: 1 })
    .withMessage('Each item must have a valid material ID'),
  
  body('items.*.quantity')
    .isFloat({ min: 0.01 })
    .withMessage('Each item must have a quantity greater than 0'),
  
  body('items.*.unitPrice')
    .isFloat({ min: 0.01 })
    .withMessage('Each item must have a unit price greater than 0'),
  
  body('items.*.description')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 255 })
    .withMessage('Item description must be a string with maximum 255 characters'),
  
  body('notes')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Notes must be a string with maximum 1000 characters')
];

// Validation middleware for order ID parameter
const validateOrderId = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Order ID must be a positive integer')
];

// Validation middleware for status update
const validateStatusUpdate = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Order ID must be a positive integer'),
  
  body('status')
    .isIn(['Pending', 'In Progress', 'Completed', 'Delivered', 'Cancelled'])
    .withMessage('Status must be one of: Pending, In Progress, Completed, Delivered, Cancelled')
];

// Validation middleware for order cancellation
const validateOrderCancellation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Order ID must be a positive integer'),
  
  body('reason')
    .isString()
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Cancellation reason is required and must be between 1 and 500 characters')
];

// Validation middleware for query parameters
const validateQueryParams = [
  query('status')
    .optional()
    .isIn(['Pending', 'In Progress', 'Completed', 'Delivered', 'Cancelled'])
    .withMessage('Invalid status filter'),
  
  query('customerId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Customer ID filter must be a positive integer'),
  
  query('dateFrom')
    .optional()
    .isISO8601()
    .withMessage('Date from must be a valid ISO date'),
  
  query('dateTo')
    .optional()
    .isISO8601()
    .withMessage('Date to must be a valid ISO date'),
  
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100')
];

// Routes

/**
 * @route   POST /api/orders
 * @desc    Create a new order with stock safety validation
 * @access  Public (in production, this should be protected)
 * @body    { customerId, employeeId?, measurementId?, items: [{ materialId, quantity, unitPrice, description? }], notes? }
 */
router.post('/', validateCreateOrder, OrderController.createOrder);

/**
 * @route   GET /api/orders
 * @desc    Get all orders with optional filtering and pagination
 * @access  Public (in production, this should be protected)
 * @query   { status?, customerId?, dateFrom?, dateTo?, page?, limit? }
 */
router.get('/', validateQueryParams, OrderController.getOrders);

/**
 * @route   GET /api/orders/stats
 * @desc    Get order statistics and analytics
 * @access  Public (in production, this should be protected)
 */
router.get('/stats', OrderController.getOrderStats);

/**
 * @route   GET /api/orders/:id
 * @desc    Get order by ID with all related information
 * @access  Public (in production, this should be protected)
 * @param   { id } - Order ID
 */
router.get('/:id', validateOrderId, OrderController.getOrderById);

/**
 * @route   PATCH /api/orders/:id/status
 * @desc    Update order status
 * @access  Public (in production, this should be protected)
 * @param   { id } - Order ID
 * @body    { status } - New status
 */
router.patch('/:id/status', validateStatusUpdate, OrderController.updateOrderStatus);

/**
 * @route   POST /api/orders/:id/cancel
 * @desc    Cancel an order and restore stock
 * @access  Public (in production, this should be protected)
 * @param   { id } - Order ID
 * @body    { reason } - Cancellation reason
 */
router.post('/:id/cancel', validateOrderCancellation, OrderController.cancelOrder);

module.exports = router;
