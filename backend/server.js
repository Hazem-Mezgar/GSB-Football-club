require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const db = require('./Database/Database');
const routes = require('./Routes');
const path = require('path');

const app = express();

// Serve static files (e.g., for uploads)
app.use('/uploads', express.static(path.join(__dirname, 'Uploads')));

// Middleware
app.use(express.json());
app.use(cors({ 
  origin: 'http://localhost:5173', // Frontend URL
  credentials: false // No cookies
}));

// Connect to MongoDB
mongoose.connect(db.url, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
})
  .then(() => {
    console.log('MongoDB connected successfully');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Routes
routes(app);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});