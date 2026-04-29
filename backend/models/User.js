const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
{
  name: String,

  email: {
    type: String,
    unique: true
  },

  password: String,

  role: {
    type: String,
    enum: ['customer', 'admin', 'mechanic'],
    default: 'customer'
  },

  phone: String,

  vehicleNumber: String,

  vehicleType: String
},
{ timestamps: true }
)

module.exports = mongoose.model('User', userSchema)