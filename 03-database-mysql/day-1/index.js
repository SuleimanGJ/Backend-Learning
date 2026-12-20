import mysql from "mysql2/promise";


// Create the connection to database
const connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
//   password: "",
//   database: '',
});
console.log("MySQL Connected!");




try {
  const [results, fields] = await connection.query(
    'SELECT * FROM student'
  );

  console.log(results); // results contains rows returned by server
  console.log(fields); // fields contains extra meta data about results, if available
} catch (err) {
  console.log(err);
}


// Using placeholders
try {
  const [results] = await connection.query(
    'SELECT * FROM `table` WHERE `name` = ? AND `age` > ?',
    ['Page', 45]
  );

  console.log(results);
} catch (err) {
  console.log(err);
}

// Close the connection
await connection.end();
