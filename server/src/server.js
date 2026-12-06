
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import dns from 'node:dns'
import patientRoutes from './routes/patientRoutes.js'
import doctorRoutes from './routes/doctorRoutes.js'
import departmentRoutes from './routes/departmentRoutes.js'
import appointmentRoutes from './routes/appointmentRoutes.js'
import admissionRoutes from './routes/admissionRoutes.js'
import medicalRecordRoutes from './routes/medicalRecordRoutes.js'
import medicineRoutes from './routes/medicineRoutes.js'
import billRoutes from './routes/billRoutes.js'
import prescriptionRoutes from './routes/prescriptionRoutes.js'
import staffRoutes from './routes/staffRoutes.js'
import doctorScheduleRoutes from './routes/doctorScheduleRoutes.js'
import notificationRoutes from './routes/notificationRoutes.js'
import auditLogRoutes from './routes/auditLogRoutes.js'
import authRoutes from './routes/authRoutes.js'


// Load environment variables
dotenv.config()

// MongoDB DNS configuration
dns.setServers(['8.8.8.8', '8.8.4.4'])

const app = express()

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || '*'
}))

app.use(express.json())

// Health Check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'MediCare Pro API is running'
  })
})

// Patient Routes
app.use('/api/patients', patientRoutes)

app.use('/api/doctors', doctorRoutes)

app.use('/api/departments', departmentRoutes)

app.use('/api/appointments', appointmentRoutes)

app.use('/api/admissions', admissionRoutes)
app.use('/api/medical-records', medicalRecordRoutes)
app.use('/api/medicines', medicineRoutes)
app.use('/api/bills', billRoutes)
app.use('/api/prescriptions', prescriptionRoutes)
app.use('/api/staff', staffRoutes)
app.use('/api/doctor-schedules', doctorScheduleRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/audit-logs', auditLogRoutes)
app.use('/api/auth', authRoutes)

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB Connected Successfully')
  } catch (error) {
    console.error('MongoDB Connection Failed:', error.message)
    process.exit(1)
  }
}

// Start Server
const startServer = async () => {
  await connectDB()

  const PORT = process.env.PORT || 5000

  app.listen(PORT, () => {
    console.log(`MediCare Pro API running on port ${PORT}`)
  })
}

startServer()
