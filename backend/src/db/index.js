import mongoose from "mongoose";
import { setTimeout as sleep } from "node:timers/promises";
import { DB_NAME } from "../constant.js";

// Mongoose reconnects automatically after a successful first connection.
// Retry initial discovery independently so a sleeping cluster can recover.
export default async function connectDB(connect = mongoose.connect.bind(mongoose), wait = sleep) {
    let delay = 5000;
    for (;;) {
        try {
            await connect(process.env.MONGODB_URL, {
                dbName: DB_NAME,
                serverSelectionTimeoutMS: 8000,
                bufferCommands: false
            });
            console.log("Database connected");
            return;
        } catch (error) {
            console.warn("Database unavailable", error.code || error.name, "retry in", delay, "ms");
            await wait(delay);
            delay = Math.min(delay * 2, 60000);
        }
    }
}
