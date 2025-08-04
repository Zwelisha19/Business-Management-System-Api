// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const helmet = require('helmet');
// const morgan = require('morgan');
// const path = require('path');
// require('dotenv').config();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(helmet());
// app.use(morgan('dev'));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Database connection
// require('./config/db');

// // Routes
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/customers', require('./routes/customerRoutes'));
// app.use('/api/employees', require('./routes/employeeRoutes'));
// app.use('/api/inventory', require('./routes/inventoryRoutes'));
// app.use('/api/sales', require('./routes/salesRoutes'));
// app.use('/api/tasks', require('./routes/taskRoutes'));
// app.use('/api/reports', require('./routes/reportRoutes'));

// // Error handling middleware
// app.use(require('./utils/errorHandler'));

// module.exports = app;