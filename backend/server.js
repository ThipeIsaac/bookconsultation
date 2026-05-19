const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/database');

const app = express();
const port = process.env.PORT || 5000

//Middleware
app.use(cors());
app.use(express.json());

//Importing our routes

const authRoutes = require('./routes/authroutes');
const lectureRoutes = require('./routes/lecture_route');
const studentRoutes = require('./routes/student_routes');

//Registering the routes

app.use('/api/auth', authRoutes);
app.use('/api/lecture',lectureRoutes);
app.use('/api/student', studentRoutes);

app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(500).json({ success: false, message: err.message });
});

//sample test endpoint
app.get('/api/hello', (req, res) => {
  res.json({ message: 'let it begin then' });
});



app.listen(port, () => {

    console.log(`Server is running on http://localhost:${port}`);
});

db.getConnection().then(connection => { 
    console.log("Database connected successfully");
    connection.release();
})
.catch(err => {
    console.error("Database connection failed:", err)
});


