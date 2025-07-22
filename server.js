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









// server.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Connect to MongoDB
connectDB();

// ✅ Middleware
app.use(express.json());

// ✅ Routes
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);

// ✅ Default Route
app.get('/', (req, res) => {
  res.send('Business Management System API is running!');
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
