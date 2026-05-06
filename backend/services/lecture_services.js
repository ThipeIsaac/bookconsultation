const database = require('../config/database');


class LectureServices{

    async CreateConsultation(LectureID, ConsultationDate, ConsultationTime){

        try {

            const results = await database.query(

                `INSERT INTO LectureConsultations (LectureID, ConsultationDate, ConsultationTime) VALUES (?, ?, ?)`,

                [LectureID, ConsultationDate, ConsultationTime]
                
            );
            
        } catch (error) {

            if (error.code === "ER_DUP_ENTRY"){

                throw new Error('A consultation for this slot already exists');
            }

            throw error;
            
        }


    }

    async CancelConsultation(LectureID, ConsultationDate, ConsultationTime){

        const results = await database.query(

            `DELETE FROM LectureConsultations WHERE LectureID = ? AND ConsultationDate = ? AND ConsultationTime = ?`,

            [LectureID, ConsultationDate, ConsultationTime]
        );

        if(results.affectedRows === 0 ){

            throw new Error('Consultation not found');
        }

        return {message: "Consultation cancelled succesfully"};
    }

    async ViewConsultation(LectureID){

        const [results] = await database.query(

            `SELECT * FROM LectureConsultations WHERE LectureID = ?`,
            [LectureID]
        );

        if(results.length === 0){

            throw new Error('You have no consultations');
        }

        return results;
    }
}