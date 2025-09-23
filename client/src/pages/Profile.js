import { useEffect } from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ModeCommentIcon from '@mui/icons-material/ModeComment';
import { AuthContext } from '../helpers/AuthContext';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

function Profile() {
    let { id } = useParams();
    let navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [listOfPosts, setListOfPosts] = useState([]);
    const [likedPosts, setLikedPosts] = useState([]);
    const { authState } = useContext(AuthContext);


    useEffect(() => {
        axios.get(`http://localhost:3001/auth/profile/${id}`).then((response) => {
            setUsername(response.data.username);
        });

        axios.get(`http://localhost:3001/posts/prf/${id}`).then((response) => {
            setListOfPosts(response.data);
        });

        axios.get("http://localhost:3001/posts",
            {
                headers: {
                    accessToken: localStorage.getItem("accessToken")
                }
            }
        ).then((response) => {
            // update the state
            setLikedPosts(response.data.likedPosts.map((like) => {
                return like.PostId;
            }));
        })
    }, []);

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

    const likeAPost = (id) => {
        axios.post("http://localhost:3001/like/like",
            { PostId: id },
            {
                headers: {
                    accessToken: localStorage.getItem("accessToken")
                }
            }
        ).then((response) => {
            setListOfPosts(listOfPosts.map((post) => {
                if (post.id === id) {
                    if (response.data.like) {
                        return { ...post, Likes: [...post.Likes, 0] }
                    } else {
                        return {
                            ...post,
                            Likes: post.Likes.slice(0, -1)
                        };
                    }
                }
                else {
                    return post;
                }
            }))

            if (likedPosts.includes(id)) {
                setLikedPosts(likedPosts.filter((x) => {
                    return x != id;
                }))
            } else {
                setLikedPosts([...likedPosts, id]);
            }
        })
    }

    return (
        <div>
            <div className='App'>
                <div className="return-button">
                    <div className="r-button" onClick={() => navigate("/Home")}>
                        <ArrowBackIcon />
                    </div>
                </div>
                <div className="user-info-for-a-post">
                    <img
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(username)}`}
                        alt="avatar"
                        style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }}
                    />
                    <div>
                        {username}<br />
                    </div>
                </div>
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
                                        likeAPost(post.id)
                                    }}
                                    className={
                                        likedPosts.includes(post.id) ? "unlikeBttn" : "likeBttn"
                                    }
                                />
                            </div>
                            <div className="likeCount">{post.Likes?.length}</div>
                            <div className="buttons">
                                <ModeCommentIcon
                                    onClick={() => navigate(`/Post/${post.id}`)}
                                />
                            </div>
                            <div className="likeCount">{post.Comments?.length}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Profile
