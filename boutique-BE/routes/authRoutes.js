
const express = require('express')
const router = express.Router()

const protect = require('../middlewares/jwtMiddleware')

const {
  registerUser,
  loginUser,
  updateProfile,
} = require('../controllers/authController')

// Customer Registration
router.post('/register', registerUser)

// Customer Login
router.post('/login', loginUser)

// Update Customer Profile (Protected Route)
router.put('/profile', protect, updateProfile)

module.exports = router
