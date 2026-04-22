const express = require('express');
const { updatePassword, updateCourse, getProfile } = require('../controllers/studentController');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.get('/profile', auth, getProfile);
router.put('/update-password', auth, updatePassword);
router.put('/update-course', auth, updateCourse);

module.exports = router;
