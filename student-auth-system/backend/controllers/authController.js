const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mockDB = require('../mockDB');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// Register Student
exports.register = async (req, res) => {
  try {
    const { name, email, password, course } = req.body;

    // Validation
    if (!name || !email || !password || !course) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if student already exists
    let student = await mockDB.findByEmail(email);
    if (student) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_ROUNDS) || 10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new student
    student = await mockDB.create({
      name,
      email,
      password: hashedPassword,
      course,
    });

    // Generate token
    const token = generateToken(student._id);

    res.status(201).json({
      message: 'Student registered successfully',
      token,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        course: student.course,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error during registration', error: err.message });
  }
};

// Login Student
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Find student
    const student = await mockDB.findByEmail(email);
    if (!student) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Compare password
    const isPasswordMatch = await bcrypt.compare(password, student.password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(student._id);

    res.status(200).json({
      message: 'Login successful',
      token,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        course: student.course,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error during login', error: err.message });
  }
};

// Get current student
exports.getCurrentStudent = async (req, res) => {
  try {
    const student = await mockDB.findById(req.student.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        course: student.course,
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching student', error: err.message });
  }
};
