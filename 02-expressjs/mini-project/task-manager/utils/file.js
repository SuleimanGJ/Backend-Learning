import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
 
const filePath = path.join(__dirname, "data", "tasks.json");
const dirPath = path.dirname(filePath);

if(!fs.existsSync(filePath)){
    fs.mkdirSync(dirPath, { recursive: true }); // Create the folder, not the file
    fs.writeFileSync(filePath, "[]", "utf8");
    console.log(`Folder and tasks.json created!`);
}




const readTasks = () => {
    try {
        const data = fs.readFileSync(filePath, "utf8");
        return JSON.parse(data || "[]");
    } catch (error) {
        console.error("Error while reading a file", error);
        return [];
    }
};


const writeTask = (tasks) => {
    try {
        fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2), "utf8");
    } catch (error) {
        console.error("Error while writting a file", error);
        return;
    }
};

export { readTasks, writeTask };