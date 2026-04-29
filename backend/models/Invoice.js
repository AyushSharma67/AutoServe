const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Booking",
    required: true
  },
  amount: { type: Number, required: true },
  fileUrl: { type: String, default: "" },
  generatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Invoice", invoiceSchema);