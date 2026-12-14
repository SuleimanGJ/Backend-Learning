## Overview
- [x] Introduction
- [x] Streams are NOT ONLY for streaming videos/audios.
- [x] Understanding streams and buffers
- [x] Create http server
- [x] Downloading big files from server (a good way and a bad way)
- [x] Copy files on file systems (a good way and a bad way)
- [x] Create custom streams (Readable / Writable / Transform)
- [x] String processing (a good way and a bad way)
- [x] Pipes
- [x] Pipeline

### Types of streams

- [x] Object mode in streams
- [x] Error handling in streams







## Node.js Streams

- In Node.js, streams are collections of data, which might not be available in full at once and don't have to fit in memory.

- Think of them as conveyor belts that move data from one place to another, allowing you to work with each piece as it arrives rather than waiting for the whole dataset.

- A Node.js stream is an interface for reading or writing data continuously in small pieces called chunks, rather than loading an entire dataset into memory at once.

- Built on top of Node's EventEmitter, streams allow you to process large files, network requests, or real-time feeds with minimal memory overhead.

- Think of streams like water flowing through a pipe. Instead of filling up a bucket (loading everything into memory) and then using the water, you use the water as it flows through the pipe. This is exactly how Node.js streams work with data.





### Streams are one of Node.js's most powerful features and are used extensively in:

- File system operations (reading/writing files)
- HTTP requests and responses
- Data compression and decompression
- Database operations
- Real-time data processing

### Example to Understand Stream in Nodejs
- There is a Restaurant and you oredered 5 items



*** in depth  ***

1. without streaming
data     == load into memory ==>      served memory     == copy to another file ==>     data



2. with streaming
            buffer                                   buffer
data     == readable stream ==>      buffer     ==  writeable stream ==>     data


Buffer 
- its like array
- physical space available in the memory
- divides into chunks (grouping)








#### *** Refet to stream-prac.js or index.js File ***


### Getting Started with Streams

- Streams are one of the fundamental concepts in Node.js for handling data efficiently.

- They allow you to process data in chunks as it becomes available, rather than loading everything into memory at once.



## Why Use Streams?

#### There are several advantages to using streams:

- Memory Efficiency: Process large files without loading them entirely into memory
- Time Efficiency: Start processing data as soon as you have it, instead of waiting for all the data
- Composability: Build powerful data pipelines by connecting streams
- Better User Experience: Deliver data to users as it becomes available (e.g., video streaming)
- Imagine reading a 1GB file on a server with 512MB of RAM:

Without streams: You'd crash the process attempting to load the entire file into memory
With streams: You process the file in small chunks (e.g., 64KB at a time)



### Bad Way

```javascript
const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
// Create a readable stream from a file
const readableStream = fs.createReadStream('input.txt', 'utf8');

// // Create a writable stream to a file
// const writableStream = fs.createWriteStream('output.txt');

    res.end(readableStream);
});

server.listen(8080, () => {
    console.log("Server is running at 8080")
})

```


### Good Way

```javascript
const fs = require('fs');

// Create a readable stream from a file
const readableStream = fs.createReadStream('input.txt', 'utf8');
// Create a writable stream to a file
const writableStream = fs.createWriteStream('output.txt');

// Pipe the data from readable to writable stream
readableStream.pipe(writableStream);

// Handle completion and errors
writableStream.on('finish', () => {
  console.log('File copy completed!');
});

readableStream.on('error', (err) => {
  console.error('Error reading file:', err);
});

writableStream.on('error', (err) => {
  console.error('Error writing file:', err);
});
```





The 4 types of streams you'll use

Core Stream Types
Node.js provides four fundamental types of streams, each serving a specific purpose in data handling:

Stream Type	    Description	                                                            Common Examples
Readable	    Streams from which data can be read (data source)	                     fs.createReadStream(), HTTP responses, process.stdin
Writable	    Streams to which data can be written (data destination)	               fs.createWriteStream(), HTTP requests, process.stdout
Duplex	      Streams that are both Readable and Writable	                           TCP sockets, Zlib streams
Transform	    Duplex streams that can transform data as it's written and read        Zlib streams, crypto streams

Note: All streams in Node.js are instances of EventEmitter, which means they emit events that can be listened to and handled.





Stream Type	            Purpose	                                                 Common Examples
Readable	        Sources from which you consume data.	                    fs.createReadStream(), HTTP requests, process.stdin
Writable	        Destinations to which you send data.	                    fs.createWriteStream(), HTTP responses, process.stdout
Duplex	          Both readable and writable independently.	                TCP sockets (net.Socket), WebSockets
Transform	        A duplex stream that modifies data as it passes through.	zlib.createGzip() (compression), crypto ciphers


### Readable Streams
Readable streams let you read data from a source. Examples include:

- Reading from a file
- HTTP responses on the client
- HTTP requests on the server
- process.stdin


```javascript
const fs = require('fs');

// Create a readable stream from a file
const readableStream = fs.createReadStream('myfile.txt', {
  encoding: 'utf8',
  highWaterMark: 64 * 1024 // 64KB chunks
});

// Events for readable streams
readableStream.on('data', (chunk) => {
  console.log(`Received ${chunk.length} bytes of data.`);
  console.log(chunk);
});

readableStream.on('end', () => {
  console.log('No more data to read.');
});

readableStream.on('error', (err) => {
  console.error('Error reading from stream:', err);
});
```



### Reading Modes
Readable streams operate in one of two modes:

- Flowing Mode: Data is read from the source and provided to your application as quickly as possible using events
- Paused Mode: You must explicitly call stream.read() to get chunks of data from the stream



```javascript
const fs = require('fs');

// Paused mode example
const readableStream = fs.createReadStream('myfile.txt', {
  encoding: 'utf8',
  highWaterMark: 64 * 1024 // 64KB chunks
});

// Manually consume the stream using read()
readableStream.on('readable', () => {
  let chunk;
  while (null !== (chunk = readableStream.read())) {
    console.log(`Read ${chunk.length} bytes of data.`);
    console.log(chunk);
  } });

readableStream.on('end', () => {
  console.log('No more data to read.');
});
```


```javascript
const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

// // Paused mode example with given limited buffer size
// const readStream = fs.createReadStream("sample.txt", {
//   encoding: 'utf8',
//   highWaterMark: 64 * 1024 // 64KB chunks
// });

const readStream = fs.createReadStream("sample.txt");
const writeStream = fs.createWriteStream("output.txt");

  // Manually consume the stream using read()
readStream.on("data", (chunk) => {
    console.log("CHUNK:" + chunk);
    writeStream.write(chunk);
});

// or

// readStream.on('readable', () => {
// let chunk;
// while (null !== (chunk = readStream.read())) {
//   console.log(`Read ${chunk.length} bytes of data.`);
//   console.log(chunk);
// } });

readStream.on('end', () => {
  console.log('No more data to read.');
});

    res.end(readableStream);
});

server.listen(8080, () => {
    console.log("Server is running at 8080")
})
```



### Writable Streams
Writable streams let you write data to a destination. Examples include:

- Writing to a file
- HTTP requests on the client
- HTTP responses on the server
- process.stdout
- Creating a Writable Stream


#### simple example

```javascript
const fs = require('fs');

// Create a writable stream to a file
const writableStream = fs.createWriteStream('output.txt');

// Write data to the stream
writableStream.write('Hello, ');
writableStream.write('World!');
writableStream.write('\nWriting to a stream is easy!');

// End the stream
writableStream.end();

// Events for writable streams
writableStream.on('finish', () => {
  console.log('All data has been written to the file.');
});

writableStream.on('error', (err) => {
  console.error('Error writing to stream:', err);
});
```



#### How to connect streams safely

- The pipe() method connects a readable stream to a writable stream, automatically managing the flow of data and handling backpressure.
- While older code often uses .pipe() to connect streams, modern Node.js applications should use stream.pipeline() from the built-in Node.js Stream API.
- Unlike .pipe(), pipeline() automatically destroys streams and forwards errors if any step fails, preventing memory leaks



#### **Using pipe**
- It's the easiest way to consume streams.

```javascript
const fs = require('fs');

// Create readable and writable streams
const readableStream = fs.createReadStream('source.txt');
const writableStream = fs.createWriteStream('destination.txt');

// Pipe the readable stream to the writable stream
readableStream.pipe(writableStream);

// Handle completion and errors
readableStream.on('error', (err) => {
  console.error('Read error:', err);
});

writableStream.on('error', (err) => {
  console.error('Write error:', err);
});

writableStream.on('finish', () => {
  console.log('File copy completed!');
});
```


#### **Using pipeline**
```javascript
const { pipeline } = require('node:stream/promises');
const fs = require('node:fs');
const zlib = require('node:zlib');

async function compressFile() {
  try {
    await pipeline(
      fs.createReadStream('input.txt'),   // Readable
      zlib.createGzip(),                  // Transform
      fs.createWriteStream('input.txt.gz') // Writable
    );
    console.log('Pipeline succeeded.');
  } catch (err) {
    console.error('Pipeline failed:', err);
  }
}

```


### Chaining Pipes
You can chain multiple streams together using pipe().
This is especially useful when working with transform streams.

```javascript

const fs = require('fs');
const zlib = require('zlib');

// Create a pipeline to read a file, compress it, and write to a new file
fs.createReadStream('source.txt')
  .pipe(zlib.createGzip()) // Compress the data
  .pipe(fs.createWriteStream('destination.txt.gz'))
  .on('finish', () => {
    console.log('File compressed successfully!');
  });

```

#### Note: The pipe() method returns the destination stream, which enables chaining.




### Stream Events
All streams are instances of EventEmitter and emit several events:

#### Readable Stream Events

- data: Emitted when the stream has data available to read
- end: Emitted when there's no more data to be consumed
- error: Emitted if an error occurs while reading
- close: Emitted when the stream's underlying resource has been closed
- readable: Emitted when data is available to be read


### Writable Stream Events

- drain: Emitted when the stream is ready to accept more data after a write() method has returned false
- finish: Emitted when all data has been flushed to the underlying system
- error: Emitted if an error occurs while writing
- close: Emitted when the stream's underlying resource has been closed
- pipe: Emitted when the pipe() method is called on a readable stream
- unpipe: Emitted when the unpipe() method is called on a readable stream



### The stream.pipeline() Method

- The pipeline() function (available since Node.js v10.0.0) is a more robust way to pipe streams together, especially for error handling.

```javascript
const { pipeline } = require('stream');
const fs = require('fs');
const zlib = require('zlib');

// Create a pipeline that handles errors properly
pipeline(
  fs.createReadStream('source.txt'),
  zlib.createGzip(),
  fs.createWriteStream('destination.txt.gz'),
  (err) => {
    if (err) {
      console.error('Pipeline failed:', err);
    } else {
      console.log('Pipeline succeeded!');
    }
  }
);
```

#### Note: pipeline() will properly clean up all the streams if an error occurs in any of them, preventing potential memory leaks.


### Advanced Stream Patterns

#### 1. Error Handling with pipeline()
- The pipeline() method is the recommended way to handle errors in stream chains:

```javascript
const { pipeline } = require('stream');
const fs = require('fs');
const zlib = require('zlib');

pipeline(
  fs.createReadStream('input.txt'),
  zlib.createGzip(),
  fs.createWriteStream('output.txt.gz'),
  (err) => {
   if (err) {
    console.error('Pipeline failed:', err);
   } else {
    console.log('Pipeline succeeded');
   }
  }
);
```


#### 2. Object Mode Streams
- Streams can work with JavaScript objects instead of just strings and buffers:

```javascript
const { Readable } = require('stream');

// Create a readable stream in object mode
const objectStream = new Readable({
  objectMode: true,
  read() {}
});
// Push objects to the stream
objectStream.push({ id: 1, name: 'Alice' });
objectStream.push({ id: 2, name: 'Bob' });
objectStream.push(null); // Signal end of stream
// Consume the stream
objectStream.on('data', (obj) => {
  console.log('Received:', obj);
});
```



#### Key concepts to keep in mind

- Chunking & highWaterMark. Streams buffer data up to a set threshold (defaulting to 64 KB for standard streams) before pausing or processing.
- Backpressure. When a writable stream processes data slower than a readable stream produces it, Node.js automatically pauses the source until the destination drains its buffer.
- Async iteration. You can consume any readable stream cleanly using a for await...of loop instead of manually attaching 'data' and 'end' event listeners.

#### ***If you'd like to dive deeper***
- Use Case (file uploads, HTTP streaming, CSV parsing, etc.)
- Custom Transform streams or handling backpressure








# Extra

## 🧠 What is Object Mode in Streams?

By default, **Node.js streams** work with **Buffer** or **string** data — especially useful for files, network streams, etc.

But when you want to **stream JavaScript objects**, you need to enable **Object Mode**.

---

### ✅ Why Do We Need Object Mode?

* Regular streams treat all data as binary (Buffer) or strings.
* If you try to push a JavaScript object (`{name: 'Alice'}`), it will throw an error.
* With **objectMode: true**, streams can handle **non-buffer, non-string data** — like full objects, arrays, numbers, etc.

---

## 🧪 Example Without Object Mode

```js
const { Readable } = require('stream');

const myStream = new Readable();

myStream._read = () => {};

myStream.push({ name: 'Alice' }); // ❌ Throws an error: Invalid non-string/buffer chunk
```

This will **crash** because streams by default expect **Buffer** or **string** chunks.

---

## ✅ Enabling Object Mode

```js
const { Readable } = require('stream');

const myObjStream = new Readable({
  objectMode: true // 🔑 Enabling object mode
});

myObjStream._read = () => {};

myObjStream.push({ name: 'Alice' });
myObjStream.push({ name: 'Bob' });
myObjStream.push(null); // end the stream

myObjStream.on('data', (chunk) => {
  console.log('Received:', chunk);
});
```

🟢 Output:

```
Received: { name: 'Alice' }
Received: { name: 'Bob' }
```

---

## 📦 Object Mode in Other Stream Types

* **Readable Streams** – For reading objects (like rows from DB, lines, or JSON).
* **Writable Streams** – To write objects (e.g., send logs or write to a DB).
* **Transform Streams** – Transform objects from input to output (like modifying JSON records).

### Example: Object Mode Transform Stream

```js
const { Transform } = require('stream');

const toUpperCase = new Transform({
  objectMode: true,
  transform(chunk, encoding, callback) {
    chunk.name = chunk.name.toUpperCase();
    callback(null, chunk);
  }
});

toUpperCase.on('data', (data) => console.log(data));

toUpperCase.write({ name: 'alice' }); // ➜ { name: 'ALICE' }
toUpperCase.write({ name: 'bob' });   // ➜ { name: 'BOB' }
```

---

## 🛠 Use Cases for Object Mode

* Streaming data from a **database** (e.g., MongoDB rows)
* **JSON API** response processing
* Logging systems
* Processing **IoT sensor data**
* Pipelines for data processing (ETL)

---
