const { LoginService, RegisterService } = require("../services/AuthService");

exports.Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Email and password are required'
            });
        }

        const { token, user } = await LoginService({ email, password });

        res.json({
            success: true,
            token,
            user
        });
    } catch (err) {
        res.status(401).json({
            success: false,
            error: err.message
        });
    }
};

exports.Register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Name, email and password are required'
            });
        }

        const user = await RegisterService({ name, email, password });

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            user
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            error: err.message
        });
    }
};