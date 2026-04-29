const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

/* Create Booking */
router.post("/", async (req, res) => {
  try {
    const { mechanicId, serviceDate } = req.body;

    if (mechanicId) {
      const alreadyBooked = await Booking.findOne({
        mechanicId,
        serviceDate
      });

      if (alreadyBooked) {
        return res.status(400).json({
          message: "Mechanic already booked for this date"
        });
      }
    }

    const booking = await Booking.create(req.body);

    res.status(201).json(booking);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

/* Get All Bookings (Admin Use) */
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customerId")
      .populate("mechanicId");

    res.json(bookings);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

/* Get Customer Bookings */
router.get("/customer/:id", async (req, res) => {
  try {
    const bookings = await Booking.find({
      customerId: req.params.id
    }).populate("mechanicId");

    res.json(bookings);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

/* Update Booking */
router.put("/:id", async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(booking);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;