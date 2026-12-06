
import express from 'express'
import mongoose from 'mongoose'
import Admission from '../models/Admission.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET ALL ADMISSIONS
router.get('/', protect, authorizeRoles('superadmin', 'receptionist', 'doctor', 'nurse'), async (req, res) => {
  try {
    const admissions = await Admission.find()
      .populate('patient', 'name email phone')
      .populate('doctor', 'name specialization department')

    res.status(200).json({
      success: true,
      count: admissions.length,
      admissions
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// GET ADMISSION BY ID
router.get('/:id', protect, authorizeRoles('superadmin', 'receptionist', 'doctor', 'nurse'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid admission ID'
      })
    }

    const admission = await Admission.findById(req.params.id)
      .populate('patient', 'name email phone')
      .populate('doctor', 'name specialization department')

    if (!admission) {
      return res.status(404).json({
        success: false,
        message: 'Admission not found'
      })
    }

    res.status(200).json({
      success: true,
      admission
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// CREATE ADMISSION
router.post('/', protect, authorizeRoles('superadmin', 'receptionist', 'doctor'), async (req, res) => {
  try {
    const admission = await Admission.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Admission created successfully',
      admission
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    })
  }
})

// UPDATE ADMISSION
router.put('/:id', protect, authorizeRoles('superadmin', 'receptionist', 'doctor', 'nurse'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid admission ID'
      })
    }

    const admission = await Admission.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!admission) {
      return res.status(404).json({
        success: false,
        message: 'Admission not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Admission updated successfully',
      admission
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    })
  }
})

// DELETE ADMISSION
router.delete('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid admission ID'
      })
    }

    const admission = await Admission.findByIdAndDelete(req.params.id)

    if (!admission) {
      return res.status(404).json({
        success: false,
        message: 'Admission not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Admission deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

export default router
