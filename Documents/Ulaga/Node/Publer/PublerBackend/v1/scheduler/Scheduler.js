const cron = require('node-cron');
const Post = require('../models/Post');
const Publisher = require('./Publisher');
const logger = require('../utils/logger');

module.exports = () => {
    cron.schedule('* * * * *', async () => {
        try {
            const now = new Date();
            console.log("scheduled")
            const posts = await Post.find({
                scheduleTime: { $lte: now },
                status: 'draft'
            });

            for (const post of posts) {
                try {
                    console.log("Post", post);
                    const results = await Publisher.publishPost(post);
                    post.status = 'published';
                    post.results = results;
                    await post.save();
                } catch (err) {
                    post.status = 'failed';
                    await post.save();
                    logger.error(`Failed to publish post ${post._id}: ${err.message}`);
                }
            }
        } catch (err) {
            logger.error(`Scheduler error: ${err.message}`);
        }
    });
};