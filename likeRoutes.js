const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Like = require("../models/Like");

// TOGGLE LIKE / UNLIKE
router.post("/", auth, async (req, res) => {
  const { postId } = req.body;

  const exists = await Like.findOne({ postId, userId: req.userId });

  if (exists) {
    await Like.deleteOne({ _id: exists._id });
  } else {
    await Like.create({ postId, userId: req.userId });
  }

  const count = await Like.countDocuments({ postId });

  res.json({ likes: count });
});

// GET LIKE COUNT
router.get("/:postId", auth, async (req, res) => {
  const count = await Like.countDocuments({ postId: req.params.postId });
  res.json({ likes: count });
});

module.exports = router;
