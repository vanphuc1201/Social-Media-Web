import "../styles/CreatePostPage.css";
import React, { useContext } from "react";
import { Form, Field, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../helpers/AuthContext";


function CreatePost() {
    const navigate = useNavigate();
    const { authState } = useContext(AuthContext);

    // Initial form values
    const initialValues = {
        title: "",
        postText: "",
    };

    // Form submission handler
    const handleSubmit = (values) => {
        if (!localStorage.getItem("accessToken")) {
            navigate("/Login");
            return;
        }
        axios
            .post("http://localhost:3001/posts", values, {
                headers: {
                    accessToken: localStorage.getItem("accessToken"),
                },
            })
            .then(() => {
                navigate("/Home");
            });
    };

    // Form validation schema
    const validationSchema = Yup.object().shape({
        title: Yup.string().required("Title is required"),
        postText: Yup.string().required("Post text is required"),
    });

    return (
        <div className="createPostPage">
            <Formik
                initialValues={initialValues}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
            >
                <Form className="formContainer">
                    <label htmlFor="title">Title:</label>
                    <ErrorMessage name="title" component="span" />
                    <Field
                        id="inputCreatePost"
                        name="title"
                        placeholder="(Ex: Title...)"
                    />

                    <label htmlFor="postText">Post:</label>
                    <ErrorMessage name="postText" component="span" />
                    <Field
                        id="inputCreatePost"
                        name="postText"
                        placeholder="(Ex: Abc...)"
                    />

                    <button type="submit">Create Post</button>
                </Form>
            </Formik>
        </div>
    );
}

export default CreatePost;
