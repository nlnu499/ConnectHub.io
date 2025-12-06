 const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");
const Post = require("../models/Post");


// =========================
// GET ALL USERS
// =========================
router.get("/users", auth, async (req, res) => {
  if (req.role !== "admin")
    return res.status(403).json({ error: "Not allowed" });

  const users = await User.find().select("-password");
  res.json(users);
});


// =========================
router.get("/user/:id/posts", auth, async (req, res) => {
  try {
    if (req.role !== "admin")
      return res.status(403).json({ error: "Not allowed" });

    const posts = await Post.find({ userId: req.params.id })
      .populate("userId", "fullName email");

    console.log("USER POSTS:", posts); // DEBUG

    res.json(posts);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load user posts" });
  }
});




// =========================
// DELETE USER + THEIR POSTS
// =========================
router.delete("/users/:id", auth, async (req, res) => {
  if (req.role !== "admin")
    return res.status(403).json({ error: "Not allowed" });

  await User.deleteOne({ _id: req.params.id });
  await Post.deleteMany({ userId: req.params.id });

  res.json({ message: "User + posts deleted" });
});


// =========================
// DELETE POST
// =========================
router.delete("/posts/:id", auth, async (req, res) => {
  if (req.role !== "admin")
    return res.status(403).json({ error: "Not allowed" });

  await Post.deleteOne({ _id: req.params.id });
  res.json({ message: "Post deleted" });
});


// =========================
// ADMIN STATS TABLE
// =========================
router.get("/stats", auth, async (req, res) => {
  if (req.role !== "admin")
    return res.status(403).json({ error: "Not allowed" });

  const users = await User.find().select("-password");
  const stats = [];

  for (let u of users) {
    const posts = await Post.find({ userId: u._id });

    stats.push({
      userId: u._id,
      fullName: u.fullName,
      email: u.email,
      followers: u.followers?.length || 0,
      following: u.following?.length || 0,
      totalPosts: posts.length,
      totalLikes: posts.reduce((sum, p) => sum + p.likes.length, 0),
      totalComments: posts.reduce((sum, p) => sum + p.comments.length, 0),
    });
  }

  res.json(stats);
});


// =========================
// ⭐ ADMIN DASHBOARD SUMMARY
// =========================
// ADMIN DASHBOARD SUMMARY
router.get("/dashboard", auth, async (req, res) => {
  try {
    if (req.role !== "admin") {
      return res.status(403).json({ error: "Not allowed" });
    }

    const totalUsers = await User.countDocuments();
    const totalPosts = await Post.countDocuments();

    const allPosts = await Post.find();
    const totalLikes = allPosts.reduce((sum, p) => sum + p.likes.length, 0);

    res.json({
      totalUsers,
      totalPosts,
      totalLikes
    });

  } catch (err) {
    res.status(500).json({ error: "Dashboard load failed" });
  }
});

  


module.exports = router;
