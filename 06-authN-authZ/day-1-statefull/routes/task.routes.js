import { Router } from "express";
import { createTask, getTask, getByIdTask, updateTask, deleteTask } from "../controllers/task.controller.js";
import { validateSession } from "../middleware/session.middleware.js";

const router = Router();

router.post("/", validateSession, createTask);
router.get("/", validateSession, getTask);
router.get("/:id", validateSession, getByIdTask);
router.put("/:id", validateSession, updateTask);
router.delete("/:id", validateSession, deleteTask);

export default router;