const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true
  },
  mechanicId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Mechanic",
    default: null
  },
  serviceDate: String,
  timeSlot: String,
  serviceType: String,
  issueDescription: String,
  vehicleNumber: String,
  vehicleModel: String,
  status: {
    type: String,
    default: "Pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);