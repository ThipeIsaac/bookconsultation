const database = require('../config/database');


class LectureServices{

    async CreateConsultation(LectureID, CourseCode, ConsultationDate, ConsultationTime) {
    try {
        //Ensure the date string is clean before inserting
        const formattedDate = String(ConsultationDate).split("T")[0];

        const [results] = await database.query(

            `INSERT INTO LectureConsultations (LectureID, CourseCode, ConsultationDate, ConsultationTime) VALUES (?, ?, ?, ?)`,

            [LectureID, CourseCode, formattedDate, ConsultationTime]
        );

        return { message: "Consultation created successfully!" };

    } catch (error) {

        if (error.code === "ER_DUP_ENTRY") {

            throw new Error('A consultation for this slot already exists');
        }

        throw error;
    }
}
    

    async CancelConsultation(LectureID, ConsultationDate, ConsultationTime) {

    const formattedDate = String(ConsultationDate).split("T")[0]; 
    const formattedTime = String(ConsultationTime).substring(0, 8);

    const [results] = await database.query( 

        `DELETE FROM LectureConsultations WHERE LectureID = ? AND ConsultationDate = ? AND ConsultationTime = ?`,

        [LectureID, formattedDate, formattedTime]
    );

    if (results.affectedRows === 0) {

        throw new Error('Consultation not found');
    }

    return { message: "Consultation cancelled successfully" };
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

module.exports = new LectureServices();