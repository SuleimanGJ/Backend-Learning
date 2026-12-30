import mongoose from "mongoose";
import TodoDB from "./db.js";

const todoSchema = new mongoose.Schema({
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
    },
    subtodos: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subtodos"
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    }
}, {
    timestamps: true
});

export const Todo = TodoDB.model("Todo", todoSchema);