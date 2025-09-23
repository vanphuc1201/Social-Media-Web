import "../styles/Post.css";
import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../helpers/AuthContext';
import { useNavigate } from "react-router-dom";
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ModeCommentIcon from '@mui/icons-material/ModeComment';

function Post() {

    let { id } = useParams();
    let navigate = useNavigate();

    const [commentObject, setCommentObject] = useState([]);
    const [postObject, setPostObject] = useState({
        Likes: [],
        Comments: []
    });
    const [newComment, setNewComment] = useState("");
    const { authState } = useContext(AuthContext);
    const [likedPost, setLikedPosts] = useState(false);

    // run when the page start
    useEffect(() => {
        // make the get signal
        axios.get(`http://localhost:3001/posts/byId/${id}`).then((response) => {
            setPostObject(response.data);
        });

        axios.get(`http://localhost:3001/comment/${id}`).then((response) => {
            setCommentObject(response.data);
        });

        axios.post("http://localhost:3001/like",
            { PostId: id },
            {
                headers: {
                    accessToken: localStorage.getItem("accessToken"),
                },
            }
        ).then(response => {
            setLikedPosts(response.data.like)
        });
    }, []);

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
                setLikedPosts(response.data.like);
                if (response.data.like) {
                    setPostObject({ ...postObject, Likes: [...postObject.Likes, 0] });
                } else {
                    setPostObject({ ...postObject, Likes: postObject.Likes.slice(0, -1) });
                }
            });
    };

    const addComment = () => {
        axios.post("http://localhost:3001/comment",
            { commentBody: newComment, PostId: id },
            {
                headers: {
                    accessToken: localStorage.getItem("accessToken")
                }
            })
            .then((response) => {
                if (response.data.error) {
                    alert(response.data.error);
                    setNewComment("");
                    return;
                }
                const commentToAdd = {
                    commentBody: newComment,
                    username: response.data.username,
                    id: response.data.id,
                };

                setCommentObject([...commentObject, commentToAdd]);
                setNewComment("");
            })
    }

    const deleteComment = (id) => {
        axios.delete(`http://localhost:3001/comment/${id}`,
            {
                headers: {
                    accessToken: localStorage.getItem("accessToken")
                }
            })
            .then(() => {
                setCommentObject(commentObject.filter((val) => {
                    return val.id !== id;
                }))
            })
    }

    const deletePost = (id) => {
        axios.delete(`http://localhost:3001/posts/${id}`,
            {
                headers: {
                    accessToken: localStorage.getItem("accessToken")
                }
            }
        ).then(() => {
            navigate("/Home");
        })
    }

    const editPost = (option) => {
        if (option === "title") {
            let newTitle = prompt("Enter new title:")
            axios.put("http://localhost:3001/posts/title",
                {
                    title: newTitle,
                    id: id
                },
                {
                    headers: {
                        accessToken: localStorage.getItem("accessToken")
                    }
                }
            ).then((response) => {
                setPostObject({ ...postObject, title: newTitle })
            })
        } else {
            let newText = prompt("Enter new text:")
            axios.put("http://localhost:3001/posts/title",
                {
                    postText: newText,
                    id: id
                },
                {
                    headers: {
                        accessToken: localStorage.getItem("accessToken")
                    }
                }
            ).then((response) => {
                setPostObject({ ...postObject, postText: newText })
            })
        }
    }

    return (
        <div className="App">
            <div className="return-button">
                <div className="r-button" onClick={() => navigate("/Home")}>
                    <ArrowBackIcon />
                </div>
            </div>
            {authState.status && (
                <div className="user-info-for-a-post">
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
            <div className="post">
                <div className="post-header">
                    <img
                        src={postObject.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(postObject.username)}`}
                        alt="avatar"
                        className="post-avatar"
                    />
                    <div className="post-header-info">
                        <div className="username">
                            <Link to={`/Profile/${postObject.UserId}`}>{postObject.username}</Link>
                        </div>
                        <div className="title"
                            onClick={() => authState.username === postObject.username && editPost("title")}
                        >{postObject.title}</div>
                    </div>

                    <div className="buttons">
                        {authState.username === postObject.username && (
                            <DeleteIcon onClick={() => deletePost(postObject.id)} />
                        )}
                    </div>
                </div>
                <div className="body"
                    onClick={() => authState.username === postObject.username && editPost("body")}
                >
                    {postObject.postText}
                </div>
                <div className="footer">
                    <div className="buttons">
                        <ThumbUpIcon
                            onClick={(e) => {
                                e.stopPropagation();
                                handleLikePost(postObject.id)
                            }}
                            className={
                                likedPost ? "unlikeBttn" : "likeBttn"
                            }
                        />
                    </div>
                    <div className="likeCount">{postObject.Likes.length}</div>
                    <div className="buttons">
                        <ModeCommentIcon
                            onClick={() => navigate(`/Post/${postObject.id}`)}
                        />
                    </div>
                    <div className="likeCount">{postObject.Comments.length}</div>
                </div>
            </div>

            {/* Comments */}
            <div className="post">
                <div className="post-header">
                    <img
                        src={authState.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(authState.username)}`}
                        alt="avatar"
                        className="post-avatar"
                    />
                    <div className="post-header-info">
                        <div className="username">
                            <Link to={`/Profile/${authState.id}`}>{authState.username}</Link>
                        </div>
                        <input
                            type="text"
                            placeholder="Add a comment..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                        />
                    </div>
                    <div style={{ marginTop: "33px" }}>
                        <div className="buttons">
                            <SendIcon onClick={addComment} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="listOfComments">
                {commentObject.map((comment) => (
                    <div className="post">
                        <div className="post-header">
                            <img
                                src={comment.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.username)}`}
                                alt="avatar"
                                className="post-avatar"
                            />
                            <div className="post-header-info">
                                <div className="username">
                                    <Link to={`/Profile/${comment.UserId}`}>{comment.username}</Link>
                                </div>
                                <div className="title">{comment.commentBody}</div>
                            </div>

                            <div className="buttons">
                                {authState.username === comment.username && (
                                    <DeleteIcon onClick={() => deleteComment(comment.id)} />
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Post
