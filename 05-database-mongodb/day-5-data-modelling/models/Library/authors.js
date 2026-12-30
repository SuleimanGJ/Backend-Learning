import mongoose from "mongoose";
import { libraryDB } from "./db.js";

const authorSchema = mongoose.Schema({
    full_name: {
        type: String,
        required: true,
        trim: true
    },
    country: {
        type: String,
        required: true,
        trim: true
    }
}, { timestamps: true });

export const Author = libraryDB.model("authors", authorSchema);