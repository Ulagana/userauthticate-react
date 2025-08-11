const express = require('express');
const router = express.Router();
const { Login, Register } = require('../controllers/Auth');

router.post("/auth/login", Login)
router.post("/auth/register", Register)

module.exports = router;

