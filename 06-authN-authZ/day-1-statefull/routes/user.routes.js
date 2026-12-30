import { Router } from "express";
import { signup, login, logout } from "../controllers/user.controller.js";

const router = Router();

router.post("/siggup", signup);
router.post("/login", login);
router.post("/logout", logout);

export default router;