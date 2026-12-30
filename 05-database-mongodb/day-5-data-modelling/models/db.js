import mongoose from "mongoose";
import "dotenv/config";

const connectDB = (db_name) => {
  const conn = mongoose.createConnection(process.env.MONGO_URI, {
    dbName: db_name,
  }).asPromise()

  // createConnection doesn't return a Promise directly, so attach event listeners
  conn.on('connected', () => {
    console.info(`MongoDB connected to database: ${db_name}`);
  });

  conn.on('error', (error) => {
    console.error(`MongoDB connection failed for ${db_name}:`, error);
    process.exit(1);
  });

  return conn;
};

// Export separate connection instances
// export const primaryDB = connectDB('primary_db_name');
// export const secondaryDB = connectDB('secondary_db_name');
export const libraryDB = connectDB('library_db');
// export const EcommerceDB = connectDB('ecommerce_db');
// export const TaskDB = connectDB('task_db');
// export const TodoDB = connectDB('todo_db');
// export const BlogDB = connectDB('blog_db');

