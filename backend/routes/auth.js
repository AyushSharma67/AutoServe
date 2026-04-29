const express = require('express')
const router = express.Router()
const User = require('../models/User')

/* Register */
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, phone } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' })
    }

    const user = await User.create({
      name,
      email,
      password,
      role: 'customer',
      phone
    })

    res.json({
      message: 'Registration successful',
      user
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

/* Login */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })

    if (!user || user.password !== password) {
      return res.status(401).json({
        message: 'Invalid credentials'
      })
    }

    res.json({
      message: 'Login successful',
      user
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router