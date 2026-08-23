import mongoose from 'mongoose';

/**
 * Connect to MongoDB database using Mongoose ODM
 */
export const connectDB = async () => {
  try {
    const connStr = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/taskdb_p6';
    console.log(`⏳ Connecting to MongoDB database at: ${connStr}...`);
    
    const conn = await mongoose.connect(connStr);
    
    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Failure: ${error.message}`);
    console.error(`💡 Tip: Ensure MongoDB daemon is running locally or specify MONGO_URI in .env`);
    process.exit(1);
  }
};
