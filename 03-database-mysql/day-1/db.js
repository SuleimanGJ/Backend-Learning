import mysql from 'mysql2/promise'; // or const mysql = require('mysql2/promise');

async function connectDB() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      // password: '',
      // database: '',
    });

    console.log('MySQL Connected!');
    return connection;
  } catch (error) {
    console.error('Connection failed:', error.message);
  }
}

connectDB();