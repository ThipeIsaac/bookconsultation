const studentServices = require('../services/student_services');

class StudentControllers {

    async createConsultation(req, res, next){

        try {

            const {StudentID, ConsultationDate, ConsultationTime, LectureID} =  req.body;

            if (!StudentID || !ConsultationDate || !ConsultationTime || !LectureID){

                return res.status(400).json({
                    success: false,
                    message: 'Consultation details are required'
                });
            }

            const consultationDetails = await studentServices.CreateConsultation(
                StudentID, ConsultationDate, ConsultationTime, LectureID
            );

            res.status(201).json({

                success: true,
                message: 'Consultation booked succesfully',
                data: consultationDetails

            });
            
        } catch (error) {

            next(error);
            
        }
    }

    async cancelConsultation(req, res, next){

        try {

            const {StudentID, ConsultationDate, ConsultationTime } = req.body;

            const consultationDetails = await studentServices.CancelConsultation(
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

        const { StudentID } = req.params;

        if(!StudentID){
            req.status.jason({
                success: false,
                message: "Student ID is required"
            });
        }

        const consultations = await studentServices.ViewConsultation(StudentID);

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

module.exports = new StudentControllers();