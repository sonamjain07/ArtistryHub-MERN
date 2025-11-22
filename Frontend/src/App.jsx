import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import ArtDetail from "./pages/ArtDetail.jsx";
import UploadArt from "./pages/UploadArt.jsx";
import Contact from "./pages/Contact.jsx";
import Review from "./pages/Review.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/art-detail/:id" element={<ArtDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/upload-art" element={<UploadArt />} />
          <Route path="/review" element={<Review />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
