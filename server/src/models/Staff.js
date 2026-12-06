
import mongoose from 'mongoose'

const staffSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  role: {
    type: String,
    enum: ['Super Admin', 'Doctor', 'Receptionist', 'Nurse', 'Pharmacist'],
    required: true
  },
  department: { type: String, default: '' },
  qualification: { type: String, default: '' },
  salary: { type: Number, default: 0 },
  joiningDate: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
}, { timestamps: true })

export default mongoose.model('Staff', staffSchema)
