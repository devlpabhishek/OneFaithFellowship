
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import NavBar from "./Components/NavBar";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Signup from "./Pages/SignUp";
import YourPosts from "./Pages/YourPosts";
import Profile from "./Pages/Profile";
import Community from "./Pages/Community";
import MyPosts from "./Pages/MyPosts";



function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/YourPosts" element={<YourPosts />} />
        <Route path="/profile" element={<Profile />} />

        {/* Unified Community Page */}
        <Route path="/community" element={<Community />} />

        {/* Redirect old routes to Community with category filters */}
        <Route
          path="/ask-doubt"
          element={<Navigate to="/community?category=Doubts" replace />}
        />

        <Route
          path="/prayer-requests"
          element={
            <Navigate to="/community?category=Prayer%20Requests" replace />
          }
        />

        <Route
          path="/topics"
          element={<Navigate to="/community" replace />}
        />

        <Route
          path="/testimonies"
          element={
            <Navigate to="/community?category=Testimonies" replace />
          }
        />


        <Route path="/my-posts" element={<MyPosts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
