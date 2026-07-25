// Page.js
// this file has the database schema for pages
// a page has many blocks, each block can be header, paragraph, list, table or equation

const mongoose = require('mongoose');

// block schema - i used Mixed type for data because every block type
// has different fields so i cant make one fixed schema for all of them
const BlockSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['header', 'paragraph', 'list', 'table', 'equation'],
    required: true
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  order: {
    type: Number,
    default: 0
  }
});

// main page schema
const PageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  blocks: [BlockSchema]
}, {
  timestamps: true // this auto adds createdAt and updatedAt, learned this from youtube
});

module.exports = mongoose.model('Page', PageSchema);
