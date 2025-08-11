const FBServices = require('./service/FBServices');
const InstaService = require('./service/InstaService');
const logger = require('../utils/logger');

module.exports = {
    publishPost: async (post) => {
        const results = [];

        for (const platform of post.platforms) {
            try {
                let result;

                switch (platform) {
                    case 'facebook':
                        result = await FBServices.Publish(post);
                        break;
                    case 'instagram':
                        result = await InstaService.Publish(post);
                        break;
                    default:
                        throw new Error(`Unsupported platform: ${platform}`);
                }

                results.push({
                    platform,
                    success: true,
                    result
                });
            } catch (err) {
                logger.error(`Publish to ${platform} failed: ${err.message}`);
                results.push({
                    platform,
                    success: false,
                    error: err.message
                });
            }
        }

        return results;
    }
};