const bcrypt = require('bcryptjs');
const mockDB = require('../mockDB');

// Update Password
exports.updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword, confirmPassword } = req.body;

    // Validation
    if (!oldPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: 'New passwords do not match' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Find student
    const student = await mockDB.findById(req.student.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Verify old password
    const isPasswordMatch = await bcrypt.compare(oldPassword, student.password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: 'Old password is incorrect' });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_ROUNDS) || 10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password
    await mockDB.update(req.student.id, { password: hashedPassword });

    res.status(200).json({ message: 'Password updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating password', error: err.message });
  }
};

// Update Course
exports.updateCourse = async (req, res) => {
  try {
    const { course } = req.body;

    // Validation
    if (!course) {
      return res.status(400).json({ message: 'Please provide a course' });
    }

    const validCourses = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical', 'Other'];
    if (!validCourses.includes(course)) {
      return res.status(400).json({ message: `Course must be one of: ${validCourses.join(', ')}` });
    }

    // Find and update student
    const student = await mockDB.update(req.student.id, { course });

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({
      message: 'Course updated successfully',
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        course: student.course,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating course', error: err.message });
  }
};

// Get Student Profile
exports.getProfile = async (req, res) => {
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
        createdAt: student.createdAt,
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching profile', error: err.message });
  }
};
