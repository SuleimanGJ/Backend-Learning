const http = require("http")


const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "application/json"});
    res.end(JSON.stringify({
        data: "Hello World!"
    }))
})

// // Create a local server to receive data from
// const server = http.createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'application/json' });
//   res.end(JSON.stringify({
//     data: 'Hello World!',
//   }));
// });

server.listen(3500, () => console.log("Server is runnig"))