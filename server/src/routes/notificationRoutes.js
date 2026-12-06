
import express from 'express'
import mongoose from 'mongoose'
import Notification from '../models/Notification.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET ALL NOTIFICATIONS
router.get('/', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    const notifications = await Notification.find()
      .populate('recipient', 'name email role')
      .populate('patient', 'name email')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: notifications.length,
      notifications
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET NOTIFICATION BY ID
router.get('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid notification ID' })
    }

    const notification = await Notification.findById(req.params.id)
      .populate('recipient')
      .populate('patient')

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' })
    }

    res.status(200).json({
      success: true,
      notification
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// CREATE NOTIFICATION
router.post('/', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    const notification = await Notification.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Notification created successfully',
      notification
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// UPDATE NOTIFICATION
router.put('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid notification ID' })
    }

    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Notification updated successfully',
      notification
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE NOTIFICATION
router.delete('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid notification ID' })
    }

    const notification = await Notification.findByIdAndDelete(req.params.id)

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' })
    }

    res.status(200).json({
      success: true,
      message: 'Notification deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
