const express = require("express");
const { Worker } = require("worker_threads")

const app = express();
const port = process.env.PORT || 3000;

// Non-blocking route
app.get("/non-blocking", (req, res) => {
  res.status(200).send("This page is non-blocking.");
});

app.get("/blocking", (req, res) => {
    // Blocking route using Worker Threads
    const worker = new Worker("./worker.js");
    worker.on("message", (data) => {
        res.status(200).send(`Result is ${data}`);
    });

    worker.on("error", (err) => {
        res.status(400).send(`An Error occurred : ${err}`);
    });
// Blocking route not using Worker Threads
//   let result = 0;
//   for (let i = 0; i < 1000000000; i++) {
//     result++;
//   }
//   res.status(200).send(`Result is ${result}`);
});

// Start the server
app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});