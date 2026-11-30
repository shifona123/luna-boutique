
const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
    },

    customer: {
      fullName: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      notes: { type: String, default: '' },
    },

    items: [
      {
        name: { type: String, required: true },
        price: { type: Number, required: true },
        image: { type: String, default: '' },
        category: { type: String, default: '' },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],

    subtotal: { type: Number, required: true },
    shipping: { type: Number, required: true },
    total: { type: Number, required: true },

    paymentMethod: {
      type: String,
      enum: ['cod', 'online'],
      default: 'cod',
    },

    paymentStatus: {
      type: String,
      default: 'pending',
    },

    orderStatus: {
      type: String,
      default: 'Processing',
    },
  },
  { timestamps: true }
)

const Order = mongoose.model('Order', orderSchema)

module.exports = Order
