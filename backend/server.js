const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require('./routes/auth')
const adminRoutes = require('./routes/admin')
const mechanicRoutes = require('./routes/mechanic')
// app.use('/api/mechanic', mechanicRoutes)
// app.use('/api/admin', adminRoutes)
dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/mechanic', mechanicRoutes)
app.use("/customers", require("./routes/customerRoutes"));
app.use("/mechanics", require("./routes/mechanicRoutes"));
app.use("/bookings", require("./routes/bookingRoutes"));
app.use("/invoices", require("./routes/invoiceRoutes"));
//app.use("/", require("./routes/authRoutes"));
app.get("/", (req, res) => {
  res.send("Vehicle Service Center API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});