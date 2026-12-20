import { Router } from "express";
import { Login, Logout } from "../controllers/auth.controller.js";

const router = Router();

router.post("/login", Login);


router.ger("/logout", Logout);

export default router;