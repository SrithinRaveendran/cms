// Admin.js
// simple schema for the admin login user

const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String, // this will store the hashed password, not plain text
    required: true
  }
});

module.exports = mongoose.model('Admin', AdminSchema);
