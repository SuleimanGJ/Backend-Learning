import express from "express";
import userRouter from "./routes/user.routes.js";

const app = express();
const PORT = 3008;

const requestLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`${timestamp} - ${req.method} ${req.url}`);
    next();
};

app.use(requestLogger);

app.use("/api/v1/users", userRouter);

app.get("/", (req, res) => {
    res.send("Welcome to the Server");
});


app.listen(PORT, (req, res) => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});