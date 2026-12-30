import mongoose from "mongoose";
import TodoDB from "./db.js";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    }
}, { timestamps: true });


// Bind directly to TodoDB
export const User = TodoDB.model('User', userSchema);