import mongoose from "mongoose";
import { libraryDB } from "./db.js";

const bookSchema = mongoose.Schema({
    isbn: {
        type: String,
        required: true
    },
    title: {
        type: String,
        trim: true
    },
    published_year: {
        type: Number
    },
    author_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "authors",
        required: true
    }
}, { timestamps: true });

export const Book = libraryDB.model("books", bookSchema);