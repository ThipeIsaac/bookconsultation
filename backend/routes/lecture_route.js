const express = require('express');
const router = express.Router();
const lectureController = require('../controllers/lecture_controller');

router.post('/consultation', lectureController.CreateConsultation);
router.delete('/consultation', lectureController.CancelConsultation);
router.get('/consultation:LectureID', lectureController.VeiwConsultation);

module.exports = router;