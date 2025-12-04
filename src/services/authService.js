const bcrypt = require("bcrypt");
const User = require("../models/User");
const { generateToken } = require("../utils/jwt");

async function registerUser(name, email, password) {
  const existing = await User.findOne({ email });
  if (existing) throw new Error("Email already exists");
  
  const passwordHash = await bcrypt.hash(password, 10);

  const user = new User({
    name,
    email,
    passwordHash,
  });

  await user.save();

  const token = generateToken({ id: user._id });

  return { user, token };
}

async function loginUser(email, password) {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid email");

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) throw new Error("Invalid password");

  const token = generateToken({ id: user._id });

  return { user, token };
}

module.exports = { registerUser, loginUser };
