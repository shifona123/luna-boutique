
const express = require('express')
const router = express.Router()

const protect = require('../middlewares/jwtMiddleware')

const {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = require('../controllers/wishlistController')

// Only logged-in customers can access their wishlist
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

// Get wishlist
router.get('/', getWishlist)

// Add product
router.post('/add', addToWishlist)

// Remove product
router.delete('/remove/:productId', removeFromWishlist)

// Clear wishlist
router.delete('/clear', clearWishlist)

module.exports = router
