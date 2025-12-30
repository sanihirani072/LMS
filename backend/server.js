const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load environment variables
dotenv.config();

// Import models
const User = require('./models/User');
const Category = require('./models/Category');
const Book = require('./models/Book');
const BorrowedBook = require('./models/BorrowedBook');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const bookRoutes = require('./routes/books');
const categoryRoutes = require('./routes/categories');
const borrowedRoutes = require('./routes/borrowed');

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/borrowed', borrowedRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lms_new_db', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('MongoDB connected');

  // Create default admin and user if they don't exist
  const adminExists = await User.findOne({ email: 'admin@amroli.com' });
  if (!adminExists) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin1', salt);
    const admin = new User({
      name: 'Admin',
      email: 'admin@amroli.com',
      password: hashedPassword,
      role: 'admin'
    });
    await admin.save();
    console.log('Default admin created');
  }

  const userExists = await User.findOne({ email: 'user@amroli.com' });
  if (!userExists) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('user1', salt);
    const user = new User({
      name: 'User',
      email: 'user@amroli.com',
      password: hashedPassword,
      role: 'user'
    });
    await user.save();
    console.log('Default user created');
  }
})
.catch(err => console.log(err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
