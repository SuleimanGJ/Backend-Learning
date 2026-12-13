// Spawns the worker, sends a payload, and listens for the response without freezing the rest of the application.

const { Worker } = require('node:worker_threads');

const worker = new Worker("./worker.js", {
  workerData: { jobId: 123 },
});

function runHeavyTask(limit) {
  return new Promise((resolve, reject) => {
    const worker = new Worker('./worker.js');
    
    worker.postMessage(limit);
    worker.on('message', resolve);
    worker.on('error', reject);
    worker.on('exit', (code) => {
      if (code !== 0) reject(new Error(`Worker stopped with exit code ${code}`));
    });
  });
}

runHeavyTask(1_000_000_000).then((result) => {
  console.log('Calculation result:', result);
});