require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

// ✅ Routes
const adminAuthRoutes = require('./routes/adminAuthRoutes');
const adminRoute = require('./routes/adminRoute');

const employeeAuthRoutes = require('./routes/employeeAuthRoutes');
const employeeRoutes = require('./routes/employeeRoutes');

const { adminRouter, employeeRouter } = require('./routes/customerRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Connect to MongoDB
connectDB();

// ✅ Middleware
app.use(express.json());

// ✅ Admin Routes
app.use('/api/admin/login', adminAuthRoutes);
app.use('/api/admin/employees', adminRoute);
app.use('/api/admin/customers', adminRouter);

// ✅ Employee Routes
app.use('/api/employee/login', employeeAuthRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/employee/customers', employeeRouter);

// ✅ Default Route
app.get('/', (req, res) => {
  res.send('Business Management System API is running!');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
