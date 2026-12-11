const fs = require('fs');






// blocking


// Ex. 1

// fs.writeFileSync("large-file.txt", "Hello world!");


// console.log('1. Start');

// // Blocks here - waits for file to be read
// const data = fs.readFileSync('large-file.txt', 'utf8');
// console.log('2. File content:', data);

// console.log('3. End');



// -------------*******-------------------

// Ex. 2

// create file
// fs.writeFileSync("file1.txt", "strings")
// fs.writeFileSync("file2.txt", "strings about this things")


// console.log('Reading file 1...');
// const file1 = fs.readFileSync('file1.txt'); // Takes 2 seconds
// console.log('Reading file 2...');
// const file2 = fs.readFileSync('file2.txt'); // Takes 2 seconds
// console.log('Done!');





// -------------*******-------------------





// non-blocking


// Ex. 1

// console.log('1. Start');

// // Doesn't block - continues immediately
// fs.readFile('large-file.txt', 'utf8', function(err, data) {
//   if (err) throw err;
//   console.log('3. File content:', data);
// });

// console.log('2. End');







// Ex. 2

// console.log('Starting file reads...');

// fs.readFile('file1.txt', 'utf8', (err, data1) => {
//   console.log('File 1 done:', data1);
// });

// fs.readFile('file2.txt', 'utf8', (err, data2) => {
//   console.log('File 2 done:', data2);
// });

// console.log('Continued without waiting!');






// Ex. 3

// // ❌ BLOCKING - Bad for servers
// function getUserDataBlocking(userId) {
//   const data = fs.readFileSync(`user-${userId}.json`);
//   return JSON.parse(data);
// }

// // If 100 users request at once, they wait in line!
// // User 100 waits for users 1-99 to finish

// // ✅ NON-BLOCKING - Good for servers
// function getUserDataNonBlocking(userId, callback) {
//   fs.readFile(`user-${userId}.json`, 'utf8', (err, data) => {
//     if (err) return callback(err);
//     callback(null, JSON.parse(data));
//   });
// }


// // All 100 users get processed concurrently!
// getUserDataNonBlocking('123', (err, user) => {
//   if (err) console.error(err);
//   else console.log(user);
// });