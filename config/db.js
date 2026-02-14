import mongoose from "mongoose";
import { configDotenv } from "dotenv";

configDotenv();

const uri = process.env.MONGO_URL || null;

async function connectDB() {
  try {
    await mongoose.connect(uri);
    console.log("Database connected successfully!!!");
  } catch (error) {
    console.log("Error connecting to DB:", error);
  }
}

export default connectDB;
