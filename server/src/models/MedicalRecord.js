
import mongoose from 'mongoose'

const medicalRecordSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  appointment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
    default: null
  },
  symptoms: {
    type: String,
    required: true,
    trim: true
  },
  diagnosis: {
    type: String,
    required: true,
    trim: true
  },
  treatment: {
    type: String,
    required: true
  },
  prescription: {
    type: String,
    default: ''
  },
  testReports: {
    type: String,
    default: ''
  },
  doctorNotes: {
    type: String,
    default: ''
  },
  recordDate: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

const MedicalRecord = mongoose.model('MedicalRecord', medicalRecordSchema)

export default MedicalRecord
