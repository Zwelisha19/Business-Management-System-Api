// const express = require('express');
// const { errorHandler } = require('./utils/errorHandler');
// const authRoutes = require('./routes/authRoutes'); // Add this line
// const app = express();
// const PORT = 5000;

// // Middleware to parse JSON
// app.use(express.json());



// // Routes
// app.use('/api/auth', authRoutes); // This connects your auth routes

// // Sample route
// app.get('/', (req, res) => {
//   res.send('Business Management System API is running!');
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });







// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const authRoutes = require('./routes/authRoutes');
// const employeeRoutes = require('./routes/employeeRoutes');

// const app = express();
// const PORT = 5000;

// // ✅ MongoDB Atlas connection
// const MONGO_URI = 'mongodb+srv://zwelishasiwela2:X8IB42VlqWJBwkxh@cluster0.insd61y.mongodb.net/retail';

// // ✅ Connect to MongoDB Atlas
// mongoose.connect(MONGO_URI)
//   .then(() => console.log('✅ Connected to MongoDB Atlas'))
//   .catch((err) => console.error('❌ MongoDB connection error:', err));

// // ✅ Middleware
// app.use(express.json());

// // ✅ Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/employees', employeeRoutes); 

// // ✅ Default Route
// app.get('/', (req, res) => {
//   res.send('Business Management System API is running!');
// });

// // ✅ Start Server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });









// // server.js
// require('dotenv').config();
// const express = require('express');
// const connectDB = require('./config/db');
// const authRoutes = require('./routes/authRoutes');
// const employeeRoutes = require('./routes/employeeRoutes');
// const employeeAuthRoutes = require('./routes/employeeAuthRoutes');

// const app = express();
// const PORT = process.env.PORT || 5000;

// // ✅ Connect to MongoDB
// connectDB();

// // ✅ Middleware
// app.use(express.json());

// // ✅ Routes

// app.use('/api/auth', authRoutes);
// app.use('/api/employee/auth', employeeAuthRoutes);
// app.use('/api/employees', employeeRoutes);


// // ✅ Default Route
// app.get('/', (req, res) => {
//   res.send('Business Management System API is running!');
// });

// // ✅ Start Server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });

















// server.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

// ✅ Routes
const adminAuthRoutes = require('./routes/adminAuthRoutes');
const adminRoute = require('./routes/adminRoute');

const employeeAuthRoutes = require('./routes/employeeAuthRoutes');
const employeeRoutes = require('./routes/employeeRoutes');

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

// ✅ Default Route
app.get('/', (req, res) => {
  res.send('Business Management System API is running!');
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
