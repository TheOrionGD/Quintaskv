import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.VITE_MONGODB_URI || process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/weatherscope";
const dbName = process.env.VITE_MONGODB_DATABSE_NAME || process.env.MONGODB_DATABSE_NAME || "WeatherScope";

async function dump() {
  try {
    console.log(`Connecting to database [${dbName}] at the Atlas Cluster...`);
    await mongoose.connect(MONGODB_URI, { dbName });
    console.log("Connected successfully!");

    const db = mongoose.connection.db;

    // Get all collections in database
    const collections = await db.listCollections().toArray();
    console.log(`\nFound collections: ${collections.map(c => c.name).join(", ")}\n`);

    for (const collInfo of collections) {
      const collName = collInfo.name;
      console.log(`=== Collection: ${collName} ===`);
      const documents = await db.collection(collName).find({}).toArray();
      if (documents.length === 0) {
        console.log("(Empty)\n");
      } else {
        // Redact passwords from output for user privacy/security
        const sanitizedDocs = documents.map(doc => {
          const copy = { ...doc };
          if (copy.password) copy.password = "[REDACTED]";
          return copy;
        });
        console.log(JSON.stringify(sanitizedDocs, null, 2));
        console.log(`Total records: ${documents.length}\n`);
      }
    }

  } catch (err) {
    console.error("Error connecting or querying database:", err);
  } finally {
    await mongoose.disconnect();
    console.log("Database connection closed.");
  }
}

dump();
