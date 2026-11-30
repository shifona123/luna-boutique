
const User = require('../models/userModel')
const Product = require('../models/productModel')

// GET CUSTOMER CART
const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('cart.product')

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    res.status(200).json({
      success: true,
      cart: user.cart,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// ADD PRODUCT TO CART
const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body

    if (!productId || !Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({
        success: false,
        message: 'Valid product ID and quantity are required',
      })
    }

    const product = await Product.findById(productId)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      })
    }

    if (product.stock < Number(quantity)) {
      return res.status(400).json({
        success: false,
        message: 'Not enough stock available',
      })
    }

    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    const existingItem = user.cart.find(
      (item) => item.product.toString() === productId
    )

    if (existingItem) {
      const newQuantity = existingItem.quantity + Number(quantity)

      if (newQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: 'Requested quantity exceeds available stock',
        })
      }

      existingItem.quantity = newQuantity
    } else {
      user.cart.push({
        product: productId,
        quantity: Number(quantity),
      })
    }

    await user.save()

    const updatedUser = await User.findById(req.user.id)
      .populate('cart.product')

    res.status(200).json({
      success: true,
      message: 'Product added to cart',
      cart: updatedUser.cart,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// UPDATE CART QUANTITY
const updateCartQuantity = async (req, res) => {
  try {
    const { quantity } = req.body
    const { productId } = req.params

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1',
      })
    }

    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    const cartItem = user.cart.find(
      (item) => item.product.toString() === productId
    )

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: 'Product not found in cart',
      })
    }

    const product = await Product.findById(productId)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      })
    }

    if (Number(quantity) > product.stock) {
      return res.status(400).json({
        success: false,
        message: 'Requested quantity exceeds available stock',
      })
    }

    cartItem.quantity = Number(quantity)

    await user.save()

    const updatedUser = await User.findById(req.user.id)
      .populate('cart.product')

    res.status(200).json({
      success: true,
      message: 'Cart quantity updated',
      cart: updatedUser.cart,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// REMOVE PRODUCT FROM CART
const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params

    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    user.cart = user.cart.filter(
      (item) => item.product.toString() !== productId
    )

    await user.save()

    const updatedUser = await User.findById(req.user.id)
      .populate('cart.product')

    res.status(200).json({
      success: true,
      message: 'Product removed from cart',
      cart: updatedUser.cart,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// CLEAR CUSTOMER CART
const clearCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    user.cart = []

    await user.save()

    res.status(200).json({
      success: true,
      message: 'Cart cleared successfully',
      cart: [],
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
}
