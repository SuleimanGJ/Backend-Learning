import { loginUser, registerUser } from "../services/user.service.js";

export const signup = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await registerUser(username, password);
        res.status(201).json({
            success: true,
            data: user,
            message: "User registered successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Error while signing up"
        });
    }
};

export const login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await loginUser(username, password);

        req.session.userId = user._id;

        res.status(200).json({
            success: true,
            data: user,
            message: "User login successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Error while login"
        });
    }
};

export const logout = async (req, res) => {
        try {
        req.session.destroy();
        res.status(200).json({
            success: true,
            message: "User logout successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Error while loging out"
        });
    }
};