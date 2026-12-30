import mongoose from "mongoose";
import { libraryDB } from "./db.js";

const memberSchema = mongoose.Schema({
    full_name: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        unique: true,
        trim: true,
        required: true
    },
    joined_date: {
        type: Date
    }
}, { timestamps: true });

export const Member = libraryDB.model("members", memberSchema);