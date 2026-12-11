const os = require("os");

console.log(os)



console.log(os.arch())
console.log(process.arch)


console.log(os.getPriority())


console.log(os.hostname())

console.log(os.type())

console.log(os.userInfo())


console.log(os.version())

console.log(os.uptime())
console.log(os.freemem())
console.log(os.machine())


console.log(os.platform())



console.log(os.cpus())



const o = os.cpus()
for (let i = 0; i < o.length; i++) {
    const element = o[i];
    console.log(element);
}


console.log(os.cpus().length)