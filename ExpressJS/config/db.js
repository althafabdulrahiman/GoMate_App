const mongoose = require("mongoose");

// Single place that opens the MongoDB connection for the whole app.
// Uses MONGO_URI from ExpressJS/.env (e.g. MongoDB Atlas), falling back to a local database.
const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://localhost/GoMate";
  await mongoose.connect(uri);
  const { host, name } = mongoose.connection;
  console.log(`MongoDB connected: ${host}/${name}`);
};

module.exports = connectDB;
