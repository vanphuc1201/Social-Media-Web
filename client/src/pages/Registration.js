import React from "react";
import { Form, Field, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Registration() {
    const navigate = useNavigate();
    // Initial form values
    const initialValues = {
        username: "",
        password: "",
    };

    // Form validation schema
    const validationSchema = Yup.object().shape({
        username: Yup.string().min(3).max(15).required("Username is required"),
        password: Yup.string().min(4).max(15).required("Password is required"),
    });

    // Form submission handler
    const handleSubmit = (values) => {
        axios.post("http://localhost:3001/auth", values).then(() => {
            navigate("/Login");
        });
    };

    return (
        <div className="createPostPage">
            <Formik
                initialValues={initialValues}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
            >
                <Form className="formContainer">
                    <label htmlFor="username">Username:</label>
                    <ErrorMessage name="username" component="span" />
                    <Field
                        id="inputCreatePost"
                        name="username"
                        placeholder="(Ex: John...)"
                    />

                    <label htmlFor="password">Password:</label>
                    <ErrorMessage name="password" component="span" />
                    <Field
                        id="inputCreatePost"
                        type="password"
                        name="password"
                        placeholder="(Ex: Abc123...)"
                    />

                    <button type="submit">Register</button>
                </Form>
            </Formik>
        </div>
    );
}

export default Registration;
