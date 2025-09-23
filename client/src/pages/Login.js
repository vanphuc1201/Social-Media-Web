import "../styles/Login.css";
import React, { useContext } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../helpers/AuthContext";

function Login() {
  const { setAuthState } = useContext(AuthContext);
  const navigate = useNavigate();

  // Formik initial values
  const initialValues = {
    username: "",
    password: "",
  };

  // Form validation schema
  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
    password: Yup.string().required("Password is required"),
  });

  // Handle login submission
  const handleSubmit = (values) => {
    axios.post("http://localhost:3001/auth/login", values)
      .then((response) => {
        if (response.data.error) {
          alert(response.data.error);
          return;
        }
        localStorage.setItem("accessToken", response.data.token);
        setAuthState({
          username: response.data.username,
          id: response.data.id,
          status: true,
        });
        navigate("/Home");
      })
      .catch(err => console.error(err));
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
          <ErrorMessage name="username" component="span" className="error" />
          <Field
            id="inputCreatePost"
            name="username"
            placeholder="Username"
          />

          <label htmlFor="password">Password:</label>
          <ErrorMessage name="password" component="span" className="error" />
          <Field
            id="inputCreatePost"
            type="password"
            name="password"
            placeholder="Password"
          />

          <button type="submit">Login</button>
        </Form>
      </Formik>
    </div>
  );
}

export default Login;
