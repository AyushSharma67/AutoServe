const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");

router.post("/login", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await Customer.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: "Customer",
      token: "demo-token"
    });

  } catch (error) {
    res.status(500).json({
      message: "Login failed"
    });
  }
});

module.exports = router;