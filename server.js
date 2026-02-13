require('dotenv').config({ path: './config/.env' }); // Load environment variables from .env file
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User'); // Import the User model

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('Connected to MongoDB');
})
.catch((error) => {
  console.error('Error connecting to MongoDB:', error);
});

// Routes

// GET: Return all users
app.get('/users', async (req, res) => {
  try {
    const users = await User.find(); // Fetch all users from the database
    res.json(users); // Return users as JSON
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST: Add a new user to the database
app.post('/users', async (req, res) => {
  const user = new User({
    name: req.body.name,
    email: req.body.email,
    age: req.body.age
  });
  try {
    const newUser = await user.save(); // Save the new user to the database
    res.status(201).json(newUser); // Return the created user
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT: Edit a user by ID
app.put('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }); // Update user by ID
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user); // Return the updated user
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: Remove a user by ID
app.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id); // Delete user by ID
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted' }); // Confirm deletion
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
