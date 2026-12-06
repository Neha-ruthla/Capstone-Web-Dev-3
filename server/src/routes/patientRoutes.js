import User from '../models/User.js'
import express from 'express'
import mongoose from 'mongoose'
import Patient from '../models/Patient.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// 1. GET ALL PATIENTS
router.get('/', protect, authorizeRoles('superadmin', 'receptionist', 'doctor', 'nurse'), async (req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: patients.length,
      patients
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// LINK PATIENT WITH USER ACCOUNT
router.patch('/:id/link-account', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    // Validate Patient ID
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid patient ID'
      })
    }

    // Find patient record
    const patient = await Patient.findById(req.params.id)

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      })
    }

    // Check whether already linked
    if (patient.user) {
      return res.status(409).json({
        success: false,
        message: 'Patient is already linked to an account'
      })
    }

    // Find patient user account using email
    const user = await User.findOne({
      email: patient.email.toLowerCase(),
      role: 'patient',
      isActive: true
    })

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No active patient account found with this email'
      })
    }

    // Link user account with patient record
    patient.user = user._id
    await patient.save()

    const updatedPatient = await Patient.findById(patient._id)
      .populate('user', 'name email role')

    res.status(200).json({
      success: true,
      message: 'Patient account linked successfully',
      patient: updatedPatient
    })

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'This user account is already linked to another patient'
      })
    }

    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})


// 2. GET SINGLE PATIENT
router.get('/:id', protect, authorizeRoles('superadmin', 'receptionist', 'doctor', 'nurse'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid patient ID' })
    }

    const patient = await Patient.findById(req.params.id)

    if (!patient) {
      return res.status(404).json({ success: false, message: 'Patient not found' })
    }

    res.status(200).json({ success: true, patient })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// 3. ADD NEW PATIENT
router.post('/', protect, authorizeRoles('superadmin', 'receptionist'), async (req, res) => {
  try {
    const {
      name, email, phone, age, gender, address, bloodGroup, medicalHistory
    } = req.body

    const patient = await Patient.create({
      name, email, phone, age, gender, address, bloodGroup, medicalHistory
    })

    res.status(201).json({
      success: true,
      message: 'Patient added successfully',
      patient
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'Email already exists' })
    }

    res.status(400).json({ success: false, message: error.message })
  }
})

// 4. UPDATE PATIENT
router.put('/:id', protect, authorizeRoles('superadmin', 'receptionist', 'doctor'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid patient ID' })
    }

    const allowedFields = [
      'name', 'email', 'phone', 'age', 'gender',
      'address', 'bloodGroup', 'medicalHistory'
    ]

    const updates = {}

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field]
      }
    }

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )

    if (!patient) {
      return res.status(404).json({ success: false, message: 'Patient not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Patient updated successfully',
      patient
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'Email already exists' })
    }

    res.status(400).json({ success: false, message: error.message })
  }
})

// 5. DELETE PATIENT
router.delete('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid patient ID' })
    }

    const patient = await Patient.findByIdAndDelete(req.params.id)

    if (!patient) {
      return res.status(404).json({ success: false, message: 'Patient not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Patient deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

export default router
