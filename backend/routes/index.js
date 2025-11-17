const express = require('express');
const router = express.Router();

const auth = require('./auth');
const courses = require('./courses');
const upload = require('./upload');
const admin = require('./admin');

router.use('/auth', auth);
router.use('/courses', courses);
router.use('/upload', upload);
router.use('/admin', admin);

module.exports = router;
