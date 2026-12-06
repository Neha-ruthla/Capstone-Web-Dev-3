
import mongoose from 'mongoose'

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  description: {
    type: String,
    required: true
  },

  headOfDepartment: {
    type: String,
    required: true
  },

  location: {
    type: String,
    required: true
  },

  contactNumber: {
    type: String,
    required: true
  },

  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true })

const Department = mongoose.model('Department', departmentSchema)

export default Department
