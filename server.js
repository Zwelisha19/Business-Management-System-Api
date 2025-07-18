const express = require('express');
const { errorHandler } = require('./utils/errorHandler');
const authRoutes = require('./routes/authRoutes'); // Add this line
const app = express();
const PORT = 5000;

// Middleware to parse JSON
app.use(express.json());



// Routes
app.use('/api/auth', authRoutes); // This connects your auth routes

// Sample route
app.get('/', (req, res) => {
  res.send('Business Management System API is running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
