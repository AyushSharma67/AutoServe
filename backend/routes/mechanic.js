const express = require('express')
const router = express.Router()

const Booking = require('../models/Booking')

/* Get jobs of mechanic */
router.get('/jobs/:mechanicId', async (req, res) => {
  try {
    const jobs = await Booking.find({
      mechanicId: req.params.mechanicId
    }).populate('customerId', 'name email')

    res.json(jobs)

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