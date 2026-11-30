
const Address = require('../models/addressModel')

// GET ALL CUSTOMER ADDRESSES
const getAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({
      user: req.user.id,
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      addresses,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// ADD NEW ADDRESS
const addAddress = async (req, res) => {
  try {
    const {
      label,
      fullName,
      phone,
      address,
      city,
      state,
      pincode,
    } = req.body

    if (!fullName || !phone || !address || !city || !state || !pincode) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all address fields.',
      })
    }

    const newAddress = await Address.create({
      user: req.user.id,
      label,
      fullName,
      phone,
      address,
      city,
      state,
      pincode,
    })

    res.status(201).json({
      success: true,
      message: 'Address added successfully.',
      address: newAddress,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// UPDATE ADDRESS
const updateAddress = async (req, res) => {
  try {
    const {
      label,
      fullName,
      phone,
      address,
      city,
      state,
      pincode,
    } = req.body

    const updatedAddress = await Address.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        label,
        fullName,
        phone,
        address,
        city,
        state,
        pincode,
      },
      {
        returnDocument: 'after',
        runValidators: true,
      }
    )

    if (!updatedAddress) {
      return res.status(404).json({
        success: false,
        message: 'Address not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Address updated successfully.',
      address: updatedAddress,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// DELETE ADDRESS
const deleteAddress = async (req, res) => {
  try {
    const deletedAddress = await Address.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    })

    if (!deletedAddress) {
      return res.status(404).json({
        success: false,
        message: 'Address not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Address deleted successfully.',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
}
