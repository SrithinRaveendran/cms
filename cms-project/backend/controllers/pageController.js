// pageController.js
// crud logic for pages (used by both admin routes and public routes)

const Page = require('../models/Page');

// GET all pages - used in admin dashboard list
async function getAllPages(req, res) {
  try {
    const pages = await Page.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: pages });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: 'could not get pages' });
  }
}

// GET single page by slug - this is what public frontend calls
async function getPageBySlug(req, res) {
  try {
    const page = await Page.findOne({ slug: req.params.slug });
    if (!page) {
      return res.status(404).json({ success: false, message: 'page not found' });
    }
    res.status(200).json({ success: true, data: page });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: 'could not get page' });
  }
}

// GET single page by id - used when editing in admin panel
async function getPageById(req, res) {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) {
      return res.status(404).json({ success: false, message: 'page not found' });
    }
    res.status(200).json({ success: true, data: page });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: 'could not get page' });
  }
}

// CREATE new page
async function createPage(req, res) {
  try {
    const { title, slug, blocks } = req.body;

    if (!title || !slug) {
      return res.status(400).json({ success: false, message: 'title and slug are required' });
    }

    const newPage = new Page({
      title: title,
      slug: slug,
      blocks: blocks || []
    });

    const saved = await newPage.save();
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    console.log(err);
    // slug is unique in the schema so duplicate slug will throw an error here
    res.status(500).json({ success: false, message: 'could not create page, maybe slug already used' });
  }
}

// UPDATE existing page
async function updatePage(req, res) {
  try {
    const updated = await Page.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // this makes it return the updated doc instead of the old one
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: 'page not found' });
    }

    res.status(200).json({ success: true, data: updated });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: 'could not update page' });
  }
}

// DELETE page
async function deletePage(req, res) {
  try {
    const deleted = await Page.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'page not found' });
    }
    res.status(200).json({ success: true, message: 'page deleted' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: 'could not delete page' });
  }
}

module.exports = {
  getAllPages,
  getPageBySlug,
  getPageById,
  createPage,
  updatePage,
  deletePage
};
