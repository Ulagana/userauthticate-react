const axios = require('axios');
const logger = require('../../utils/logger');

const createContainer = async (accessToken, igUserId, { caption, imageUrl, videoUrl }) => {
    try {
        const endpoint = `https://graph.facebook.com/v19.0/${igUserId}/media`;
        const params = {
            access_token: accessToken,
            caption: caption
        };

        if (videoUrl) {
            params.media_type = 'REELS';
            params.video_url = videoUrl;
            params.share_to_feed = true
        } else if (imageUrl) {
            params.image_url = imageUrl || "https://qcodesinfotech.com/_next/static/media/qcodes-thumbnail.998b6d45.webp";
        }



        // if (mediaType === 'image') {
        //     params.image_url = mediaUrl;
        // } else {
        //     params.media_type = 'REELS';
        //     params.video_url = mediaUrl;
        // }
        await axios.post(endpoint, params)

        const { data } = await axios.post(endpoint, params);
        console.log("res 1", data);
        return data;
    }
    catch (error) {
        console.error("Instagram Failed:", error);
        console.error("Instagram Post Failed:", error.response?.data || error.message);
        throw new Error("Failed to post to Instagram");
    }
};

const publishContainer = async (accessToken, igUserId, containerId) => {
    try {

        const { data } = await axios.post(
            `https://graph.facebook.com/v19.0/${igUserId}/media_publish`,
            {
                creation_id: containerId,
                access_token: accessToken
            }
        );
        console.log("res 2", data);
        return data;
    } catch (error) {
        console.error("Instagram publishContainer Post Failed:", error.response?.data || error.message);
        throw new Error("Failed to post to Instagram");
    }
};

module.exports = {
    Publish: async (post) => {
        try {
            const token = {
                igUserId: '17841476086115171',
                accessToken: 'EAAPKW4fHt6ABPGgvk4SaS3TP0pesGivuGwelh5DylVzL2J8BfOnGNGVStiIDSapCm44fHkNWgTNt7WPD7JoUyOdZAacGD8s2r3eH5ZCIb9y752tXl6bh3zXKlEJhA8sIB75zrGByGu6sRm8JIw5UqYQ3gUps1LPJ5BC9ZBo5dmLKy4Rv33sWiqXygrs'
            };

            if (!token.accessToken) throw new Error('Instagram access token not found');
            if (!token.igUserId) throw new Error('Instagram user ID not found');

            // ✅ Call directly, not using `this`
            console.log("createContainer", createContainer)

            const container = await createContainer(token.accessToken, token.igUserId, post);
            console.log("container", container)
            const result = await publishContainer(token.accessToken, token.igUserId, container.id);

            return result;
        } catch (err) {
            logger.error(`Instagram publish error: ${err.message}`);
            throw err;
        }
    }
};
