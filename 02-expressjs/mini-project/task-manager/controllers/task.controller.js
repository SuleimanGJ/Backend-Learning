import { readTasks, writeTask } from "../utils/file.js";
import { v4 as uuidv4 } from "uuid";


const getAllTask = async (req, res) => {
    const tasks = await readTasks();
    // const filteredTasks = tasks.filter(t => t.username === req.session.user.username );
    // res.status(200).json({ filteredTasks });
    res.status(200).json(tasks.filter(t => t.username === req.session.user.username ));
}
const createTask = async (req, res) => {
    // console.log(`Body:  ${req.body}`);
    // console.log("Username: " + req.session.user.username);
    const { title, description } = req.body;
    const tasks = await readTasks();

    // use for id uuidv4
    const newTask = {
        id: tasks.length + 1,
        title,
        description,
        completed: false,
        username: req.session.user.username
    };

    tasks.push(newTask);
    await writeTask(tasks);

    return res.status(201).json(newTask);
}
const updateTask = async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;
    const tasks = await readTasks();
    const task = tasks.find(t => t.id === parseInt(id));
    task.title = title;
    task.description = description;
    await writeTask(tasks);
    res.status(200).json({ message: "Updated task"});
}
const deleteTask = async (req, res) => {
    const { id } = req.params;
    const tasks = await readTasks();
    const taskIndex = tasks.findIndex(t => t.id === parseInt(id));
    tasks.splice(taskIndex, 1);
    await writeTask(tasks);
    res.status(200).json({ message: "Deleted task"});
}


export { getAllTask, createTask, updateTask, deleteTask };