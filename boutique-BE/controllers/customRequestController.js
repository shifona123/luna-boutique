
const CustomRequest = require('../models/customRequestModel')

// CREATE CUSTOM DRESS REQUEST
const createCustomRequest = async (req, res) => {
  try {
    const {
      customer,
      email,
      phone,
      dressStyle,
      fabric,
      color,
      neckStyle,
      sleeves,
      dressLength,
      fit,
      waistDesign,
      embroidery,
      lining,
      closure,
      pockets,
      dupatta,
      standardSize,
      measurements,
      occasion,
      deliveryDate,
      notes,
    } = req.body

    const request = await CustomRequest.create({
      customer,
      email,
      phone,
      dressStyle,
      fabric,
      color,
      neckStyle,
      sleeves,
      dressLength,
      fit,
      waistDesign,
      embroidery,
      lining,
      closure,
      pockets,
      dupatta,
      standardSize,
      measurements,
      occasion,
      deliveryDate,
      notes,
    })

    res.status(201).json({
      success: true,
      message: 'Custom dress request submitted successfully.',
      request,
    })
  } catch (error) {
    res.status(error.name === 'ValidationError' ? 400 : 500).json({
      success: false,
      message: error.message,
    })
  }
}

// GET ALL CUSTOM DRESS REQUESTS
const getCustomRequests = async (req, res) => {
  try {
    const requests = await CustomRequest.find().sort({
      createdAt: -1,
    })

    res.status(200).json({
      success: true,
      requests,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// UPDATE CUSTOM REQUEST STATUS
const updateCustomRequestStatus = async (req, res) => {
  try {
    const { status } = req.body

    const allowedStatuses = [
      'Pending',
      'Reviewed',
      'In Progress',
      'Completed',
      'Cancelled',
    ]

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request status.',
      })
    }

    const request = await CustomRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    )

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Custom request not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Request status updated successfully.',
      request,
    })
  } catch (error) {
    res.status(error.name === 'CastError' ? 400 : 500).json({
      success: false,
      message: error.message,
    })
  }
}

// DELETE CUSTOM DRESS REQUEST
const deleteCustomRequest = async (req, res) => {
  try {
    const request = await CustomRequest.findByIdAndDelete(req.params.id)

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Custom request not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Custom request deleted successfully.',
    })
  } catch (error) {
    res.status(error.name === 'CastError' ? 400 : 500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  createCustomRequest,
  getCustomRequests,
  updateCustomRequestStatus,
  deleteCustomRequest,
}
