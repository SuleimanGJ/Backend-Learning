console.log(`1. Start`);

process.nextTick(() => {
  console.log('2. nextTick callback');
});

setImmediate(() => {
    console.log('3. setImmediate callback');
});

setTimeout(() => {
    console.log('4. setTimeout callback');
}, 0);

Promise.resolve().then(() => {
  console.log(`5. Promises`);

})

console.log(`6. end`);
