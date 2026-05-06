const lectureServices = require('../services/lecture_services');

class LectureControllers {

    async CreateConsultation(req, res, next){

        try {

            const {LectureID, ConsultationDate, ConsultationTime} =  req.body;

            if (!LectureID || !ConsultationDate || !ConsultationTime){

                return res.status(400).json({
                    success: false,
                    message: 'Consultation details are required'
                });
            }

            const consultationDetails = await lectureServices.CreateConsultation(
                LectureID, ConsultationDate, ConsultationTime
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

            const {StudentID, ConsultationDate, ConsultationTime } = req.body;

            const consultationDetails = await lectureServices.CancelConsultation(
            StudentID, ConsultationDate, ConsultationTime
            );

        res.status(200).json({
            success: true,
            message: 'Consultation Cancelled!',
            data: consultationDetails
        });
            
        } catch (error) {

            next(error);
            
        }

    }

    async VeiwConsultation(req, res, next){

        try {

        const { LectureID } = req.params;

        if(!LectureID){
            req.status.jason({
                success: false,
                message: "Student ID is required"
            });
        }

        const consultations = await lectureServices.ViewConsultation(StudentID);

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