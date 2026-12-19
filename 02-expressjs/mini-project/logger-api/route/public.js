import { Router } from "express";
import { generateToken } from "../utils/token.js";


const router = Router();

router.get("/token", (req, res) => {
    const token = generateToken();

    res.status(200).json({
        message: "Token generated",
        token: token
    });
});

router.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to the home page"
    });
});


export default router;