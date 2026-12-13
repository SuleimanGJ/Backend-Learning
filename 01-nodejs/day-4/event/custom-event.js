const { EventEmitter } = require("events");


class MyCustomEmitter extends EventEmitter {
  constructor() {
    super();
    this.startGreet = "Hello, ";
  }
  greet(input) {
    this.emit("starts", `${this.startGreet} ${input}`)
  }
}



const myCustomEmitter = new MyCustomEmitter();



myCustomEmitter.on("starts", function Start(input) {
  console.log("\nMyCustomEmitter 'starts' event is now listening!" + " You passed: " + input);
})
myCustomEmitter.emit("starts", "World!")


console.log(myCustomEmitter.eventNames());