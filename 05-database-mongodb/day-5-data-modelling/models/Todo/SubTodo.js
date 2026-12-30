import mongoose from "mongoose";
import TodoDB from "./db.js";

const subTodoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    completed: {
        type: Boolean,
        defualt: false
    }
}, {
    timestamps: true
});


export const Subtodos = TodoDB.model("subtodos", subTodoSchema);