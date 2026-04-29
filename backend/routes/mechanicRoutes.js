const express = require("express");
const router = express.Router();
const Mechanic = require("../models/Mechanic");

router.post("/", async (req, res) => {
  try {
    const mechanic = await Mechanic.create(req.body);
    res.status(201).json(mechanic);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  const mechanics = await Mechanic.find();
  res.json(mechanics);
});

module.exports = router;