import mongoose from "mongoose";
import "dotenv/config";

let MONGO_URI = process.env.MongoURI;

export default async function db() {
  try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected");
    } catch (e) {
        console.error("Error connecting to MongoDB:", e.message);
    }
}
