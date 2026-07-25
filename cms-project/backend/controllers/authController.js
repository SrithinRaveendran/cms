// authController.js
// handles admin register and login logic

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// this is just for creating the first admin account, run it once then remove/protect it
async function registerAdmin(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'username and password required' });
    }

    // check if admin already exists
    const existing = await Admin.findOne({ username: username });
    if (existing) {
      return res.status(400).json({ success: false, message: 'admin already exists' });
    }

    // hash the password before saving, never save plain text password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newAdmin = new Admin({
      username: username,
      password: hashedPassword
    });

    await newAdmin.save();

    res.status(201).json({ success: true, message: 'admin created' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: 'something went wrong' });
  }
}

async function loginAdmin(req, res) {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({ username: username });
    if (!admin) {
      return res.status(400).json({ success: false, message: 'wrong username or password' });
    }

    // compare typed password with the hashed one in db
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'wrong username or password' });
    }

    // make a token that expires in 7 days
    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      process.env.JWT_SECRET || 'mysecretkey123',
      { expiresIn: '7d' }
    );

    res.status(200).json({ success: true, token: token });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: 'something went wrong' });
  }
}

module.exports = { registerAdmin, loginAdmin };
