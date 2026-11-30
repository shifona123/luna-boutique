
const express = require('express')
const router = express.Router()

const protect = require('../middlewares/jwtMiddleware')
const admin = require('../middlewares/adminMiddleware')

const {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController')

// CUSTOMER ROUTES

// Get all products
router.get('/', getProducts)

// Get single product
router.get('/:id', getProductById)


// ADMIN ROUTES

// Add product
router.post('/', protect, admin, addProduct)

// Update product
router.put('/:id', protect, admin, updateProduct)

// Delete product
router.delete('/:id', protect, admin, deleteProduct)

module.exports = router
