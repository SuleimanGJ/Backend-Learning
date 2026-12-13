// const eventEmitter = new EventEmitter();
// this object exposes, among many other, on and emit methods
// on - is used to trigger an event.
// emit - is used to add a callback function that is going to be executed when the event triggered.

const { EventEmitter } = require("events");

const eventEmitter = new EventEmitter();


// example 1
eventEmitter.on("test", function Test() {
  console.log("test event is now listening!");

})
// console.log(eventEmitter.listeners('test'));
eventEmitter.emit("test")

// example 2
eventEmitter.on("start", function Start(input) {
  console.log("start event is now listening!" + " You passed: " + input);
})
eventEmitter.emit("start", "test")


console.log(eventEmitter.eventNames());









// Best Practices


// 1. Always Handle Errors
// Good practice: Always listen for 'error' events
eventEmitter.on('error', (err) => {
  console.error('Error in event emitter:', err);
});




// 2. Use Named Functions for Better Stack Traces
// Instead of anonymous functions
function handleData(data) {
  console.log('Received data:', data);
}

eventEmitter.on('data', handleData);



// 3. Clean Up Listeners
// Add a listener
const listener = () => console.log('Event occurred');
eventEmitter.on('event', listener);

// Later, remove the listener when no longer needed
eventEmitter.off('event', listener);