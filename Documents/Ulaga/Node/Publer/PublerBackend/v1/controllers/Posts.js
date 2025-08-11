const postService = require('../services/PostService');

exports.uploadPostMedia = require('../utils/mediaUpload');

exports.CreatePost = async (req, res, next) => {
    try {
        const postData = {
            ...req.body,
            userId: req.user.id,
            mediaUrl: req.file ? `/uploads/${req.file.filename}` : null
        };
        const post = await postService.createPost(postData);
        res.status(201).json(post);
    } catch (err) {
        next(err);
    }
};

exports.GetPosts = async (req, res, next) => {
    try {
        const userId = req.user.id;

        // Fetch all posts
        const posts = await postService.getPosts(userId);

        // Count total posts
        const totalPostsCount = await postService.countPosts(userId);

        // Group posts by platform
        const postsByPlatform = await postService.groupPostsByPlatform(userId);

        res.json({
            total_posts_count: totalPostsCount,
            list_posts_by_platform: postsByPlatform,
            posts
        });
    } catch (err) {
        next(err);
    }
};
