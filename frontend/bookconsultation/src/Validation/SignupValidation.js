function inputValidation(values){

    const errors = {};
    const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
    const roleNumberRegex = /^\d+$/;

    // Role Number validation
    if(!values.RoleNumber){
        
        errors.RoleNumber = "Role number is required";
    }
     else if(!roleNumberRegex.test(values.RoleNumber)){

        errors.RoleNumber = "Role number must be numeric";
    }

    // Role validation
    if(!values.Role){
        errors.Role = "Please select a role";
    }

    // First name validation
    if(!values.firstName){
        errors.firstName = "First name is required";
    }

    // Last name validation
    if(!values.lastName){
        errors.lastName = "Last name is required";
    }

    // Password validation
    if(!values.password){
        errors.password = "Password is required";
    } else if(!passwordRegex.test(values.password)){
        // regex already enforces 8+ chars, uppercase, lowercase, number
        errors.password = "Password must be at least 8 characters and contain uppercase, lowercase, and a number";
    }

    // Confirm password validation — only check if password itself is valid
    if(!values.rePassword){
        errors.rePassword = "Please confirm your password";
    } 
    else if(values.rePassword !== values.password){
        errors.rePassword = "Passwords do not match";
    }

    return errors;
}

export default inputValidation;