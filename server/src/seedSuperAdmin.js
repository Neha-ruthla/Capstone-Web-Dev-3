import dns from 'node:dns'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import User from './models/User.js'

dotenv.config()
dns.setServers(['8.8.8.8', '8.8.4.4'])
const createSuperAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB Connected')

    const existingAdmin = await User.findOne({
      role: 'superadmin'
    }).select('+password')

    if (existingAdmin) {
      if (existingAdmin.password) {
        console.log('Super Admin already exists')
        return
      }

      // Remove an old manually-created admin without a password
      await User.deleteOne({ _id: existingAdmin._id })
    }

    const admin = await User.create({
      name: process.env.SUPERADMIN_NAME,
      email: process.env.SUPERADMIN_EMAIL,
      password: process.env.SUPERADMIN_PASSWORD,
      role: 'superadmin'
    })

    console.log('Super Admin created successfully')
    console.log('Email:', admin.email)
  } catch (error) {
    console.error('Error:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

createSuperAdmin()
