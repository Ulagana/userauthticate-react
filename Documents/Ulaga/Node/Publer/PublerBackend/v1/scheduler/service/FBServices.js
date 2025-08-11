const axios = require("axios");

async function Publish(post) {
    const PAGE_ID = "785034834682737";
    const PAGE_ACCESS_TOKEN = "EAAPKW4fHt6ABPGW9dJmKr9kOKxz7eLfLuDPaLtcEwUl4nsPHihqg9QNZAqQHZAvLlzdmeNTEuDY4U4jCdCw5H18YES2Hj6kiPbNuE3gezUbXckzQj9yh80dnSQ4HVS1wrNuZCGUbtyv5mQRAl6SpzLK7To5XBMI48oSBNZCnrLLJTWzY0Gh8jKo970zNPSbMxszk";

    const url = `https://graph.facebook.com/${PAGE_ID}/feed`;
    const IMAGE_URL = post?.imageUrl;

    try {
        let attachedMedia = [];

        // Only upload photo if imageUrl exists
        if (IMAGE_URL) {
            const photoRes = await axios.post(
                `https://graph.facebook.com/${PAGE_ID}/photos`,
                null,
                {
                    params: {
                        url: IMAGE_URL,
                        published: false,
                        access_token: PAGE_ACCESS_TOKEN,
                    },
                }
            );

            const photoId = photoRes.data.id;
            attachedMedia = [{ media_fbid: photoId }];
        }

        const postPayload = {
            message: post.caption,
        };

        // Add attached_media only if it exists
        if (attachedMedia.length > 0) {
            postPayload.attached_media = attachedMedia;
        }

        const response = await axios.post(
            url,
            postPayload,
            {
                params: {
                    access_token: PAGE_ACCESS_TOKEN,
                },
            }
        );

        const payload = {
            postId: response.data.id,
            post: response.data,
            engagement: {
                likes: 0,
                comments: 0,
                shares: 0,
            },
        };

        console.log(payload);
        return payload;
    } catch (error) {
        console.error("Facebook Post Failed:", error.response?.data || error.message);
        throw new Error("Failed to post to Facebook");
    }
}

module.exports = { Publish };
