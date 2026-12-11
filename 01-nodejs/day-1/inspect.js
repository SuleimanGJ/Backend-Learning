// console.log(__filename); // Full path to current file
// console.log(__dirname);  // Directory of current file
// console.log(module);     // Object with info about current module
// console.log(exports);    // Shortcut to module.exports
// console.log(require);    // Function to import other modules


const Module = require('module');

// 1 example
// 1. View the raw two-element array [opening, closing]
console.log(Module.wrapper);

// 2. See how Node.js wraps a sample string of code
const sampleCode = 'console.log("Hello, Node!");';
const wrappedCode = Module.wrap(sampleCode);

console.log(wrappedCode);



// 2nd example

(function (moduleWrapCopy) {
  Module.wrap = function (script) {
    script = "console.log('modifiedMWF');" + script;

    return moduleWrapCopy(script);
  };
})(Module.wrap);

require("./module.js");