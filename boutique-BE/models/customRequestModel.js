
const mongoose = require('mongoose')

const customRequestSchema = new mongoose.Schema(
  {
    // Customer Details
    customer: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      default: '',
      trim: true,
    },

    // Dress Details
    dressStyle: {
      type: String,
      required: true,
      trim: true,
    },

    fabric: {
      type: String,
      default: 'Not specified',
    },

    color: {
      type: String,
      default: 'Not specified',
    },

    neckStyle: {
      type: String,
      default: 'Not specified',
    },

    sleeves: {
      type: String,
      default: '',
    },

    dressLength: {
      type: String,
      default: '',
    },

    fit: {
      type: String,
      default: '',
    },

    waistDesign: {
      type: String,
      default: '',
    },

    embroidery: {
      type: String,
      default: '',
    },

    lining: {
      type: String,
      default: '',
    },

    closure: {
      type: String,
      default: '',
    },

    pockets: {
      type: String,
      default: '',
    },

    dupatta: {
      type: String,
      default: '',
    },

    // Size and Measurements
    standardSize: {
      type: String,
      default: '',
    },

    measurements: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    // Occasion and Delivery
    occasion: {
      type: String,
      default: '',
    },

    deliveryDate: {
      type: String,
      default: '',
    },

    // Additional Instructions
    notes: {
      type: String,
      default: '',
    },

    // Request Status
    status: {
      type: String,
      enum: [
        'Pending',
        'Reviewed',
        'In Progress',
        'Completed',
        'Cancelled',
      ],
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
)

const CustomRequest = mongoose.model(
  'CustomRequest',
  customRequestSchema
)

module.exports = CustomRequest
