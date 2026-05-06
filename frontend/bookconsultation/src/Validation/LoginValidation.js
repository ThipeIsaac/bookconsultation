function loginValidation(values) {
    const errors = {};
    const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
    const roleNumberRegex = /^\d+$/;

    if (!values.RoleNumber) {
        errors.RoleNumber = "Role number is required";
    } else if (!roleNumberRegex.test(values.RoleNumber)) {
        errors.RoleNumber = "Role number must be numeric";
    }

    if (!values.Password) {
        errors.Password = "Password is required";
    } 
    else if (!passwordRegex.test(values.Password)) {
        errors.Password = "Password must contain uppercase, lowercase, and a number";
    }

    return errors;
}

export default loginValidation;