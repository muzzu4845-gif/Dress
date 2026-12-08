import mongoose from 'mongoose';
import dns from 'dns';

if (!process.env.VERCEL && !process.env.RENDER) {
  try {
    dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
  } catch (error) {
    // Fall back to default system DNS resolvers
  }
}

let connectionPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI environment variable is not set.');
    return false;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 5000
      })
      .then((conn) => {
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return true;
      })
      .catch((error) => {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        connectionPromise = null;
        return false;
      });
  }

  return connectionPromise;
};

export default connectDB;
