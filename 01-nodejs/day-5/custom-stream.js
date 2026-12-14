import { createReadStream, createWriteStream } from 'fs';

// Create a readable stream from a file
const readStream = createReadStream('./data.txt', {
  encoding: 'utf8',  // Return strings instead of buffers
  highWaterMark: 1024 // Read 1KB chunks (default is 64KB)
});

// Event: 'data' - emitted when a chunk is available
readStream.on('data', (chunk) => {
  console.log('Received chunk:', chunk.length, 'bytes');
});


// Event: 'end' - emitted when no more data
readStream.on('end', () => {
  console.log('Finished reading file');
});

// Event: 'error' - emitted on error
readStream.on('error', (err) => {
  console.error('Error reading file:', err.message);
});












// // Create a writable stream to a file
// const writeStream = createWriteStream('./output.txt');

// // Write data in chunks
// writeStream.write('Hello, ');
// writeStream.write('World!\n');
// writeStream.write('This is written in chunks.');

// // Signal that we're done writing
// writeStream.end();

// // Event: 'finish' - emitted when all data has been flushed
// writeStream.on('finish', () => {
//   console.log('Finished writing to file');
// });

// // Event: 'error' - emitted on error
// writeStream.on('error', (err) => {
//   console.error('Error writing file:', err.message);
// });