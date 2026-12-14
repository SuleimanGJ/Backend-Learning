// Create http server

// const http = require("http");
// const server = http.createServer((req, res) => {
//     res.end("Hello server")
// });

// server.listen(8080, () => {
//     console.log("Server is running at 8080")
// })




// Downloading big files from server (a good way and a bad way)

const http = require("http");
const fs = require("fs");
const { Transform, pipeline } = require("stream");

const server = http.createServer((req, res) => {
    
    // // Downloading big files from server a bad way (fs)
    // const file = fs.readFileSync("sample.txt"); // file size about 60MB, it takes a lot time to load
    // res.end(file);


    // // Downloading big files from server a good way (stream)
    // // stream --> readablestream and writeablestream
    // // readablestream ----> pipe -----> writeablestream
    // const readableStream = fs.createReadStream("sample.txt"); // file size about 60MB, it takes a lot time to load but it uses data as chunks
    // readableStream.pipe(res);



    

    // // Copy files on file systems a bad way
    // const file = fs.readFileSync("sample.txt");
    // fs.writeFileSync("output.txt", file);
    // res.end();


    // // Copy files on file systems a good way
    // const readStream = fs.createReadStream("sample.txt");
    // const writeStream = fs.createWriteStream("output.txt");

    // readStream.on("data", (chunk) => {
    //     console.log("CHUNK:" + chunk);
    //     writeStream.write(chunk);
    // });


    // String processing
    // const readStream = fs.createReadStream("sample.txt");
    // const writeStream = fs.createWriteStream("output.txt");
    
    // // a bad way
    // readStream.on("data", (chunk) => {
    //     const modifiedData = chunk.toString().toUpperCase().replaceAll(/lorem/gi, "World!")
    //     writeStream.write(modifiedData);
    // });

    const readStream = fs.createReadStream("sample.txt");
    const writeStream = fs.createWriteStream("output-uppercase.txt");

    // a good way

    // Create an instance of our transform stream
    const transformStream = new Transform({
        // Transform the chunk to uppercase
        transform(chunk, encoding, callback){
            const transformData = chunk.toString().toUpperCase().replaceAll(/lorem/gi, "World!")
            
            // // Push the transformed data
            // this.push(transformData);
            // // Signal that we're done with this chunk
            // callback();

            // or Signal that we're done with this chunk and Push the transformed data
            callback(null, transformData)
        }
    })

    // // using Chaining Pipes
    // readStream.pipe(transformStream).pipe(writeStream).on('finish', () => {
    //     console.log('Transformation completed!');
    // })



    // using Pipeline - is not a function
    pipeline(readStream, transformStream, writeStream, (err) => {
        if (err) {
        console.error('Pipeline failed:', err);
        } else {
        console.log('Pipeline succeeded!');
        }
    })


    res.end();
});

server.listen(8080, () => {
    console.log("Server is running at 8080")
})