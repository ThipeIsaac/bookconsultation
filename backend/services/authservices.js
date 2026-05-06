const database = require('../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AuthServices{

    async registerUser(RoleNumber, FirstName, LastName, PasswordHash, Role) {

        if (Role === 'student') {

            const [existingUser] = await database.query(
                'SELECT * FROM Students WHERE StudentID = ?',
                [RoleNumber]
            );

            if (existingUser.length > 0) {
                throw new Error('User already exists');
            }

            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(PasswordHash, saltRounds);

            const [results] = await database.query(
                `INSERT INTO Students (StudentID, FirstName, LastName, PasswordHash) 
                VALUES (?, ?, ?, ?)`,
                [RoleNumber, FirstName, LastName, hashedPassword]
            );

            return {
                id: results.insertId,
                RoleNumber,
                FirstName,
                LastName,
                Role
            };

        } else if (Role === 'lecture') {

            const [existingLecturer] = await database.query(
                'SELECT * FROM Lectures WHERE LectureID = ?',
                [RoleNumber]
            );

            if (existingLecturer.length > 0) {
                throw new Error("User already exists");
            }

            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(PasswordHash, saltRounds);

            const results = await database.query(
                `INSERT INTO Lectures (LectureID, FirstName, LastName, PasswordHash) 
                VALUES (?, ?, ?, ?)`,

                [RoleNumber, FirstName, LastName, hashedPassword]
            );

            return {
                id: results.insertId,
                RoleNumber,
                FirstName,
                LastName,
                Role
            };
        } else {
            throw new Error('Invalid role');
        }
    }

    async LoginUser(RoleNumber, Password, Role){

        if(Role === 'student'){

            const [rows] = await database.query(
                'SELECT * FROM Students WHERE studentID = ?',
                [RoleNumber] 
            );

            if(rows.length === 0){

                throw new Error('Invalid Credentials');
            }

            const user = rows[0];

            const validityCheck = await bcrypt.compare(Password, user.PasswordHash)
            
            if(!validityCheck){
                throw new Error('Invalid credentials');
            }

            const token = jwt.sign(
                {
                    studentID: user.StudentID,
                    FirstName: user.FirstName,
                    role: 'student'
                },

                process.env.JWT_SECRET,
                {expiresIn: '1h'}
            );

            const {PasswordHash, ...userWithoutPassowrd } = user;

            return {user: userWithoutPassowrd, token};


        }
        else if(Role === 'lecture'){

            const [rows] = await database.query(

                'SELECT * FROM Lectures WHERE LectureID = ?',
                [RoleNumber]
            );

            if (rows.length === 0){

                throw new Error('Invalid Credentials');
            }

            const user = rows[0];

            const validityCheck = await bcrypt.compare(Password, user.PasswordHash);

            if (!validityCheck){

                throw new Error('Invalid Credentials');
            }

            const token = jwt.sign(
                {
                    lectureID: user.LectureID,
                    FirstName: user.FirstName,
                    role: 'lecture' 
                },

                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );

            const { PasswordHash, ...userWithoutPassword } = user;

            return { user: userWithoutPassword, token };

        }

        
    }
}

module.exports = new AuthServices();