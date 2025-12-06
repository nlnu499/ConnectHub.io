const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");
const Post = require("../models/Post");



// GET LOGGED-IN USER

router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to load profile" });
  }
});
  // GET LOGGED-IN USER PROFILE
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to load profile" });
  }
});
// UPDATE PROFILE
router.put("/me", auth, async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.userId,
      {
        fullName: req.body.fullName,
        email: req.body.email,
        bio: req.body.bio,
      },
      { new: true }
    ).select("-password");

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update profile" });
  }
});




// GET LIST OF PEOPLE I FOLLOW

router.get("/following", auth, async (req, res) => {
  try {
    const me = await User.findById(req.userId);
    res.json(me.following || []);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch following list" });
  }
});


// ===============================
// FOLLOW USER
// ===============================
router.post("/follow/:id", auth, async (req, res) => {
  try {
    const me = await User.findById(req.userId);
    const target = req.params.id;

    if (!me.following.includes(target)) {
      me.following.push(target);
      await me.save();
    }

    res.json({ message: "Followed" });
  } catch (err) {
    res.status(500).json({ error: "Failed to follow user" });
  }
});


// ===============================
// UNFOLLOW USER
// ===============================
router.post("/unfollow/:id", auth, async (req, res) => {
  try {
    const me = await User.findById(req.userId);
    const target = req.params.id;

    me.following = me.following.filter(id => id.toString() !== target);
    await me.save();

    res.json({ message: "Unfollowed" });
  } catch (err) {
    res.status(500).json({ error: "Failed to unfollow user" });
  }
});


// ===============================
// GET PUBLIC USER PROFILE
// ===============================



module.exports = router;
