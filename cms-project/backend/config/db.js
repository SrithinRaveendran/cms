// db.js
// this file just connects to mongodb using mongoose
// put your own connection string in the .env file (MONGO_URI)

const mongoose = require('mongoose');

async function connectDB() {
  try {
    // MONGO_URI is empty in .env.example on purpose, user has to fill their own
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log('mongodb connected: ' + conn.connection.host);
  } catch (err) {
    console.log('mongodb connection failed');
    console.log(err);
    process.exit(1); // stop the server if db is not connected
  }
}

module.exports = connectDB;
