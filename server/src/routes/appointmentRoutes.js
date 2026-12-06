
import express from 'express'
import mongoose from 'mongoose'

import Appointment from '../models/Appointment.js'
import Patient from '../models/Patient.js'
import Doctor from '../models/Doctor.js'
import User from '../models/User.js'

import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// ==========================================
// HELPER: FIND OR CREATE PATIENT RECORD
// ==========================================

const getOrCreatePatient = async (userId) => {
  const user = await User.findById(userId)

  if (!user || user.role !== 'patient' || !user.isActive) {
    throw new Error('Valid active patient account not found')
  }

  const email = user.email.toLowerCase().trim()

  // First check existing User link
  let patient = await Patient.findOne({ user: user._id })

  if (patient) {
    return patient
  }

  // Check existing Patient record using email
  patient = await Patient.findOne({ email })

  if (patient) {
    // Do not link a record already belonging to another user
    if (
      patient.user &&
      patient.user.toString() !== user._id.toString()
    ) {
      throw new Error(
        'This patient record is already linked to another account'
      )
    }

    patient.user = user._id

    // Keep account name updated if patient name is missing
    if (!patient.name) {
      patient.name = user.name
    }

    await patient.save()

    return patient
  }

  // Create a new Patient record
  patient = await Patient.create({
    user: user._id,
    name: user.name,
    email,
    phone: '',
    address: '',
    bloodGroup: 'Not specified',
    medicalHistory: 'No previous history'
  })

  return patient
}


// ==========================================
// GET ALL APPOINTMENTS
// ==========================================

router.get(
  '/',
  protect,
  authorizeRoles(
    'superadmin',
    'receptionist',
    'doctor',
    'nurse',
    'patient'
  ),
  async (req, res) => {
    try {
      let filter = {}

      if (req.user.role === 'patient') {
        const patient = await getOrCreatePatient(req.user._id)

        filter.patient = patient._id
      }

      if (req.user.role === 'doctor') {
        const doctorUser = await User.findById(req.user._id)

        if (!doctorUser) {
          return res.status(404).json({
            success: false,
            message: 'Doctor account not found'
          })
        }

        const doctor = await Doctor.findOne({
          email: doctorUser.email,
          isActive: true
        })

        if (!doctor) {
          return res.status(404).json({
            success: false,
            message: 'Doctor profile not found'
          })
        }

        filter.doctor = doctor._id
      }

      const appointments = await Appointment.find(filter)
        .populate('patient', 'name email phone')
        .populate('doctor', 'name specialization department')
        .sort({ createdAt: -1 })

      return res.status(200).json({
        success: true,
        count: appointments.length,
        appointments
      })

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)


// ==========================================
// GET APPOINTMENT BY ID
// ==========================================

router.get(
  '/:id',
  protect,
  authorizeRoles(
    'superadmin',
    'receptionist',
    'doctor',
    'nurse',
    'patient'
  ),
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid appointment ID'
        })
      }

      const appointment = await Appointment.findById(req.params.id)
        .populate('patient', 'name email phone')
        .populate('doctor', 'name specialization department')

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found'
        })
      }

      if (req.user.role === 'patient') {
        const patient = await getOrCreatePatient(req.user._id)

        if (
          !appointment.patient ||
          appointment.patient._id.toString() !== patient._id.toString()
        ) {
          return res.status(403).json({
            success: false,
            message: 'You cannot access this appointment'
          })
        }
      }

      if (req.user.role === 'doctor') {
        const doctorUser = await User.findById(req.user._id)

        const doctor = doctorUser
          ? await Doctor.findOne({
              email: doctorUser.email,
              isActive: true
            })
          : null

        if (
          !doctor ||
          appointment.doctor._id.toString() !== doctor._id.toString()
        ) {
          return res.status(403).json({
            success: false,
            message: 'You cannot access this appointment'
          })
        }
      }

      return res.status(200).json({
        success: true,
        appointment
      })

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)


// ==========================================
// BOOK / ADD APPOINTMENT
// ==========================================

router.post(
  '/',
  protect,
  authorizeRoles('superadmin', 'receptionist', 'patient'),
  async (req, res) => {
    try {
      const {
        doctor,
        appointmentDate,
        appointmentTime,
        reason
      } = req.body

      if (!doctor || !appointmentDate || !appointmentTime || !reason) {
        return res.status(400).json({
          success: false,
          message: 'Doctor, date, time and reason are required'
        })
      }

      if (!mongoose.isValidObjectId(doctor)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid doctor ID'
        })
      }

      const doctorExists = await Doctor.findById(doctor)

      if (!doctorExists || !doctorExists.isActive) {
        return res.status(404).json({
          success: false,
          message: 'Active doctor not found'
        })
      }

      // Patient account: automatically find/create/link Patient record
      let patientId

      if (req.user.role === 'patient') {
        const patientRecord = await getOrCreatePatient(req.user._id)

        patientId = patientRecord._id

      } else {
        patientId = req.body.patient

        if (!patientId || !mongoose.isValidObjectId(patientId)) {
          return res.status(400).json({
            success: false,
            message: 'Valid patient ID is required'
          })
        }
      }

      const patientExists = await Patient.findById(patientId)

      if (!patientExists) {
        return res.status(404).json({
          success: false,
          message: 'Patient not found'
        })
      }

      // Validate date
      const dateString = String(appointmentDate)

      const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(dateString)
        ? new Date(`${dateString}T00:00:00.000Z`)
        : new Date(dateString)

      if (Number.isNaN(parsedDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Invalid appointment date'
        })
      }

      const normalizedDate = new Date(Date.UTC(
        parsedDate.getUTCFullYear(),
        parsedDate.getUTCMonth(),
        parsedDate.getUTCDate()
      ))

      const today = new Date()

      const todayUTC = new Date(Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth(),
        today.getUTCDate()
      ))

      if (normalizedDate < todayUTC) {
        return res.status(400).json({
          success: false,
          message: 'Appointment date cannot be in the past'
        })
      }

      const normalizedTime = String(appointmentTime).trim()

      // Prevent duplicate booking for doctor/date/time
      const nextDate = new Date(normalizedDate)
      nextDate.setUTCDate(nextDate.getUTCDate() + 1)

      const existingAppointment = await Appointment.findOne({
        doctor,
        appointmentDate: {
          $gte: normalizedDate,
          $lt: nextDate
        },
        appointmentTime: normalizedTime,
        status: { $ne: 'Cancelled' }
      })

      if (existingAppointment) {
        return res.status(409).json({
          success: false,
          message: 'This doctor already has an appointment at the selected time'
        })
      }

      // Save appointment
      const appointment = await Appointment.create({
        patient: patientId,
        doctor,
        appointmentDate: normalizedDate,
        appointmentTime: normalizedTime,
        reason: String(reason).trim()
      })

      const savedAppointment = await Appointment.findById(appointment._id)
        .populate('patient', 'name email phone')
        .populate('doctor', 'name specialization department')

      return res.status(201).json({
        success: true,
        message: 'Appointment booked successfully',
        appointment: savedAppointment
      })

    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      })
    }
  }
)


// ==========================================
// UPDATE APPOINTMENT
// ==========================================

router.put(
  '/:id',
  protect,
  authorizeRoles('superadmin', 'receptionist', 'doctor', 'patient'),
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid appointment ID'
        })
      }

      const appointment = await Appointment.findById(req.params.id)

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found'
        })
      }

      // Patient can only cancel their own Pending appointment
      if (req.user.role === 'patient') {
        const patient = await getOrCreatePatient(req.user._id)

        if (
          appointment.patient.toString() !== patient._id.toString()
        ) {
          return res.status(403).json({
            success: false,
            message: 'You can only update your own appointments'
          })
        }

        if (req.body.status !== 'Cancelled') {
          return res.status(403).json({
            success: false,
            message: 'Patients can only cancel appointments'
          })
        }

        if (appointment.status !== 'Pending') {
          return res.status(400).json({
            success: false,
            message: 'Only pending appointments can be cancelled'
          })
        }

        appointment.status = 'Cancelled'

        await appointment.save()

        await appointment.populate([
          { path: 'patient', select: 'name email phone' },
          { path: 'doctor', select: 'name specialization department' }
        ])

        return res.status(200).json({
          success: true,
          message: 'Appointment cancelled successfully',
          appointment
        })
      }

      // Doctor can update only their own appointments
      if (req.user.role === 'doctor') {
        const doctorUser = await User.findById(req.user._id)

        const doctor = doctorUser
          ? await Doctor.findOne({
              email: doctorUser.email,
              isActive: true
            })
          : null

        if (
          !doctor ||
          appointment.doctor.toString() !== doctor._id.toString()
        ) {
          return res.status(403).json({
            success: false,
            message: 'You can only update your own appointments'
          })
        }
      }

      const allowedFields = [
        'patient',
        'doctor',
        'appointmentDate',
        'appointmentTime',
        'reason',
        'status',
        'notes'
      ]

      allowedFields.forEach(field => {
        if (req.body[field] !== undefined) {
          appointment[field] = req.body[field]
        }
      })

      await appointment.save()

      await appointment.populate([
        { path: 'patient', select: 'name email phone' },
        { path: 'doctor', select: 'name specialization department' }
      ])

      return res.status(200).json({
        success: true,
        message: 'Appointment updated successfully',
        appointment
      })

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)


// ==========================================
// DELETE APPOINTMENT
// ==========================================

router.delete(
  '/:id',
  protect,
  authorizeRoles('superadmin'),
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid appointment ID'
        })
      }

      const appointment = await Appointment.findByIdAndDelete(req.params.id)

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found'
        })
      }

      return res.status(200).json({
        success: true,
        message: 'Appointment deleted successfully'
      })

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
)

export default router
