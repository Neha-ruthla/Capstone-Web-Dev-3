
import mongoose from 'mongoose'

const admissionSchema = new mongoose.Schema({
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
  admissionDate: {
    type: Date,
    required: true
  },
  dischargeDate: {
    type: Date,
    default: null
  },
  roomNumber: {
    type: String,
    required: true
  },
  bedNumber: {
    type: String,
    required: true
  },
  admissionReason: {
    type: String,
    required: true,
    trim: true
  },
  diagnosis: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Admitted', 'Discharged', 'Transferred'],
    default: 'Admitted'
  },
  notes: {
    type: String,
    default: ''
  }
}, { timestamps: true })

const Admission = mongoose.model('Admission', admissionSchema)

export default Admission
