// models/Task.js
import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
}, { timestamps: true });

console.info(TaskSchema);

export default mongoose.models.Task || mongoose.model('Task', TaskSchema);
