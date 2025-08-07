// server.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

// ✅ Routes
const adminAuthRoutes = require('./routes/adminAuthRoutes');
const adminRoute = require('./routes/adminRoute');

const employeeAuthRoutes = require('./routes/employeeAuthRoutes');
const employeeRoutes = require('./routes/employeeRoutes');

const customerRoutes = require('./routes/customerRoutes'); // ✅ Import


const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Connect to MongoDB
connectDB();

// ✅ Middleware
app.use(express.json());

// ✅ Admin Routes
app.use('/api/admin/login', adminAuthRoutes);           // Admin login
app.use('/api/admin/employees', adminRoute);  // Admin manages employees

// ✅ Employee Routes
app.use('/api/employee/login', employeeAuthRoutes);      // Employee login
app.use('/api/employees', employeeRoutes);              // Employee features


// ✅ Customer Routes
app.use('/api/customers', customerRoutes); 

// ✅ Default Route
app.get('/', (req, res) => {
  res.send('Business Management System API is running!');
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
