
import express from 'express'
import mongoose from 'mongoose'
import Staff from '../models/Staff.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET ALL STAFF
router.get('/', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    const staff = await Staff.find()

    res.status(200).json({
      success: true,
      count: staff.length,
      staff
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET STAFF BY ID
router.get('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid staff ID' })
    }

    const staff = await Staff.findById(req.params.id)

    if (!staff) {
      return res.status(404).json({ message: 'Staff not found' })
    }

    res.status(200).json({
      success: true,
      staff
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// CREATE STAFF
router.post('/', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    const staff = await Staff.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Staff created successfully',
      staff
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE STAFF
router.put('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid staff ID' })
    }

    const staff = await Staff.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!staff) {
      return res.status(404).json({ message: 'Staff not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Staff updated successfully',
      staff
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE STAFF
router.delete('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid staff ID' })
    }

    const staff = await Staff.findByIdAndDelete(req.params.id)

    if (!staff) {
      return res.status(404).json({ message: 'Staff not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Staff deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
