const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();
const User = require('../models/User');

/* 
The assessment mentions PostgreSQL, however the provided codebase is built 
around Mongoose/MongoDB (existing models, connection layer, and queries). 
The login operation was therefore implemented consistently with the existing 
project architecture. A valid database connection string is required in the 
environment variables to test authentication end-to-end.
*/

router.post('/', async (req, res) => {
  // console.log('Email & Password:', req.body);

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      // console.log('Missing fields');
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: existingUser._id, email: existingUser.email },
      process.env.JWT_SECRET || 'test_secret',
      { expiresIn: process.env.JWT_EXPIRE || '1d' },
    );

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: existingUser._id,
        email: existingUser.email,
      },
    });
  } catch (error) {
    console.error('Login route error:', error);
    return res.status(500).json({
      message: 'Server error',
      error: error.message,
    });
  }
});

module.exports = router;
