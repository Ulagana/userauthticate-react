const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/constants');

exports.LoginService = async ({ email, password }) => {
  if (!password) throw new Error('Password is required');

  const user = await User.findOne({ email }).select('+password');
  if (!user) throw new Error('User not found');

  if (!user.password) throw new Error('Password not set for user');

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new Error('Invalid credentials');

  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  };
};

exports.RegisterService = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new Error('Email already in use');

  const user = await User.create({ name, email, password });
  return {
    id: user._id,
    name: user.name,
    email: user.email
  };
}
