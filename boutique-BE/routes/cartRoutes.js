
const express = require('express')
const router = express.Router()

const protect = require('../middlewares/jwtMiddleware')

const {
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
} = require('../controllers/cartController')

// Only logged-in customers can access their cart
const customerOnly = (req, res, next) => {
  if (req.user.role !== 'customer') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Customer account required.',
    })
  }

  next()
}

router.use(protect, customerOnly)

// Get cart
router.get('/', getCart)

// Add product
router.post('/add', addToCart)

// Update quantity
router.put('/update/:productId', updateCartQuantity)

// Remove product
router.delete('/remove/:productId', removeFromCart)

// Clear cart
router.delete('/clear', clearCart)

module.exports = router
