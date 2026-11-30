const express = require('express')
const router = express.Router()

const protect = require('../middlewares/jwtMiddleware')
const admin = require('../middlewares/adminMiddleware')

const {
  getCustomers,
  deleteCustomer,
} = require('../controllers/userController')

// Get all customers
router.get('/', protect, admin, getCustomers)

// Delete customer
router.delete('/:id', protect, admin, deleteCustomer)

module.exports = router