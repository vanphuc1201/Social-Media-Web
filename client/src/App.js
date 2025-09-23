import "./styles/App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import { AuthContext } from "./helpers/AuthContext";

import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import Post from "./pages/Post";
import Registration from "./pages/Registration";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import PageNotFound from "./pages/PageNotFound";

function App() {
  const [authState, setAuthState] = useState({
    username: "",
    id: 0,
    status: false,
  });

  const [showCreatePost, setShowCreatePost] = useState(false);
  const openCreatePost = () => setShowCreatePost(true);
  const closeCreatePost = () => setShowCreatePost(false);

  useEffect(() => {
    axios.get("http://localhost:3001/auth/auth", {
      headers: { accessToken: localStorage.getItem("accessToken") }
    }).then((response) => {
      if (response.data.error) {
        setAuthState((prev) => ({ ...prev, status: false }));
      } else {
        setAuthState({
          username: response.data.username,
          id: response.data.id,
          status: true,
        });
      }
    });
  }, []);

  const logout = () => {
    localStorage.removeItem("accessToken");
    setAuthState({ username: "", id: 0, status: false });
  };

  return (
    <AuthContext.Provider value={{ authState, setAuthState }}>
      <Router>
        {/* Navbar is always visible */}
        <Navbar logout={logout} openCreatePost={openCreatePost} />

        {/* CreatePost appear when call*/}
        {showCreatePost && (
          <div className="createPostPage">
            <CreatePost closeModal={closeCreatePost} />
          </div>
        )}

        {/* Main content */}
        <div className="main-content">
          <Routes>
            <Route path="/Home" element={<Home />} />
            <Route path="/Createpost" element={<CreatePost />} />
            <Route path="/Post/:id" element={<Post />} />
            <Route path="/Registration" element={<Registration />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/Profile/:id" element={<Profile />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
