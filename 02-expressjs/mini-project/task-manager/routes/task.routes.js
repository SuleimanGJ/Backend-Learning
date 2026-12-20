import { Router } from "express";
import { auth } from "../middleware/auth.middleware.js";
import { getAllTask, createTask, updateTask, deleteTask } from "../controllers/task.controller.js";

const router = Router();

router.ger("/", auth , getAllTask);
router.post("/:id", auth, createTask);
router.put("/:id", auth, updateTask);
router.delete("/:id", auth, deleteTask);


export default router;