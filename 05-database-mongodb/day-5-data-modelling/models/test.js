import mongoose from 'mongoose';
import { primaryDB, secondaryDB } from './db.js';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  role: { type: String, default: 'user' },
}, { timestamps: true });

// Bind directly to primaryDB
export const User = primaryDB.model('User', userSchema);



const auditLogSchema = new mongoose.Schema({
  action: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
}, { timestamps: true });

// Bind directly to secondaryDB
export const AuditLog = secondaryDB.model('AuditLog', auditLogSchema);



/* 
Key Caveat: Cross-Database .populate()

Because User and AuditLog live on separate connection instances, calling AuditLog.find().populate('userId') 
without extra configuration will fail—Mongoose looks on secondaryDB for the User model by default.

To populate across databases, explicitly pass the target model instance inside .populate():

*/

const logs = await AuditLog.find().populate({
  path: 'userId',
  model: User, // Pass the imported User model from primaryDB
});