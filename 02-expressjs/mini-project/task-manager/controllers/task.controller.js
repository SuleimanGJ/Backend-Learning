import { readTasks, writeTask } from "../utils/file.js";
import uuid from "uuid"


const getAllTask = async (req, res) => {
    const tasks = await readTasks();
    const filteredTasks = tasks.filter(t => t.username === req.session.user.username );
    res.status(200).json({ filteredTasks });
}
const createTask = async (req, res) => {
    const { title, description } = req.body;
    const tasks = await readTasks();

    const newTask = {
        id: uuid(),
        title,
        description,
        completed: false,
        username: req.session.user.username
    };

    tasks.push(newTask);
    await writeTask(tasks);
}
const updateTask = (req, res) => {}
const deleteTask = (req, res) => {}


export { getAllTask, createTask, updateTask, deleteTask };