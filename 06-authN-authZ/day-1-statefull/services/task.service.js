import { Task } from "../models/task.model.js";
import mongoose from "mongoose";

const createTaskService = async (userId, title, description ) => {
    const task = new Task({ userId, title, description });
    return await task.save();
}


const getTasksService = async (userId ) => {
    const tasks = await Task.find();
    if(!tasks){
        throw new Error("Tasks not found");
    }
    return tasks;
}


const getByIdTaskService = async (userId, taskId ) => {
    if (!mongoose.isValidObjectId(taskId)) {
    const error = new Error('Invalid task ID');
    error.statusCode = 400;
    throw error;
  }
    const task = await Task.findOne({ _id: taskId, userId });
    if(!task){
        throw new Error("Task not found inside get");
    }
    return task;
}


const updateTaskService = async (userId, taskId, title, description ) => {
    const task = await Task.findOneAndUpdate(
        { _id: taskId, userId },
        { $set: { title, description } },
        { new: true, runValidators: true }
    );
    return await task.save();
}


const deleteTaskService = async (userId, taskId ) => {
    const task = await Task.findOneAndDelete({ _id: taskId, userId });
    if(!task){
        throw new Error("Task not found");
    }
    return task;
}

export { createTaskService, getTasksService, getByIdTaskService, updateTaskService, deleteTaskService };