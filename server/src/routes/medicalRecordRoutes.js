
import express from 'express'
import mongoose from 'mongoose'

import MedicalRecord from '../models/MedicalRecord.js'
import Patient from '../models/Patient.js'
import Doctor from '../models/Doctor.js'
import Appointment from '../models/Appointment.js'
import User from '../models/User.js'

import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// Helper: Find logged-in doctor's Doctor profile using email
const getLoggedInDoctor = async (userId) => {
  const user = await User.findById(userId)

  if (!user) return null

  return Doctor.findOne({
    email: user.email,
    isActive: true
  })
}

// Helper: Populate medical record
const populateRecord = (query) => {
  return query
    .populate('patient', 'name email phone')
    .populate('doctor', 'name specialization department')
    .populate('appointment')
}

// GET ALL MEDICAL RECORDS
router.get(
  '/',
  protect,
  authorizeRoles('superadmin', 'doctor', 'nurse', 'patient'),
  async (req, res) => {
    try {
      let filter = {}

      if (req.user.role === 'patient') {
        const patient = await Patient.findOne({
          user: req.user._id
        })

        if (!patient) {
          return res.status(404).json({
            success: false,
            message: 'Patient profile not found'
          })
        }

        filter.patient = patient._id
      }

      if (req.user.role === 'doctor') {
        const doctor = await getLoggedInDoctor(req.user._id)

        if (!doctor) {
          return res.status(404).json({
            success: false,
            message: 'Doctor profile not found'
          })
        }

        filter.doctor = doctor._id
      }

      const records = await populateRecord(
        MedicalRecord.find(filter).sort({ recordDate: -1 })
      )

      res.status(200).json({
        success: true,
        count: records.length,
        records
      })

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)

// GET MEDICAL RECORD BY ID
router.get(
  '/:id',
  protect,
  authorizeRoles('superadmin', 'doctor', 'nurse', 'patient'),
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid medical record ID'
        })
      }

      const record = await populateRecord(
        MedicalRecord.findById(req.params.id)
      )

      if (!record) {
        return res.status(404).json({
          success: false,
          message: 'Medical record not found'
        })
      }

      if (req.user.role === 'patient') {
        const patient = await Patient.findOne({
          user: req.user._id
        })

        if (!patient || record.patient._id.toString() !== patient._id.toString()) {
          return res.status(403).json({
            success: false,
            message: 'You can only access your own medical records'
          })
        }
      }

      if (req.user.role === 'doctor') {
        const doctor = await getLoggedInDoctor(req.user._id)

        if (!doctor || record.doctor._id.toString() !== doctor._id.toString()) {
          return res.status(403).json({
            success: false,
            message: 'You can only access your own medical records'
          })
        }
      }

      res.status(200).json({
        success: true,
        record
      })

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)

// CREATE MEDICAL RECORD
router.post(
  '/',
  protect,
  authorizeRoles('superadmin', 'doctor'),
  async (req, res) => {
    try {
      const {
        patient,
        doctor,
        appointment,
        symptoms,
        diagnosis,
        treatment,
        prescription,
        testReports,
        doctorNotes,
        recordDate
      } = req.body

      if (!patient || !symptoms || !diagnosis || !treatment) {
        return res.status(400).json({
          success: false,
          message: 'Patient, symptoms, diagnosis and treatment are required'
        })
      }

      if (!mongoose.isValidObjectId(patient)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid patient ID'
        })
      }

      const patientExists = await Patient.findById(patient)

      if (!patientExists) {
        return res.status(404).json({
          success: false,
          message: 'Patient not found'
        })
      }

      let doctorId

      if (req.user.role === 'doctor') {
        const loggedInDoctor = await getLoggedInDoctor(req.user._id)

        if (!loggedInDoctor) {
          return res.status(404).json({
            success: false,
            message: 'Doctor profile not found. Check doctor account email.'
          })
        }

        doctorId = loggedInDoctor._id
      } else {
        if (!doctor || !mongoose.isValidObjectId(doctor)) {
          return res.status(400).json({
            success: false,
            message: 'Valid doctor ID is required'
          })
        }

        const doctorExists = await Doctor.findById(doctor)

        if (!doctorExists) {
          return res.status(404).json({
            success: false,
            message: 'Doctor not found'
          })
        }

        doctorId = doctorExists._id
      }

      let appointmentId = null

      if (appointment) {
        if (!mongoose.isValidObjectId(appointment)) {
          return res.status(400).json({
            success: false,
            message: 'Invalid appointment ID'
          })
        }

        const appointmentExists = await Appointment.findById(appointment)

        if (!appointmentExists) {
          return res.status(404).json({
            success: false,
            message: 'Appointment not found'
          })
        }

        if (
          appointmentExists.patient.toString() !== patientExists._id.toString() ||
          appointmentExists.doctor.toString() !== doctorId.toString()
        ) {
          return res.status(400).json({
            success: false,
            message: 'Appointment does not match the selected patient and doctor'
          })
        }

        appointmentId = appointmentExists._id
      }

      const record = await MedicalRecord.create({
        patient: patientExists._id,
        doctor: doctorId,
        appointment: appointmentId,
        symptoms,
        diagnosis,
        treatment,
        prescription,
        testReports,
        doctorNotes,
        ...(recordDate && { recordDate })
      })

      const populatedRecord = await populateRecord(
        MedicalRecord.findById(record._id)
      )

      res.status(201).json({
        success: true,
        message: 'Medical record created successfully',
        record: populatedRecord
      })

    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      })
    }
  }
)

// UPDATE MEDICAL RECORD
router.put(
  '/:id',
  protect,
  authorizeRoles('superadmin', 'doctor'),
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid medical record ID'
        })
      }

      const record = await MedicalRecord.findById(req.params.id)

      if (!record) {
        return res.status(404).json({
          success: false,
          message: 'Medical record not found'
        })
      }

      if (req.user.role === 'doctor') {
        const doctor = await getLoggedInDoctor(req.user._id)

        if (!doctor || record.doctor.toString() !== doctor._id.toString()) {
          return res.status(403).json({
            success: false,
            message: 'You can only update your own medical records'
          })
        }
      }

      const allowedFields = [
        'symptoms',
        'diagnosis',
        'treatment',
        'prescription',
        'testReports',
        'doctorNotes',
        'recordDate'
      ]

      allowedFields.forEach(field => {
        if (req.body[field] !== undefined) {
          record[field] = req.body[field]
        }
      })

      await record.save()

      const updatedRecord = await populateRecord(
        MedicalRecord.findById(record._id)
      )

      res.status(200).json({
        success: true,
        message: 'Medical record updated successfully',
        record: updatedRecord
      })

    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      })
    }
  }
)

// DELETE MEDICAL RECORD
router.delete(
  '/:id',
  protect,
  authorizeRoles('superadmin'),
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid medical record ID'
        })
      }

      const record = await MedicalRecord.findByIdAndDelete(req.params.id)

      if (!record) {
        return res.status(404).json({
          success: false,
          message: 'Medical record not found'
        })
      }

      res.status(200).json({
        success: true,
        message: 'Medical record deleted successfully'
      })

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)

export default router
