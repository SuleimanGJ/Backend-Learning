const fs = require("fs");

// write
//
// fs.writeFile("./text.txt", "Hello world this is sync writting", (err) => {
//   if (err) {
//     throw err;
//   };

//   console.log("Done");

// });


// fs.writeFile("./test.txt", "This is extra", (err) => {});


// read
// fs.readFile("./text.txt", "utf-8", (err, file) => {
//   if (err) throw err;
//   console.log("Done reading");
//   console.log(file);
// });





// update or append


// fs.appendFile(path, data, options, callback);
// fs.appendFileSync(path, data, options, callback);

// fs.appendFile('message.txt', 'data to append', (err) => {
//   if (err) throw err;
//   console.log('The "data to append" was appended to file!');
// })


// function closeFd(fd) {
//   fs.close(fd, (err) => {
//     if (err) throw err;
//   });
// }

// fs.open('message.txt', 'a', (err, fd) => {
//   if (err) throw err;

//   try {
//     fs.appendFile(fd, 'data to append', 'utf8', (err) => {
//       closeFd(fd);
//       if (err) throw err;
//     });
//   } catch (err) {
//     closeFd(fd);
//     throw err;
//   }

// });




// using trycatch
// try {
//   fs.appendFileSync('message.txt', 'data to append');
//   console.log('The "data to append" was appended to file!');
// } catch (err) {
//   // Handle the error
//   console.log(err);

// }


// fs.appendFileSync('message.txt', 'data intended to append');


// fs.appendFile("./message.txt", "/n extra data to append", (err) => {
//   if (err) throw err;
//   console.log('The "data to append" was appended to file!');
// });


// fs.appendFile("log.txt", new Date().toDateString());


// fs.appendFileSync("log1.txt", new Date().toISOString(), (err) => {
//   if (err) throw err;
//   console.log("log1.txt was created");

// });


// appendFileSync - it doesn't shows/returns something in the callback
// appendFile - it shows/returns something in the callback








// delete




// cpSync vs cp

// fs.cpSync(source, destination)
// fs.cp(source, destination, callback)



// fs.cpSync("log.txt", "test.txt")


// fs.cp("log.txt", "test.txt", (err) => {
//   if (err) throw err;
//   console.log("log.txt copied to test.txt ");

// })



// unlinkSync vs unlink

// fs.unlinkSync(path)
// fs.unlink(path, callback)


// fs.unlink("./log1.txt");


// fs.unlink("./log1.txt", (err) => {
//   if (err) throw err;
//   console.log("log1.txt was deleted");

// });

// fs.unlink('file.txt', (err) => {
//   if (err) throw err;
//   console.log('path/file.txt was deleted');
// });






// mkdirSync

// fs.mkdir(path, options, callback)
// fs.mkdirSync(path, options)


// fs.mkdirSync("./mk-dir-sync");
// fs.mkdirSync("./mk-dir-sync-1", (err) => {
//   if (err) throw err;
// });
// fs.mkdirSync("./mk-dir-sync/test/fs", { recursive: true });


// fs.mkdir('./path/ts', { recursive: true }, (err) => {
//   if (err) throw err;
//   console.log("path/ts was created");
// })




// statSync

// fs.stat(path, callback)
// fs.statSync(path)

// fs.statSync("file.txt")
// fs.stat("file.txt", (err, stats) => {
//   if (err) throw err;
//   console.log(stats.isFile())
//   console.log(stats)
// })



// const pathsToCheck = ['./txtDir', './txtDir/file.txt'];

// for (let i = 0; i < pathsToCheck.length; i++) {
//   fs.stat(pathsToCheck[i], (err, stats) => {
//     console.log(stats.isDirectory());
//     console.log(stats);
//   });
// }