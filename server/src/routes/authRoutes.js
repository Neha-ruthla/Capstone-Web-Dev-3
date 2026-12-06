
import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

// GENERATE JWT TOKEN
const generateToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured')
  }

  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  )
}

// PATIENT REGISTRATION
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid name, email and password'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      })
    }

    const existingUser = await User.findOne({
      email: normalizedEmail
    })

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      })
    }

    // PUBLIC REGISTRATION: PATIENT ROLE ONLY
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'patient'
    })

    const token = generateToken(user._id)

    res.status(201).json({
      success: true,
      message: 'Patient registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      })
    }

    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.'
    })
  }
})

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const user = await User.findOne({
      email: normalizedEmail
    }).select('+password')

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    )

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    const token = generateToken(user._id)

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.'
    })
  }
})

// GET LOGGED-IN USER
router.get('/me', protect, async (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  })
})

// CREATE STAFF ACCOUNT - SUPER ADMIN ONLY
router.post(
  '/create-staff',
  protect,
  authorizeRoles('superadmin'),
  async (req, res) => {
    try {
      const { name, email, password, role } = req.body

      const allowedRoles = [
        'doctor',
        'receptionist',
        'nurse',
        'pharmacist'
      ]

      if (!name || !email || !password || !role) {
        return res.status(400).json({
          success: false,
          message: 'Please provide all required fields'
        })
      }

      if (password.length < 8) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 8 characters'
        })
      }

      if (!allowedRoles.includes(role)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid staff role'
        })
      }

      const normalizedEmail = email.trim().toLowerCase()

      const existingUser = await User.findOne({
        email: normalizedEmail
      })

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Email already registered'
        })
      }

      const staffUser = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password,
        role
      })

      res.status(201).json({
        success: true,
        message: 'Staff account created successfully',
        user: {
          id: staffUser._id,
          name: staffUser.name,
          email: staffUser.email,
          role: staffUser.role
        }
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Staff account creation failed'
      })
    }
  }
)

export default router
