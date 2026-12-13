// to check UV_THREADPOOL_SIZE
//  ps -Lef | grep "\<node>\" | wc -i

// UV_THREADPOOL_SIZE = 128; // max
// to set thread pool

// in pws
// $env:UV_THREADPOOL_SIZE = 4 && node my-file-to-run.js

// in cmd
// SET UV_THREADPOOL_SIZE = 2 && node my-file-to-run.js

// set
// process.env.UV_THREADPOOL_SIZE = os.cpus().length; // mine is 2
// process.env.UV_THREADPOOL_SIZE = 2; 

const crypto = require("node:crypto");
const os = require("node:os");

// this is logical cpu size

// process.env.UV_THREADPOOL_SIZE = os.cpus().length;
console.log(`Thread Pool Size: ${process.env.UV_THREADPOOL_SIZE}`);
console.log(`CPU Size: ${os.cpus().length}`);
console.log(process.env.UV_THREADPOOL_SIZE = os.cpus().length);





const start = Date.now();

// crypto.pbkdf2(password, salt, iterations, keylen, digest, callback)

crypto.pbkdf2('secret', 'salt', 100000, 64, 'sha512', (err, derivedKey) => {
  if (err) throw err;
  // console.log(derivedKey.toString('hex'));  // '3745e48...08d59ae'
  console.log(`1. ${Date.now() - start} ms - Done`);

});


crypto.pbkdf2('secret', 'salt', 100000, 1024, 'sha512', (err, derivedKey) => {
  if (err) throw err;
  // console.log(derivedKey.toString('hex'));  // '3745e48...08d59ae'
  console.log(`2. ${Date.now() - start} ms - Done`);

});
