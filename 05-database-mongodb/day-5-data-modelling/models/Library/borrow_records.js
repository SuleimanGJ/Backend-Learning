import mongoose from "mongoose";
import { libraryDB } from "./db.js";

const borrowRecordSchema = mongoose.Schema({
    book_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "books",
        required: true
    },
    member_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "members",
        required: true
    },
    borrow_date: {
        type: Date,
        default: Date.now
    },
    return_date: {
        type: Date
    }
}, { timestamps: true });

export const borrowRecord = libraryDB.model("borrow_records", borrowRecordSchema);