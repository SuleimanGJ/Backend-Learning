// commonjs
// const path = require("path");


// Destructure specific methods if needed
// const { join, resolve, basename } = require('path');



// es module
// import path from "node:path";

// // Or import specific methods
// import { join, resolve, basename } from 'path';












// commonjs vs esmodule - __dirname and __filename


// commonjs
/*
const path = require("path");

// Get the directory name of the current module
console.log("Directory name: " + __dirname);

// Get the file name of the current module
console.log("File name: " + __filename);

// Building paths relative to the current module
const configPath = path.join(__dirname, 'config', 'app-config.json');
console.log('Config file path:', configPath);

// Getting directory name using path.dirname()
console.log("Directory using path.dirname(): " + path.dirname(__filename));
 */




// esmodule
/*
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// Get the current module's URL
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


// Get the Directory name of the current module
console.log("Directory name: " + __dirname);

// Get the file name of the current module
console.log("File name: " + __filename);

// Building paths relative to the current module
const configPath = path.join(__dirname, 'config', 'app-config.json');
console.log('Config file path:', configPath);

// Getting directory name using path.dirname()
console.log("Directory using path.dirname(): " + path.dirname(__filename));

// const filePath = path.join(__dirname, 'data', 'users.json');
// console.log(filePath); // /home/project/data/users.json

*/


// Best Practices:

// Use path.join() or path.resolve() with __dirname to build file paths in CommonJS modules.
// For ES modules, use import.meta.url with fileURLToPath and dirname to get the equivalent functionality.
// When using __dirname with path.join(), you can safely use forward slashes as they'll be normalized to the correct platform separator.










// let's use commonjs for now



// path.basename() - Returns the last portion of a path, similar to the Unix basename command.

// const path = require("path");

// // Get filename from a path
// const filename = path.basename('/users/docs/file.txt');
// console.log(filename);

// // Get filename without extension
// const filenameWithoutExt = path.basename('/users/docs/file.txt', '.txt');
// console.log(filenameWithoutExt);





// path.extname() - Returns the extension of a path, from the last occurrence of the . character to the end of the string.


// const path = require('path');

// const extension = path.extname('file.txt'); 
// console.log(extension); // .txt

// console.log(path.extname('index.html')); // .html
// console.log(path.extname('index.coffee.md')); // ?
// console.log(path.extname('index.'));
// console.log(path.extname('index'));
// console.log(path.extname('.index'));





// path.join() - Joins all given path segments together using the platform-specific separator as a delimiter, then normalizes the resulting path.


// const path = require('path');

// // Join path segments
// const fullPath = path.join('/users', 'docs', 'file.txt');
// console.log(fullPath); // Output depends on OS

// // Handle relative paths and navigation
// console.log(path.join('/users', '../system', './logs', 'file.txt'));

// // Handle multiple slashes
// console.log(path.join('users', '//docs', 'file.txt')); // Normalizes slashes

// try
// console.log(path.join(__dirname, "app.json"));

// Note: path.join() is preferred over string concatenation with + as it handles different path separators across operating systems.





// path.resolve() - Resolves a sequence of paths or path segments into an absolute path, processing from right to left until an absolute path is constructed.


// const path = require('path');

// // 1. Resolve relative to current working directory
// console.log(path.resolve('file.txt'));

// // 2. Resolve with multiple segments
// console.log(path.resolve('/users', 'docs', 'file.txt'));

// // 3. Right-to-left processing
// console.log(path.resolve('/first', '/second', 'third')); // '/second/third'

// // 4. Using __dirname for module-relative paths
// console.log(path.resolve(__dirname, 'config', 'app.json'));


// Tip: path.resolve() is commonly used with __dirname to create absolute paths relative to the current module's location.







// path.normalize() - Normalizes the given path, resolving .. and . segments and removing redundant separators.


// const path = require('path');

// // Resolve relative navigation
// console.log(path.normalize('/users/./docs/../data/file.txt')); // '/users/data/file.txt'

// // Handle multiple consecutive slashes
// console.log(path.normalize('/users//docs////file.txt')); // '/users/docs/file.txt'

// // Windows-style paths (automatically handled)
// console.log(path.normalize('C:\\users\\docs\\..\\file.txt')); // 'C:\\users\\file.txt'

// in linux/mac 'C:\users\docs\..\file.txt'
// in win 'C:\\users\\file.txt'


// // Edge cases
// console.log(path.normalize('')); // '.'
// console.log(path.normalize('.')); // '.'
// console.log(path.normalize('..')); // '..'
// console.log(path.normalize('/..')); // '/'



// Security Note: While path.normalize() resolves .. sequences, it doesn't protect against directory traversal attacks. Always validate and sanitize user input when working with file paths.

