const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Post = require("../models/Post");


// ----------------------------------------
// CREATE POST
// ----------------------------------------
router.post("/", auth, async (req, res) => {
  try {
    const post = await Post.create({
      title: req.body.title,
      content: req.body.content,
      userId: req.userId,
    });

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ----------------------------------------
// GET ALL POSTS (Feed)
// ----------------------------------------
router.get("/", auth, async (req, res) => {
  const posts = await Post.find().populate("userId", "fullName email");
  res.json(posts);
});


// ----------------------------------------
// LIKE / UNLIKE POST
// ----------------------------------------
router.put("/like/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);

  const index = post.likes.indexOf(req.userId);

  if (index === -1) post.likes.push(req.userId);
  else post.likes.splice(index, 1);

  await post.save();
  res.json({ message: "Updated likes" });
});


// ----------------------------------------
// ADD COMMENT
// ----------------------------------------
router.post("/comment/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);

  post.comments.push({ text: req.body.text, userId: req.userId });
  await post.save();

  res.json({ message: "Comment added" });
});


// ====================================================
// ⭐ ADMIN ROUTES FIRST (MUST COME BEFORE USER ROUTES)
// ====================================================

// ADMIN — GET ALL POSTS
router.get("/admin/all", auth, async (req, res) => {
  try {
    if (req.role !== "admin") {
      return res.status(403).json({ error: "Access denied" });
    }

    const posts = await Post.find().populate("userId", "fullName email");
    res.json(posts);

  } catch (error) {
    res.status(500).json({ error: "Admin fetch failed" });
  }
});

// ⭐ ADMIN DELETE ANY POST
router.delete("/admin/delete/:id", auth, async (req, res) => {
  try {
    if (req.role !== "admin") {
      return res.status(403).json({ error: "Only admin can delete posts" });
    }

    await Post.deleteOne({ _id: req.params.id });
    res.json({ message: "Admin deleted the post" });

  } catch (error) {
    res.status(500).json({ error: "Admin delete failed" });
  }
});


// ====================================================
// USER ROUTES — MUST COME LAST
// ====================================================

// UPDATE POST (owner only)
router.put("/:id", auth, async (req, res) => {
  const post = await Post.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { title: req.body.title, content: req.body.content },
    { new: true }
  );
  res.json(post);
});

// DELETE POST (owner only)
router.delete("/:id", auth, async (req, res) => {
  await Post.deleteOne({ _id: req.params.id, userId: req.userId });
  res.json({ message: "Deleted" });
});



module.exports = router;
