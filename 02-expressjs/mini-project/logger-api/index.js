import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import logger from "./middleaware/logger.js";
import publicRoutes from "./route/public.js";
import privateRoutes from "./route/private.js";

const app = express();
const PORT = 3000;



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if(!fs.existsSync(path.join(__dirname, "logs"))){
    fs.mkdirSync(path.join(__dirname, "logs"));
    console.log(`Folder created!`);
}


app.use(express.json());
app.use(logger)
app.use("/public", publicRoutes);
app.use("/private", privateRoutes);

app.get("/", (req, res) => {
    res.send("Health route");
});

app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});