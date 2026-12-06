
import express from 'express'
import mongoose from 'mongoose'
import Doctor from '../models/Doctor.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET ALL DOCTORS
router.get('/', protect, authorizeRoles('superadmin', 'receptionist', 'doctor', 'patient'), async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: doctors.length,
      doctors
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// GET SINGLE DOCTOR
router.get('/:id', protect, authorizeRoles('superadmin', 'receptionist', 'doctor'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid doctor ID'
      })
    }

    const doctor = await Doctor.findById(req.params.id)

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      })
    }

    res.status(200).json({
      success: true,
      doctor
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// ADD NEW DOCTOR
router.post('/', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Doctor added successfully',
      doctor
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      })
    }

    res.status(400).json({
      success: false,
      message: error.message
    })
  }
})

// UPDATE DOCTOR
router.put('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid doctor ID'
      })
    }

    const allowedFields = [
      'name', 'email', 'phone', 'specialization',
      'department', 'qualification', 'experience',
      'consultationFee', 'gender', 'availability', 'isActive'
    ]

    const updates = {}

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field]
      }
    }

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Doctor updated successfully',
      doctor
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      })
    }

    res.status(400).json({
      success: false,
      message: error.message
    })
  }
})

// DELETE DOCTOR
router.delete('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid doctor ID'
      })
    }

    const doctor = await Doctor.findByIdAndDelete(req.params.id)

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Doctor deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

export default router
