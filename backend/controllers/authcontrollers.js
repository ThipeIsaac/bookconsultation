const authServices = require('../services/authservices');

class AuthControllers {

    async signup(req, res, next) {

        try {

            const { RoleNumber, FirstName, LastName, PasswordHash, Role} = req.body;

            if (!RoleNumber || !FirstName || !LastName || !PasswordHash || !Role) {
                return res.status(400).json({
                    success: false,
                    message: 'User details are required'
                });
            }

            const newUser = await authServices.registerUser(
                RoleNumber,
                FirstName,
                LastName,
                PasswordHash,
                Role
            );

            res.status(201).json({
                success: true,
                message: 'User registered successfully',
                data: newUser
            });

        } catch (error) {
            next(error);
        }
    }

    async LoginUser(req, res, next) {

        try {

            const { RoleNumber, Password, Role} = req.body;

            if (!RoleNumber || !Password || !Role) {
                return res.status(400).json({
                    success: false,
                    message: 'Login details are required!'
                });
            }

            const userLogin = await authServices.LoginUser(RoleNumber, Password, Role);

            res.status(200).json({
                success: true,
                message: 'Login successful',
                token: userLogin.token,
                user: userLogin.user
            });

        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AuthControllers();