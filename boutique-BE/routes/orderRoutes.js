
const express = require('express')
const router = express.Router()

const protect = require('../middlewares/jwtMiddleware')
const admin = require('../middlewares/adminMiddleware')

const {
  createOrder,
  getOrders,
  updateOrderStatus,
  deleteOrder,
} = require('../controllers/orderController')

// Customer places an order
router.post('/', createOrder)

// Admin order management
router.get('/', protect, admin, getOrders)
router.put('/:id/status', protect, admin, updateOrderStatus)
router.delete('/:id', protect, admin, deleteOrder)

module.exports = router
