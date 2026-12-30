import {
  createTaskService,
  getTasksService,
  getByIdTaskService,
  updateTaskService,
  deleteTaskService,
} from "../services/task.service.js";

const createTask = async (req, res) => {
    const { title, description } = req.body;
    try {
        const task = await createTaskService( req.session.userId, title, description );
        res.status(201).json({
            success: true,
            data: task,
            message: "Task created successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Error while creating task"
        });
    }    
};


const getTask = async (req, res) => {
    try {
        const task = await getTasksService(req.session.userId);
        res.status(201).json({
            success: true,
            data: task,
            message: "All Task fetched successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Error while fetching task"
        });
    }
};


const getByIdTask = async (req, res) => {
    const taskId = req.params.id;
    try {
        const task = await getByIdTaskService( req.session.userId, taskId );
        res.status(201).json({
            success: true,
            data: task,
            message: "Task fetched successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Error while fetching task"
        });
    }
};


const updateTask = async (req, res) => {
    const taskId = req.params.id;
    const { title, description } = req.body;
    try {
        const task = await updateTaskService( req.session.userId, taskId );
        res.status(201).json({
            success: true,
            data: task,
            message: "Task updated successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Error while updating task"
        });
    }
};


const deleteTask = async (req, res) => {
    const taskId = req.params.id;
    try {
        const task = await deleteTaskService( req.session.userId, taskId );
        res.status(201).json({
            success: true,
            data: task,
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Error while deleting task"
        });
    }
};

export { createTask, getTask, getByIdTask, updateTask, deleteTask };