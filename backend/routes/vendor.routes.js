const express = require('express');
const router = express.Router();
const { getProducts, addProduct, updateStock } = require('../controllers/vendor.controller');
const { protect, vendorOnly } = require('../middleware/auth.middleware');

router.get('/products', protect, vendorOnly, getProducts);
router.post('/products', protect, vendorOnly, addProduct);
router.patch('/products/:id/stock', protect, vendorOnly, updateStock);

module.exports = router;