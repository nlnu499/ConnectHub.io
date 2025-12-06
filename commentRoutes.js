const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Comment = require("../models/Comment");

// ADD COMMENT
router.post("/", auth, async (req, res) => {
  const { postId, text } = req.body;

  const comment = await Comment.create({
    postId,
    userId: req.userId,
    text
  });

  res.json(comment);
});

// GET COMMENTS FOR A POST
router.get("/:postId", auth, async (req, res) => {
  const comments = await Comment.find({ postId: req.params.postId })
.sort({ createdAt: -1 });

  res.json(comments);
});

module.exports = router;
