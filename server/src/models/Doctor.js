
import mongoose from 'mongoose'

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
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
    required: true
  },

  specialization: {
    type: String,
    required: true,
    trim: true
  },

  department: {
    type: String,
    required: true,
    trim: true
  },

  qualification: {
    type: String,
    required: true
  },

  experience: {
    type: Number,
    required: true,
    min: 0
  },

  consultationFee: {
    type: Number,
    required: true,
    min: 0
  },

  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },

  availability: {
    type: String,
    enum: ['Available', 'Unavailable'],
    default: 'Available'
  },

  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true })

const Doctor = mongoose.model('Doctor', doctorSchema)

export default Doctor
