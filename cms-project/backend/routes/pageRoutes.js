// pageRoutes.js
const express = require('express');
const router = express.Router();
const protectRoute = require('../middleware/authMiddleware');
const {
  getAllPages,
  getPageBySlug,
  getPageById,
  createPage,
  updatePage,
  deletePage
} = require('../controllers/pageController');

// ---- public routes (no login needed, used by public-frontend) ----
// GET /api/pages/public/:slug
router.get('/public/:slug', getPageBySlug);

// ---- admin routes (need login token, used by admin-frontend) ----
// GET /api/pages
router.get('/', protectRoute, getAllPages);

// GET /api/pages/:id
router.get('/:id', protectRoute, getPageById);

// POST /api/pages
router.post('/', protectRoute, createPage);

// PUT /api/pages/:id
router.put('/:id', protectRoute, updatePage);

// DELETE /api/pages/:id
router.delete('/:id', protectRoute, deletePage);

module.exports = router;
