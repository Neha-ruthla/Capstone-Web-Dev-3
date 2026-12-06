
import express from 'express'
import mongoose from 'mongoose'
import DoctorSchedule from '../models/DoctorSchedule.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET ALL SCHEDULES
router.get('/', protect, authorizeRoles('superadmin', 'doctor', 'receptionist', 'patient'), async (req, res) => {
  try {
    const schedules = await DoctorSchedule.find()
      .populate('doctor', 'name specialization department')

    res.status(200).json({
      success: true,
      count: schedules.length,
      schedules
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET SCHEDULE BY ID
router.get('/:id', protect, authorizeRoles('superadmin', 'doctor', 'receptionist', 'patient'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid schedule ID' })
    }

    const schedule = await DoctorSchedule.findById(req.params.id)
      .populate('doctor')

    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' })
    }

    res.status(200).json({
      success: true,
      schedule
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// CREATE SCHEDULE
router.post('/', protect, authorizeRoles('superadmin', 'doctor'), async (req, res) => {
  try {
    const schedule = await DoctorSchedule.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Schedule created successfully',
      schedule
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE SCHEDULE
router.put('/:id', protect, authorizeRoles('superadmin', 'doctor'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid schedule ID' })
    }

    const schedule = await DoctorSchedule.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Schedule updated successfully',
      schedule
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE SCHEDULE
router.delete('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid schedule ID' })
    }

    const schedule = await DoctorSchedule.findByIdAndDelete(req.params.id)

    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Schedule deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
