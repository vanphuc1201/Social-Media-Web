import "../styles/Home.css";
import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ModeCommentIcon from '@mui/icons-material/ModeComment';
import { AuthContext } from '../helpers/AuthContext';
import DeleteIcon from '@mui/icons-material/Delete';

function Home() {
  const navigate = useNavigate();
  const { authState } = useContext(AuthContext);
  const [listOfPosts, setListOfPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);

  // Fetch posts and liked posts on mount
  useEffect(() => {
    if (!localStorage.getItem("accessToken")) {
      navigate("/Login");
      return;
    }
    axios
      .get("http://localhost:3001/posts", {
        headers: {
          accessToken: localStorage.getItem("accessToken"),
        },
      })
      .then((response) => {
        setListOfPosts(response.data.listOfPosts);
        setLikedPosts(response.data.likedPosts.map((like) => like.PostId));
      });
  }, [navigate]);

  // Delete a post
  const deletePost = (id) => {
    axios.delete(`http://localhost:3001/posts/${id}`,
      {
        headers: {
          accessToken: localStorage.getItem("accessToken")
        }
      }
    ).then(() => {
      setListOfPosts(listOfPosts.filter((val) => {
        return val.id !== id;
      }))
    })
  }

  // Handle liking a post
  const handleLikePost = (id) => {
    axios
      .post(
        "http://localhost:3001/like/like",
        { PostId: id },
        {
          headers: {
            accessToken: localStorage.getItem("accessToken"),
          },
        }
      )
      .then((response) => {
        setListOfPosts((prevPosts) =>
          prevPosts.map((post) => {
            if (post.id === id) {
              if (response.data.like) {
                return { ...post, Likes: [...post.Likes, 0] };
              } else {
                return { ...post, Likes: post.Likes.slice(0, -1) };
              }
            }
            return post;
          })
        );
        setLikedPosts((prevLiked) =>
          prevLiked.includes(id)
            ? prevLiked.filter((x) => x !== id)
            : [...prevLiked, id]
        );
      });
  };

  return (
    <div className="App">
      {authState.status && (
        <div className="user-info">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(authState.username)}`}
            alt="avatar"
            style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }}
          />
          <div>
            Logged in as: {authState.username}<br />
          </div>
        </div>
      )}
      {listOfPosts.map((post) => (
        <div className="post" key={post.id} onClick={() => navigate(`/Post/${post.id}`)}>
          <div className="post-header">
            <img
              src={post.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.username)}`}
              alt="avatar"
              className="post-avatar"
            />
            <div className="post-header-info">
              <div className="username" onClick={(e) => {
                e.stopPropagation();
              }}>
                <Link to={`/Profile/${post.UserId}`}>{post.username}</Link>
              </div>
              <div className="title">{post.title}</div>
            </div>

            <div className="buttons">
              {authState.username === post.username && (
                <DeleteIcon onClick={(e) => {
                  e.stopPropagation();  // Prevent triggering navigate
                  deletePost(post.id);
                }} />
              )}
            </div>
          </div>
          <div className="body" >
            {post.postText}
          </div>
          <div className="footer">
            <div className="buttons">
              <ThumbUpIcon
                onClick={(e) => {
                  e.stopPropagation(); 
                  handleLikePost(post.id)}}
                className={
                  likedPosts.includes(post.id) ? "unlikeBttn" : "likeBttn"
                }
              />
            </div>
            <div className="likeCount">{post.Likes.length}</div>
            <div className="buttons">
              <ModeCommentIcon
                onClick={() => navigate(`/Post/${post.id}`)}
              />
            </div>
            <div className="likeCount">{post.Comments.length}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;