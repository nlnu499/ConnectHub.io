const mongoose = require("mongoose");

const FollowSchema = new mongoose.Schema({
  followerId: String,  // who follows
  followingId: String  // who is being followed
});

module.exports = mongoose.model("Follow", FollowSchema);
