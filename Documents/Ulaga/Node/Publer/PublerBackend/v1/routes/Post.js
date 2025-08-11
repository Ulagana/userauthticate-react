const express = require('express');
const router = express.Router();
const { uploadPostMedia, CreatePost, GetPosts } = require('../controllers/Posts');
const authMiddleware = require('../middlewares/auth');

router.use(authMiddleware);
router.post("/posts", uploadPostMedia, CreatePost)
router.get("/posts", GetPosts)

module.exports = router;

