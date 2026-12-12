const http = require("http");

// Create a local server to receive data from
const server = http.createServer((req, res) => {
    const url = req.url;
    if (url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Home page");
    } else if (url === "/projects") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Projects");
    } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("This page can not be found!");
    }
});


server.listen(3200, () => console.log("Server is runnig"))