
const express = require('express')
const router = express.Router()

const protect = require('../middlewares/jwtMiddleware')

const {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
} = require('../controllers/addressController')

// All address routes require customer login
router.use(protect)

// Get all addresses
router.get('/', getAddresses)

// Add new address
router.post('/', addAddress)

// Update address
router.put('/:id', updateAddress)

// Delete address
router.delete('/:id', deleteAddress)

module.exports = router
