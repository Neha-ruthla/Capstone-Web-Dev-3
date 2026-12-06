
import express from 'express'
import mongoose from 'mongoose'
import Department from '../models/Department.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET ALL DEPARTMENTS
router.get('/', protect, authorizeRoles('superadmin', 'doctor', 'receptionist', 'patient'), async (req, res) => {
  try {
    const departments = await Department.find().sort({ createdAt: -1 })
    res.status(200).json({ success: true, count: departments.length, departments })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// GET DEPARTMENT BY ID
router.get('/:id', protect, authorizeRoles('superadmin', 'doctor', 'receptionist'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ success: false, message: 'Invalid ID' })

    const department = await Department.findById(req.params.id)

    if (!department)
      return res.status(404).json({ success: false, message: 'Department not found' })

    res.status(200).json({ success: true, department })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// ADD DEPARTMENT
router.post('/', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    const department = await Department.create(req.body)
    res.status(201).json({
      success: true,
      message: 'Department added successfully',
      department
    })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
})

// UPDATE DEPARTMENT
router.put('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ success: false, message: 'Invalid ID' })

    const department = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!department)
      return res.status(404).json({ success: false, message: 'Department not found' })

    res.status(200).json({
      success: true,
      message: 'Department updated successfully',
      department
    })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
})

// DELETE DEPARTMENT
router.delete('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ success: false, message: 'Invalid ID' })

    const department = await Department.findByIdAndDelete(req.params.id)

    if (!department)
      return res.status(404).json({ success: false, message: 'Department not found' })

    res.status(200).json({
      success: true,
      message: 'Department deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

export default router
