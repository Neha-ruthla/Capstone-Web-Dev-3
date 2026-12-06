
import mongoose from 'mongoose'

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    unique: true,
    sparse: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  phone: {
    type: String,
    default: ''
  },

  age: {
    type: Number,
    min: 0,
    default: null
  },

  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    default: undefined
  },

  address: {
    type: String,
    default: ''
  },

  bloodGroup: {
    type: String,
    default: 'Not specified'
  },

  medicalHistory: {
    type: String,
    default: 'No previous history'
  }

}, { timestamps: true })

const Patient = mongoose.model('Patient', patientSchema)

export default Patient
