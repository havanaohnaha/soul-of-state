const express = require('express');
const {
  createOrder,
  getOrders,
  getOrder,
  getMyOrders,
  updateOrderToPaid,
  updateOrderToDelivered,
  updateOrderStatus
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');
const { check } = require('express-validator');

const router = express.Router();

// Validation middleware
const validateOrder = [
  check('items', 'Order items are required').isArray({ min: 1 }),
  check('items.*.product', 'Product ID is required').not().isEmpty(),
  check('items.*.quantity', 'Quantity is required and must be at least 1').isInt({ min: 1 }),
  check('shippingAddress.street', 'Street address is required').not().isEmpty(),
  check('shippingAddress.city', 'City is required').not().isEmpty(),
  check('shippingAddress.state', 'State is required').not().isEmpty(),
  check('shippingAddress.postalCode', 'Postal code is required').not().isEmpty(),
  check('paymentMethod', 'Payment method is required').not().isEmpty(),
  check('itemsPrice', 'Items price is required and must be a number').isNumeric(),
  check('taxPrice', 'Tax price is required and must be a number').isNumeric(),
  check('shippingPrice', 'Shipping price is required and must be a number').isNumeric()
];

const validateOrderStatus = [
  check('status', 'Status is required').isIn(['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'])
];

// Protected routes
router.post('/', [protect, validateOrder], createOrder);
router.get('/myorders', protect, getMyOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/pay', protect, updateOrderToPaid);

// Admin routes
router.get('/', [protect, authorize('admin')], getOrders);
router.put('/:id/deliver', [protect, authorize('admin')], updateOrderToDelivered);
router.put('/:id/status', [protect, authorize('admin'), validateOrderStatus], updateOrderStatus);

module.exports = router; 