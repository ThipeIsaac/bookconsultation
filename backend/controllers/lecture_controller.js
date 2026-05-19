const lectureServices = require('../services/lecture_services');

class LectureControllers {

    async CreateConsultation(req, res, next){

        try {

            const {LectureID, CourseCode, ConsultationDate, ConsultationTime} =  req.body;

            if (!LectureID || !CourseCode || !ConsultationDate || !ConsultationTime){

                return res.status(400).json({
                    success: false,
                    message: 'Consultation details are required'
                });
            }

            const consultationDetails = await lectureServices.CreateConsultation(
                LectureID, CourseCode, ConsultationDate, ConsultationTime
            );

            res.status(201).json({

                success: true,
                message: 'Consultation created succesfully',
                data: consultationDetails

            });
            
        } catch (error) {

            next(error);
            
        }
    }

    async CancelConsultation(req, res, next){

        try {

            const {LectureID, ConsultationDate, ConsultationTime } = req.body;

            const consultationDetails = await lectureServices.CancelConsultation(
            LectureID, ConsultationDate, ConsultationTime);

        res.status(200).json({
            success: true,
            message: 'Consultation Cancelled!',
            data: consultationDetails
        });
            
        } catch (error) {

            next(error);
            
        }

    }

    async ViewConsultation(req, res, next){

        try {

        const { LectureID } = req.params;

        if(!LectureID){
            return res.status(400).json({
                success: false,
                message: "Lecture ID is required"
            });
        }

        const consultations = await lectureServices.ViewConsultation(LectureID);

        res.status(200).json({

            success: true,
            message: "Consultations retrieved successfully",
            data: consultations
        });
            
        } catch (error) {
            
            next(error);
        }
    }

}

module.exports = new LectureControllers();