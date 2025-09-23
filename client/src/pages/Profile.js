import { useEffect } from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';



function Profile() {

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

    let { id } = useParams();
    let navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [listOfPosts, setListOfPosts] = useState([]);
    const [likedPosts, setLikedPosts] = useState([]);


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

    return (
        <div className='profilePageContainer'>
            <div className='basicInfo'>
                <h1>Username: {username}</h1>
            </div>
            <div className='listOfPosts'>
                {listOfPosts.map((value) => {
                    return (
                        <div className='post'>
                            <div className='title'> {value.title} </div>
                            <div className='body'
                                onClick={() => {
                                    navigate(`/Post/${value.id}`);
                                }}>
                                {value.postText}
                            </div>
                            <div className='footer'>
                                <div className='username'>
                                    <Link to={`/Profile/${value.UserId}`}>{value.username}</Link>
                                </div>
                                <div className="buttons">
                                    <ThumbUpIcon
                                        onClick={() => { likeAPost(value.id) }}
                                        className={likedPosts.includes(value.id) ? "unlikeBttn" : "likeBttn"}
                                    />
                                </div>
                                <label> {value.Likes.length} </label>
                            </div>
                        </div>
                    )
                }
                )
                }
            </div>
        </div>
    )
}

export default Profile
