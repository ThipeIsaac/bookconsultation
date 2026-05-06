const express = require('express');
const authController = require('../controllers/authcontrollers');
const router = express.Router();

router.post('/signup', authController.signup);
router.post('/login', authController.LoginUser);

module.exports = router;