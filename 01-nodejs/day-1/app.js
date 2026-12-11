const math = require('./math'); // ./ means current directory

console.log(math.add(5, 3)); // 8
console.log(math.subtract(10, 4)); // 6


const user = require('./user');
console.log(user.name); // John
user.greet(); // Hello!