
const User = require('../models/userModel')


// GET ALL CUSTOMERS
const getCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: 'customer' })
      .select('-password')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      customers,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// DELETE CUSTOMER
const deleteCustomer = async (req, res) => {
  try {
    const customer = await User.findOneAndDelete({
      _id: req.params.id,
      role: 'customer',
    })

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found.',
      })
    }

    // Keep existing orders for order history.
    res.status(200).json({
      success: true,
      message: 'Customer deleted successfully.',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  getCustomers,
  deleteCustomer,
}
