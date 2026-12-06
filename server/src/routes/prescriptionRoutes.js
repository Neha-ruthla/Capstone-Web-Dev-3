
import express from 'express'
import mongoose from 'mongoose'
import Prescription from '../models/Prescription.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET ALL PRESCRIPTIONS
router.get('/', protect, authorizeRoles('superadmin', 'doctor', 'pharmacist'), async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
      .populate('patient', 'name email')
      .populate('doctor', 'name specialization')
      .populate('medicalRecord')
      .populate('medicines.medicine', 'name category price')

    res.status(200).json({
      success: true,
      count: prescriptions.length,
      prescriptions
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET PRESCRIPTION BY ID
router.get('/:id', protect, authorizeRoles('superadmin', 'doctor', 'pharmacist'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid prescription ID' })
    }

    const prescription = await Prescription.findById(req.params.id)
      .populate('patient')
      .populate('doctor')
      .populate('medicalRecord')
      .populate('medicines.medicine')

    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' })
    }

    res.status(200).json({
      success: true,
      prescription
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// CREATE PRESCRIPTION
router.post('/', protect, authorizeRoles('superadmin', 'doctor'), async (req, res) => {
  try {
    const prescription = await Prescription.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Prescription created successfully',
      prescription
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE PRESCRIPTION
router.put('/:id', protect, authorizeRoles('superadmin', 'doctor'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid prescription ID' })
    }

    const prescription = await Prescription.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Prescription updated successfully',
      prescription
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE PRESCRIPTION
router.delete('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid prescription ID' })
    }

    const prescription = await Prescription.findByIdAndDelete(req.params.id)

    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Prescription deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
