
const User = require('../models/userModel')
const Product = require('../models/productModel')
const mongoose = require('mongoose')

// GET CUSTOMER WISHLIST
const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('wishlist')

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    res.status(200).json({
      success: true,
      wishlist: user.wishlist,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// ADD PRODUCT TO WISHLIST
const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Valid product ID is required',
      })
    }

    const product = await Product.findById(productId)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      })
    }

    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    const alreadyExists = user.wishlist.some(
      (id) => id.toString() === productId
    )

    if (alreadyExists) {
      return res.status(200).json({
        success: true,
        message: 'Product is already in your wishlist',
        wishlist: await User.findById(req.user.id).populate('wishlist')
          .then((updatedUser) => updatedUser.wishlist),
      })
    }

    user.wishlist.push(productId)

    await user.save()

    const updatedUser = await User.findById(req.user.id)
      .populate('wishlist')

    res.status(200).json({
      success: true,
      message: 'Product added to wishlist',
      wishlist: updatedUser.wishlist,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// REMOVE PRODUCT FROM WISHLIST
const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID',
      })
    }

    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    user.wishlist = user.wishlist.filter(
      (id) => id.toString() !== productId
    )

    await user.save()

    const updatedUser = await User.findById(req.user.id)
      .populate('wishlist')

    res.status(200).json({
      success: true,
      message: 'Product removed from wishlist',
      wishlist: updatedUser.wishlist,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// CLEAR WISHLIST
const clearWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    user.wishlist = []

    await user.save()

    res.status(200).json({
      success: true,
      message: 'Wishlist cleared successfully',
      wishlist: [],
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
}
