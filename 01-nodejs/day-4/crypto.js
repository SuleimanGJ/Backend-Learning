const crypto = require("crypto")

// 1. randomBytes
const randomvalues = crypto.randomBytes(100);

// console.log(randomvalues.toString("hex"))


// 2. createHash

const hashvalue = crypto.createHash("sha256").update("Suraj").digest("hex")

const inputValue = "Hello World!"
const matchValue = crypto.createHash("sha256").update(inputValue).digest("hex")


const wrongInputValue = "Hello!"
const wrongValue = crypto.createHash("sha256").update(wrongInputValue).digest("hex")


if(hashvalue === wrongValue){
    console.log("you can login")
}
else{
    console.log("Something went wrong")
}

