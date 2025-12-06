import React, { useEffect, useState } from "react";
import "./css/feed.css";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const [commentText, setCommentText] = useState({});
  const [following, setFollowing] = useState([]);

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  // --------------------------
  // CHECK IF THIS IS MY POST
  // --------------------------
  const isOwner = (post) => {
    const owner =
      typeof post.userId === "object" ? post.userId._id : post.userId;
    return owner === userId;
  };

  // --------------------------
  // LOAD ALL POSTS
  // --------------------------
  const loadPosts = async () => {
    const res = await fetch("http://localhost:8081/api/posts", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    setPosts(data);
  };

  // --------------------------
  // LOAD FOLLOWING LIST
  // --------------------------
  const loadFollowing = async () => {
    const res = await fetch("http://localhost:8081/api/users/following", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    setFollowing(data);
  };

  useEffect(() => {
    loadPosts();
    loadFollowing();
  }, []);

  // --------------------------
  // CREATE POST
  // --------------------------
  const createPost = async () => {
    if (!title || !content) return alert("Enter all fields");

    await fetch("http://localhost:8081/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, content }),
    });

    setTitle("");
    setContent("");
    loadPosts();
  };

  // --------------------------
  // LIKE POST
  // --------------------------
  const toggleLike = async (id) => {
    await fetch(`http://localhost:8081/api/posts/like/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });

    loadPosts();
  };

  // --------------------------
  // COMMENT
  // --------------------------
  const addComment = async (postId) => {
    if (!commentText[postId]) return;

    await fetch(`http://localhost:8081/api/posts/comment/${postId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text: commentText[postId] }),
    });

    setCommentText({ ...commentText, [postId]: "" });
    loadPosts();
  };

  // --------------------------
  // EDIT POST
  // --------------------------
  const startEdit = (post) => {
    setEditId(post._id);
    setEditTitle(post.title);
    setEditContent(post.content);
  };

  const saveEdit = async (id) => {
    await fetch(`http://localhost:8081/api/posts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title: editTitle, content: editContent }),
    });

    setEditId(null);
    loadPosts();
  };

  // --------------------------
  // DELETE POST
  // --------------------------
  const deletePost = async (id) => {
    if (!window.confirm("Delete this post?")) return;

    await fetch(`http://localhost:8081/api/posts/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    loadPosts();
  };

  // --------------------------
  // FOLLOW / UNFOLLOW
  // --------------------------
  const followUser = async (id) => {
    await fetch(`http://localhost:8081/api/users/follow/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    loadFollowing();
  };

  const unfollowUser = async (id) => {
    await fetch(`http://localhost:8081/api/users/unfollow/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    loadFollowing();
  };

  // --------------------------
  // UI SECTION
  // --------------------------
  return (
    <div className="feed-container">
      <h1>Community Feed</h1>

      {/* CREATE POST */}
      <div className="post-form">
        <input
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write something..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={createPost}>Post</button>
      </div>

      {/* POSTS */}
      {posts.map((post) => {
        const owner =
          typeof post.userId === "object" ? post.userId._id : post.userId;

        const isFollow = following.includes(owner);

        return (
          <div key={post._id} className="post-card">
            {editId === post._id ? (
              <>
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                />
                <button onClick={() => saveEdit(post._id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <h3>{post.title}</h3>
                <p>{post.content}</p>
                <p className="posted-by">
                  Posted by:{" "}
                  {typeof post.userId === "object"
                    ? post.userId.fullName
                    : "User"}
                </p>
              </>
            )}

            {/* FOLLOW BUTTON */}
            {!isOwner(post) && (
              <button
                onClick={() =>
                  isFollow ? unfollowUser(owner) : followUser(owner)
                }
              >
                {isFollow ? "Unfollow" : "Follow"}
              </button>
            )}

            {/* OWNER ACTIONS */}
            {isOwner(post) && editId !== post._id && (
              <>
                <button onClick={() => startEdit(post)}>Edit</button>
                <button onClick={() => deletePost(post._id)}>Delete</button>
              </>
            )}

            {/* LIKE */}
            <button onClick={() => toggleLike(post._id)}>
              👍 {post.likes?.length || 0}
            </button>

            {/* COMMENTS */}
            <div className="comment-section">
              {post.comments.map((c, i) => (
                <p key={i}>
                  <b>User:</b> {c.text}
                </p>
              ))}

              <input
                placeholder="Write a comment..."
                value={commentText[post._id] || ""}
                onChange={(e) =>
                  setCommentText({
                    ...commentText,
                    [post._id]: e.target.value,
                  })
                }
              />

              <button onClick={() => addComment(post._id)}>Add</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
