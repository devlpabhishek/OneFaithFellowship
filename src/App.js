
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from "./Components/NavBar";
import Doubt from "./Pages/Doubt";
import OtherSections from "./Pages/OtherSections";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Signup from "./Pages/SignUp";
import YourPosts from "./Pages/YourPosts";
import Profile from "./Pages/Profile";
// import Wishlist from "./pages/Wishlist";
// import Terms from "./pages/Terms";
// import Privacy from "./pages/Privacy";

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
        {/* <Route path="/wishlist" element={<Wishlist />} /> */}
        {/* <Route path="/terms" element={<Terms />} /> */}
        {/* <Route path="/privacy" element={<Privacy />} /> */}
        <Route path="/ask-doubt" element={<Doubt />} />

        <Route
          path="/prayer-requests"
          element={<OtherSections type="/prayer-requests" />}
        />

        <Route
          path="/topics"
          element={<OtherSections type="/topics" />}
        />

        <Route
          path="/testimonies"
          element={<OtherSections type="/testimonies" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
