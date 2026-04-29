const express = require('express')
const router = express.Router()

const Booking = require('../models/Booking')
const User = require('../models/User')

/* Get all bookings */
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('mechanicId', 'name email')
      .populate('customerId', 'name email')

    res.json(bookings)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

/* Get all mechanics */
router.get('/mechanics', async (req, res) => {
  try {
    const mechanics = await User.find({ role: 'mechanic' })
    res.json(mechanics)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

/* Assign mechanic */
router.put('/assign/:id', async (req, res) => {
  try {
    const { mechanicId } = req.body

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        mechanicId,
        status: 'Assigned'
      },
      { new: true }
    )

    res.json(booking)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
/* Update booking status */
router.put('/status/:id', async (req, res) => {
  try {
    const { status } = req.body

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )

    res.json(booking)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router