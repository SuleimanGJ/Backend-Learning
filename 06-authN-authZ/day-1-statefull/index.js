import express from "express";
import dotenv from "dotenv";
dotenv.config();
import session from "express-session";

import { connectDB } from "./config/db.js";
import userRouter from "./routes/user.routes.js";
import taskRouter from "./routes/task.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// session config
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 // 1day
    }
}));

app.get("/", (req, res) => {
    res.send("Welcome guys");
});

app.use("/api/user", userRouter);
app.use("/api/task", taskRouter);

connectDB()
.then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    })
}).catch((err) => {
    console.log(`Error connecting to the database: ${err.message}`);
})