import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI environment variable is not set");
}

export async function connectDB(): Promise<typeof mongoose> {
  return mongoose.connect(MONGODB_URI);
}
