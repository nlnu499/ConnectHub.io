import React from 'react';
import { Link } from 'react-router-dom';
import "../components/css/Comment.css";


function Comment({ comment }) {
  return (
    <div className="comment-container">
      <div className="comment-user">
        <div className="user-dp">
          {
            comment.user.profile_picture ?
              (<img src={comment.user.profile_picture} id='comment-profile-picture' />) :
              (<img src={require('../assets/placeholder.png')} id='comment-profile-picture' />)
          }
        </div>
        <div className="user-content">
          <div className="user-details">
            <b>{comment.user.first_name} {comment.user.last_name}</b>
            <Link to={`/profile/${comment.user.username}`}>
              <span>@{comment.user.username}</span>
            </Link>
          </div>
          <div className="comment-content">
            <p>{comment.comment_content}</p>
            <small>Commented on {comment.created_on}</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Comment;
