const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student_controllers');

router.post('/consultation', studentController.createConsultation);
router.delete('/consultation', studentController.cancelConsultation);
router.get('/consultation:StudentID', studentController.VeiwConsultation);

module.exports = router;