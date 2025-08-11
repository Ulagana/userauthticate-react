module.exports = {
    JWT_SECRET: process.env.JWT_SECRET || 'your_jwt_secret',
    PORT:5000,
    DB_URI: process.env.DB_URI || 'mongodb://localhost:27017/social-scheduler',
    FACEBOOK: {
      APP_ID: process.env.FB_APP_ID,
      APP_SECRET: process.env.FB_APP_SECRET,
      REDIRECT_URI: process.env.FB_REDIRECT_URI || 'http://localhost:3000/auth/facebook/callback'
    },
    INSTAGRAM: {
      APP_ID: process.env.IG_APP_ID,
      APP_SECRET: process.env.IG_APP_SECRET,
      REDIRECT_URI: process.env.IG_REDIRECT_URI || 'http://localhost:3000/auth/instagram/callback'
    }
  };