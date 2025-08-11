const Post = require('../models/Post');
const mongoose = require('mongoose');

module.exports = {
    createPost: async (postData) => {
        const post = new Post(postData);
        return await post.save();
    },

    getPosts: async (userId) => {
        return await Post.find({ userId }).sort({ createdAt: -1 });
    },

    updatePost: async (postId, userId, updateData) => {
        return await Post.findOneAndUpdate(
            { _id: postId, userId },
            updateData,
            { new: true }
        );
    },

    deletePost: async (postId, userId) => {
        return await Post.findOneAndDelete({ _id: postId, userId });
    },

    countPosts: async (userId) => {
        return await Post.countDocuments({ userId });
    },

    groupPostsByPlatform: async (userId) => {
        const pipeline = [
            { $match: { userId: new mongoose.Types.ObjectId(userId) } },
            { $unwind: "$platforms" },
            {
                $group: {
                    _id: "$platforms",
                    posts: { $push: "$$ROOT" },
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    platform: "$_id",
                    posts: 1,
                    count: 1,
                    _id: 0
                }
            }
        ];

        return await Post.aggregate(pipeline);
    }

};