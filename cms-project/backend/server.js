// server.js
// this is the main file that starts everything

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const pageRoutes = require('./routes/pageRoutes');

const app = express();

// connect to mongodb first
connectDB();

// middlewares
app.use(cors()); // allows admin-frontend and public-frontend to call this api
app.use(express.json()); // so we can read req.body as json

// routes
app.use('/api/auth', authRoutes);
app.use('/api/pages', pageRoutes);

// simple test route to check if server is alive
app.get('/', (req, res) => {
  res.send('backend is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('server started on port ' + PORT);
});
