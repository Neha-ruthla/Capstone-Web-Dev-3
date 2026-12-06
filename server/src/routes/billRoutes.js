
import express from 'express'
import mongoose from 'mongoose'
import Bill from '../models/Bill.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET ALL BILLS
router.get('/', protect, authorizeRoles('superadmin', 'receptionist'), async (req, res) => {
  try {
    const bills = await Bill.find()
      .populate('patient', 'name email phone')
      .populate('appointment')
      .populate('admission')

    res.status(200).json({
      success: true,
      count: bills.length,
      bills
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET BILL BY ID
router.get('/:id', protect, authorizeRoles('superadmin', 'receptionist'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid bill ID' })
    }

    const bill = await Bill.findById(req.params.id)
      .populate('patient')
      .populate('appointment')
      .populate('admission')

    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' })
    }

    res.status(200).json({ success: true, bill })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// CREATE BILL
router.post('/', protect, authorizeRoles('superadmin', 'receptionist'), async (req, res) => {
  try {
    const bill = await Bill.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Bill created successfully',
      bill
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE BILL
router.put('/:id', protect, authorizeRoles('superadmin', 'receptionist'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid bill ID' })
    }

    const bill = await Bill.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Bill updated successfully',
      bill
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE BILL
router.delete('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid bill ID' })
    }

    const bill = await Bill.findByIdAndDelete(req.params.id)

    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Bill deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
