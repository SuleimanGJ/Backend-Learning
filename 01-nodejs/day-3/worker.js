// Worker - Listens for incoming data from the main thread, runs the calculation, and sends the result back.

const { parentPort } = require('node:worker_threads');

parentPort.on('message', (limit) => {
  let total = 0;
  for (let i = 0; i < limit; i++) {
    total += i;
  }
  parentPort.postMessage(total);
});