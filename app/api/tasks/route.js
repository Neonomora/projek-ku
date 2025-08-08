// app/api/tasks/route.js
import connectDB from '@/lib/mongodb.mjs';
import Task from '@/models/Task.js';

export async function GET() {
  await connectDB();
  const tasks = await Task.find().sort({ createdAt: -1 });
  return Response.json(tasks);
}

export async function POST(req) {
  await connectDB();
  const { title, description } = await req.json();
  const task = await Task.create({ title, description });
  return Response.json(task, { status: 201 });
}
