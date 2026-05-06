import { useState } from "react";
import axios from "axios";
import {useNavigate, Link } from "react-router-dom";
import loginValidation from '../Validation/LoginValidation';
import '../styles/login.css'

function Login(){


    const navigate = useNavigate();
    
    const [values, setValues] = useState({
        RoleNumber: "",
        Password: "",
        Role: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        setValues({
            ...values,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = loginValidation(values);
        setErrors(validationErrors);
                    
        console.log("Validation errors: " , validationErrors);
        

        //if no errors send to backend
        if(Object.keys(validationErrors).length === 0 ){

            try{

                const response = await axios.post("http://localhost:5000/api/auth/login",{

                    RoleNumber: values.RoleNumber,
                    Password: values.Password,
                    Role: values.Role
                });
                console.log(response.data);
                alert("Login successful!");

                const token = response.data.token;
                localStorage.setItem("token", token);

                localStorage.setItem("user", JSON.stringify(response.data.user)); 

                if (values.Role === "student"){ // HANDLING navigation here

                    navigate('/student/studentpage');
                } 
                else if (values.Role === "lecture"){

                    navigate('/lecture/lecturepage');
                }
                

            }catch(error){

                alert("Either your password or username is invalid");
                console.log(error);

            }

        }
    };

    return(

        <section className="mainSection">

            <h1 className="LoginHeader"> Login to Your Account </h1>

            <form onSubmit={handleSubmit}>
                <div className="field-group">

                    <label id = "Role">Choose a role</label>
                    <select id = "Role" name = "Role" required value = {values.Role} onChange = {handleChange}>
                        <option value = "">-- select an option --</option>
                        <option value = "student">student</option>
                        <option value = "lecture">lecture</option>
                    </select>

                </div>
                
                <div className="field-group">
                    
                    <label id = "RoleNumber">
                        Role number 
                    </label>
                    <input type = "text" id = "RoleNumber" name = "RoleNumber" value={values.RoleNumber} onChange={handleChange} />

                </div>
                {errors.RoleNumber && <p className="error-msg">{errors.RoleNumber}</p>}

                <div className="field-group">
                <label id = "Password">
                    Password 
                </label>
                <input type = "password" id = "password" name = "Password" value ={values.Password} onChange={handleChange} />

                </div>
                {errors.Password && <p className="error-msg">{errors.Password}</p>}

                <button type="submit">Login</button>

            </form>

            <div className = "right-panel">

                <h2> New Here? </h2>
                <p> Sign up and book a consultation with your lecture</p>
                <Link to = "/signup"> Sign Up</Link>

            </div>

        </section>

    );
}

export default Login;
