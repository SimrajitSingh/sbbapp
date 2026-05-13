const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Product-related APIs
router.get('/products', productController.getAllProducts);
router.get('/product/:id', productController.getProductById);

module.exports = router;