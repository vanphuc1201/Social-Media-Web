import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../helpers/AuthContext';
import { useNavigate } from "react-router-dom";

function Post() {

    let { id } = useParams();
    let navigate = useNavigate();

    const [commentObject, setCommentObject] = useState([]);
    const [postObject, setPostObject] = useState({});
    const [newComment, setNewComment] = useState("");
    const { authState } = useContext(AuthContext);

    // run when the page start
    useEffect(() => {
        // make the get signal
        axios.get(`http://localhost:3001/posts/byId/${id}`).then((response) => {
            setPostObject(response.data);
        });

        axios.get(`http://localhost:3001/comment/${id}`).then((response) => {
            setCommentObject(response.data);
        });
    }, []);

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
                setPostObject({...postObject, title: newTitle})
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
                setPostObject({...postObject, postText: newText})
            })
        }
    }

    return (
        <div className="postPage">
            <div className="leftSide">
                <div className="post" id="individual">
                    <div className="title" onClick={() => {
                        if (authState.username === postObject.username) {
                            editPost("title")
                        }
                    }}>
                        {postObject.title}
                    </div>
                    <div className="body" onClick={() => {
                        if (authState.username === postObject.username) {
                            editPost("body")
                        }
                    }}>{postObject.postText}</div>
                    <div className="footer">
                        {postObject.username}
                        {authState.username === postObject.username &&
                            <button onClick={() => deletePost(postObject.id)}>Delete</button>}
                    </div>
                </div>
            </div>
            <div className="rightSide">
                <div className="addCommentContainer">
                    <input type="text"
                        placeholder='Comment:...'
                        value={newComment}
                        onChange={(event) => { setNewComment(event.target.value) }} />
                    <button onClick={addComment}>Add comment</button>
                </div>
                <div className="listOfComments">
                    {commentObject.map((comment, key) => {
                        return (<div key={comment.id} className='comment'>
                            {comment.commentBody}
                            <label>Username: {comment.username}</label>
                            {authState.username == comment.username &&
                                <button onClick={() => deleteComment(comment.id)}>X</button>}
                        </div>)
                    })}
                </div>
            </div>
        </div>
    )
}

export default Post
