
import express from 'express'
import mongoose from 'mongoose'
import AuditLog from '../models/AuditLog.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET ALL AUDIT LOGS
router.get('/', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    const logs = await AuditLog.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: logs.length,
      logs
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET AUDIT LOG BY ID
router.get('/:id', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid audit log ID' })
    }

    const log = await AuditLog.findById(req.params.id)

    if (!log) {
      return res.status(404).json({ message: 'Audit log not found' })
    }

    res.status(200).json({
      success: true,
      log
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// CREATE AUDIT LOG
router.post('/', protect, authorizeRoles('superadmin'), async (req, res) => {
  try {
    const log = await AuditLog.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Audit log created successfully',
      log
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router
