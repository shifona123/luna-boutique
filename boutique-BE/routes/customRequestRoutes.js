
const express = require('express')
const router = express.Router()

const protect = require('../middlewares/jwtMiddleware')
const admin = require('../middlewares/adminMiddleware')

const {
  createCustomRequest,
  getCustomRequests,
  updateCustomRequestStatus,
  deleteCustomRequest,
} = require('../controllers/customRequestController')

// CUSTOMER: Submit a custom dress request
router.post('/', createCustomRequest)

// ADMIN: Get all custom dress requests
router.get('/', protect, admin, getCustomRequests)

// ADMIN: Update custom request status
router.put('/:id/status', protect, admin, updateCustomRequestStatus)

// ADMIN: Delete custom dress request
router.delete('/:id', protect, admin, deleteCustomRequest)

module.exports = router
