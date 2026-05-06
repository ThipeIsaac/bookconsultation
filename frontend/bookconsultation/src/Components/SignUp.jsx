import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import inputValidation from "../Validation/SignupValidation";
import '../styles/signup.css'

function SignUp(){

    const navigate = useNavigate();

    const [values, setValues] = useState({
        RoleNumber: "",
        Role: "",
        firstName: "",
        lastName: "",
        password: "",
        rePassword: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setValues({
            ...values,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = inputValidation(values);
        setErrors(validationErrors);

        if(Object.keys(validationErrors).length === 0){

            try{
                const response = await axios.post("http://localhost:5000/api/auth/signup", {
                    RoleNumber: values.RoleNumber,
                    FirstName: values.firstName,
                    LastName: values.lastName,
                    PasswordHash: values.password,
                    Role: values.Role
                });

                console.log(response.data);
                alert("SignUp successful!");

                if(values.Role === 'student'){
                    
                    navigate('/student/studentpage');
                }
                 else if(values.Role === 'lecture'){

                    navigate('/lecture/lecturepage');
                }

            } catch(error){
                alert("Signup failed. Please try again.");
                console.log(error);
            }
        }
    };

    return(
        <section className="mainSection">

            <div className = "right-panel">

                <h2> Already have an account? </h2>
                <p>Log in and book a consultation</p>
                <Link to = "/"> Login </Link>

            </div>

            <h1 className="signUpHeading"> Create Account </h1>

            <form onSubmit={handleSubmit}>

                <div className="field-group">

                    <label htmlFor="RoleNumber">Enter your Role number</label>
                    <input type="text" id="RoleNumber" name="RoleNumber" value={values.RoleNumber} onChange={handleChange} />

                </div>
                {errors.RoleNumber && <p className="error-msg">{errors.RoleNumber}</p>}

                <div className="field-group">

                    <label htmlFor="RoleSelection">Choose a role</label>
                    <select id="RoleSelection" name="Role" value={values.Role} onChange={handleChange}>
                        <option value="">-- select an option --</option>
                        <option value="student">student</option>
                        <option value="lecture">lecture</option>
                    </select>

                </div>
                {errors.Role && <p className="error-msg">{errors.Role}</p>}

                <div></div>

                <div className = "field-group">

                    <label htmlFor="firstName">Enter your First name</label>
                    <input type="text" id="firstName" name="firstName" value={values.firstName} onChange={handleChange} />

                </div>
                {errors.firstName && <p className="error-msg">{errors.firstName}</p>}



                <div className="field-group">

                    <label htmlFor="lastName">Enter your Last name</label>
                    <input type="text" id="lastName" name="lastName" value={values.lastName} onChange={handleChange} />

                </div>
                {errors.lastName && <p className="error-msg">{errors.lastName}</p>}

                <div className="field-group">

                    <label htmlFor="password">Enter your Password</label>
                    <input type="password" id="password" name="password" value={values.password} onChange={handleChange} />

                </div>
                {errors.password && <p className="error-msg">{errors.password}</p>}

                <div className="field-group">

                    <label htmlFor="rePassword">Re-enter your Password</label>
                    <input type="password" id="rePassword" name="rePassword" value={values.rePassword} onChange={handleChange} />

                </div>
                {errors.rePassword && <p className="error-msg">{errors.rePassword}</p>}

                <button type="submit">Sign up</button>

            </form>

        </section>
    );
}

export default SignUp;
