const mongoose = require("mongoose");

const mechanicSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  availability: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Mechanic", mechanicSchema);