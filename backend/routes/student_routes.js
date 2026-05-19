const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student_controllers');

router.post('/create', studentController.createConsultation);
router.delete('/cancel', studentController.cancelConsultation);
router.get('/view:StudentID', studentController.VeiwConsultation);

module.exports = router;