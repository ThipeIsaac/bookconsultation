const express = require('express');
const router = express.Router();
const lectureController = require('../controllers/lecture_controller');

router.post('/create', lectureController.CreateConsultation);
router.post('/cancel', lectureController.CancelConsultation);
router.get('/view/:LectureID', lectureController.ViewConsultation);

module.exports = router;