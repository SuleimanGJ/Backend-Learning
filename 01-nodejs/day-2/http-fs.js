const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer((req, res) => {
  console.log(req.url);

  const log = `\n${Date.now().toString()}: ${req.url} : ${req.method} : New Request Recieved`;
  
  fs.appendFile("log.txt", log, (err) => {
    if (err) throw err;
    console.log(`Log file created and appended`);

  })

  res.end("Hello from server");

});

const PORT = 9000;

// console.log(global);
// console.log(globalThis);

server.listen(PORT, () => {
  console.log(`Server is Connected at ${PORT}`);

});