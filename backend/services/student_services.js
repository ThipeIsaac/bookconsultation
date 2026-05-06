const database =  require('../config/database');

class StudentServices{

    async CreateConsultation(StudentID, ConsultationDate, ConsultationTime, LectureID){

        try {

            const results = await database.query(
                `INSERT INTO StudentConsultations (StudentID, ConsultationDate, ConsultationTime, LectureID) 
                VALUES (?, ?, ?, ?)`,

                [StudentID, ConsultationDate, ConsultationTime, LectureID]
            );

            return results;
            
        } catch (error) {
            
            if(error.code === "ER_DUP_ENTRY"){

                throw new Error('A consultation for this session already exists');
            }

            throw error;
            
        }
    
    }

    async CancelConsultation(StudentID, ConsultationDate, ConsultationTime){

            const results = await database.query(

                `DELETE FROM StudentConsultations WHERE StudentID = ? AND ConsultationDate = ? AND ConsultationTime = ?`,

                [StudentID, ConsultationDate, ConsultationTime]
            );

            if( results.affectedRows === 0){
                
                 throw new Error('Consultation not found');
            }

            return {message: "Consultation cancelled succesfully"};
        
    }

    async ViewConsultation(StudentID){

        const [results] =  await database.query(

            `SELECT * FROM StudentConsultations WHERE StudentID = ?`,
            [StudentID]
        );

        if( results.length === 0){

            throw new Error("You have no consultations");
        }

        return results;

    }


}

module.exports = new StudentServices();