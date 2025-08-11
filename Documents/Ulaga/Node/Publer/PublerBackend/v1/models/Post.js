/* Mongoose schema for post */
const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  caption: {
    type: String,
    required: true
  },
  imageUrl: String,
  mediaUrl: String,
  videoUrl: String,
  platforms: {
    type: [String],
    enum: ['facebook', 'twitter', 'linkedin', 'youtube', 'instagram']
  },
  scheduleTime: Date,
  status: {
    type: String,
    enum: ['draft', 'scheduled', 'published', 'failed'],
    default: 'draft'
  },
  publishedAt: Date,
  results: [{
    platform: String,
    success: Boolean,
    postId: String,
    error: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);