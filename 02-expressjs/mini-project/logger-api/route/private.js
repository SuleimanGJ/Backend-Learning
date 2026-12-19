import { Router } from "express";
import auth from "../middleaware/auth.js";

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();

router.get("/dashboard", auth, (req, res) => {
    res.status(200).send(
        `Welcome to the dashboard: ${req.user.name}`
    );
});

// **TODO**
// 1. store all the logs
// 2. get all the logs
// 3. download the logs



router.get("/logs", (req, res) => {
    const logFile = fs.readFileSync(path.join(__dirname, "../logs", "requests.log"));
    res.status(200).send(logFile);

    // const logFiles = path.join(__dirname, "../logs", "requests.log");
    // res.status(200).sendFile(logFiles);

    // const logFile = path.join(__dirname, "../logs", "requests.log");
    // res.status(200).download(logFile);
});






/*
// 1. res.send() - Sends in-memory data
router.get('/text', (req, res) => {
  res.send('<h1>Hello World</h1>'); // Sets Content-Type: text/html
});

// 2. res.sendFile() - Streams a file to render in the browser
router.get('/view-pdf', (req, res) => {
  const filePath = path.join(__dirname, 'files', 'manual.pdf');
  res.sendFile(filePath); // Opens PDF inside the browser tab
});

// 3. res.download() - Forces the browser to download the file
router.get('/download-pdf', (req, res) => {
  const filePath = path.join(__dirname, 'files', 'manual.pdf');
  // Optional 2nd argument customizes the downloaded filename
  res.download(filePath, 'User-Manual-2026.pdf'); 
});
*/


export default router;