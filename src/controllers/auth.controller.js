const User = require("../models/user.model");

async function signup(req, res, next) {
  try {
    const { username, email, password } = req.body;
    const user = new User({ username, email });
    const registeredUser = await User.register(user, password);

    req.login(registeredUser, (err) => {
      if (err) return next(err);
      res.json({
        message: "User registered successfully",
        user: registeredUser,
      });
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        error: "Signup failed",
        details: "Username or email already exists",
      });
    }
    console.error("Signup error:", err);
    res.status(500).json({ error: "Signup failed", details: err.message });
  }
}

function login(req, res) {
  res.json({ message: "Logged in", user: req.user });
}

function logout(req, res, next) {
  req.logout((err) => {
    if (err) return next(err);
    res.json({ message: "Logged out" });
  });
}

function getCurrentUser(req, res) {
  if (req.isAuthenticated()) return res.json({ user: req.user });
  res.status(401).json({ error: "Not logged in" });
}

module.exports = { signup, login, logout, getCurrentUser };
