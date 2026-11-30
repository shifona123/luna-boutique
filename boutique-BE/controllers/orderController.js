
const Order = require('../models/orderModel')

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const {
      customer,
      items,
      subtotal,
      shipping,
      total,
      paymentMethod,
    } = req.body

    if (
      !customer ||
      !customer.fullName ||
      !customer.email ||
      !customer.phone ||
      !customer.address ||
      !customer.city ||
      !customer.state ||
      !customer.pincode
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all customer details.',
      })
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Your order must contain at least one product.',
      })
    }

    const newOrderNumber = `LUNA-${Date.now()
      .toString()
      .slice(-8)}`

    const order = await Order.create({
      orderNumber: newOrderNumber,
      customer,
      items: items.map((item) => ({
        name: item.name,
        price: Number(item.price),
        image: item.image || '',
        category: item.category || '',
        quantity: Number(item.quantity) || 1,
      })),
      subtotal,
      shipping,
      total,
      paymentMethod,
    })

    res.status(201).json({
      success: true,
      message: 'Order placed successfully.',
      order,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// GET ALL ORDERS
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      orders,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// UPDATE ORDER STATUS
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body

    const allowedStatuses = [
      'Pending',
      'Processing',
      'Shipped',
      'Delivered',
      'Cancelled',
    ]

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status.',
      })
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus: status },
      { returnDocument: 'after', runValidators: true }
    )

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Order status updated.',
      order,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// DELETE ORDER
const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id)

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Order deleted successfully.',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus,
  deleteOrder,
}
