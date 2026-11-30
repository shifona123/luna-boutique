
const Collection = require('../models/collectionModel')

// GET ALL COLLECTIONS
const getCollections = async (req, res) => {
  try {
    const collections = await Collection.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      collections,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// ADD COLLECTION
const addCollection = async (req, res) => {
  try {
    const { name, subtitle, image } = req.body

    if (!name || !subtitle || !image) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, subtitle and image URL.',
      })
    }

    const collection = await Collection.create({
      name,
      subtitle,
      image,
    })

    res.status(201).json({
      success: true,
      message: 'Collection added successfully!',
      collection,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// UPDATE COLLECTION
const updateCollection = async (req, res) => {
  try {
    const { name, subtitle, image } = req.body

    const collection = await Collection.findByIdAndUpdate(
      req.params.id,
      { name, subtitle, image },
      { returnDocument: 'after', runValidators: true }
    )

    if (!collection) {
      return res.status(404).json({
        success: false,
        message: 'Collection not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Collection updated successfully!',
      collection,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// DELETE COLLECTION
const deleteCollection = async (req, res) => {
  try {
    const collection = await Collection.findByIdAndDelete(req.params.id)

    if (!collection) {
      return res.status(404).json({
        success: false,
        message: 'Collection not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Collection deleted successfully!',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  getCollections,
  addCollection,
  updateCollection,
  deleteCollection,
}
