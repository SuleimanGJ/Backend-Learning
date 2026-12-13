const { EventEmitter } = require("events");
const fs = require("fs");

// Listen event

const myEE = new EventEmitter();

const eventCounts = {
    login:0,
    logout:0,
    profile:0
}

const logFile = "log.json"

if(fs.existsSync(logFile)){
    const data = fs.readFileSync(logFile, "utf8")
    Object.assign(eventCounts , JSON.parse(data))
}

function saveCounts(){
  fs.writeFileSync(logFile, JSON.stringify(eventCounts,  null, 2) )
}

myEE.on("login", (name) => {
  eventCounts.login++;
  console.log(`Welcome back, ${name}`);
  saveCounts()
})
myEE.on("logout", (name) => {
  eventCounts.logout++;
  console.log(`You are logged out, ${name}`);
  saveCounts()
})
myEE.on("profile", (name) => {
  eventCounts.profile++;
  console.log(`Welcome to your profile, ${name}`);
  saveCounts()
})




myEE.on('event', function firstListener() {
  console.log('Helloooo! first listener');
});

// Second listener
myEE.on('event', function secondListener(arg1, arg2) {
  console.log(`event with parameters ${arg1}, ${arg2} in second listener`);
});

// Third listener
myEE.on('event', function thirdListener(...args) {
  const parameters = args.join(', ');
  console.log(`event with parameters ${parameters} in third listener`);
});






// Trigger event


myEE.emit('login', "youtube");
myEE.emit('login', "facebook");


myEE.emit('logout', "snapchat");
myEE.emit('logout', "telegram");

myEE.emit('profile', 'You')



console.log(myEE.listeners('event'));
myEE.emit('event', 1, 2, 3, 4, 5);




// log the count
myEE.on("summary", (eCounts) => {
  console.log(`\n Summary`)
  console.log(`Login: ${eCounts.login}`)
  console.log(`Logout: ${eCounts.logout}`)
  console.log(`Profile: ${eCounts.profile}`)
})

myEE.emit("summary", eventCounts)


// Event names
console.log(myEE.eventNames());