import mongoose from "mongoose";

/**
 * Connect to MongoDB.
 *
 * The connection string is read from the MONGO_URI environment variable only.
 * It is never sent to the browser, logged with credentials, or embedded in
 * frontend code.
 */
export async function connectDB(uri = process.env.MONGO_URI) {
  if (!uri) {
    throw new Error(
      "MONGO_URI is not set. Copy backend/.env.example to backend/.env and set MONGO_URI.",
    );
  }

  mongoose.set("strictQuery", true);

  const conn = await mongoose.connect(uri, {
    // Fail fast instead of hanging for 30s when MongoDB is not running.
    serverSelectionTimeoutMS: 5000,
    maxPoolSize: 10,
  });

  console.log(`[db] connected to ${conn.connection.host}/${conn.connection.name}`);

  mongoose.connection.on("error", (error) => {
    console.error("[db] connection error:", error.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("[db] disconnected");
  });

  return conn;
}

export async function disconnectDB() {
  await mongoose.connection.close();
}
