const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Order-related APIs
router.post('/create', orderController.createOrder);
router.get('/orders', orderController.getAllOrders);

module.exports = router;