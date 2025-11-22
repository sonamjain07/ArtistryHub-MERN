import React, { useEffect, useState } from "react";
import { Home, Upload, Mail, User, LogOut, Palette, Star } from "lucide-react";

export default function Navbar() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  // Listen for login/logout updates
  useEffect(() => {
    const update = () => setToken(localStorage.getItem("token"));
    window.addEventListener("storageUpdate", update);
    return () => window.removeEventListener("storageUpdate", update);
  }, []);

  // Logout
  function handleLogout() {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("storageUpdate"));
    alert("Redirecting to login...");
  }

  // If user tries to open upload without login
  function handleUploadCheck(e) {
    if (!token) {
      e.preventDefault();
      alert("Please login first!");
    }
  }

  return (
    <div className="bg-linear-to-r from-teal-600 to-teal-700 shadow-xl sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="p-2 bg-white/20 rounded-lg group-hover:bg-white/30 transition-all group-hover:rotate-12 duration-300">
              <Palette className="text-white w-8 h-8" />
            </div>
            <h1 className="text-white text-3xl font-bold italic group-hover:scale-110 transition-transform duration-300">
              ArtistryHub
            </h1>
          </div>

          {/* Navigation Links */}
          <ul className="flex gap-6 items-center">

            {/* Home Link */}
            <li>
              <a 
                href="/"
                className="flex items-center gap-2 text-white hover:text-teal-100 transition-all font-medium text-lg group"
              >
                <div className="p-2 rounded-lg group-hover:bg-white/20 transition-all">
                  <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </div>
                <span className="group-hover:translate-x-1 transition-transform">Home</span>
              </a>
            </li>

            {/* Upload Art Link */}
            <li>
              <a 
                href="/upload-art" 
                onClick={handleUploadCheck}
                className="flex items-center gap-2 text-white hover:text-teal-100 transition-all font-medium text-lg group"
              >
                <div className="p-2 rounded-lg group-hover:bg-white/20 transition-all">
                  <Upload className="w-5 h-5 group-hover:scale-110 group-hover:-translate-y-1 transition-all" />
                </div>
                <span className="group-hover:translate-x-1 transition-transform">Upload Art</span>
              </a>
            </li>

            {/* Contact Link */}
            <li>
              <a 
                href="/contact"
                className="flex items-center gap-2 text-white hover:text-teal-100 transition-all font-medium text-lg group"
              >
                <div className="p-2 rounded-lg group-hover:bg-white/20 transition-all">
                  <Mail className="w-5 h-5 group-hover:scale-110 group-hover:rotate-12 transition-all" />
                </div>
                <span className="group-hover:translate-x-1 transition-transform">Contact</span>
              </a>
            </li>

            {/* Review Link */}
            <li>
              <a 
                href="/review"
                className="flex items-center gap-2 text-white hover:text-teal-100 transition-all font-medium text-lg group"
              >
                <div className="p-2 rounded-lg group-hover:bg-white/20 transition-all">
                  <Star className="w-5 h-5 group-hover:scale-110 group-hover:rotate-180 transition-all" />
                </div>
                <span className="group-hover:translate-x-1 transition-transform">Review</span>
              </a>
            </li>
            
            
            {/* Conditional Auth Buttons */}
            {token ? (
              <li>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-white text-teal-700 px-5 py-2 rounded-lg font-semibold hover:bg-teal-50 transition-all shadow-md hover:shadow-lg transform hover:scale-105 group"
                >
                  <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  <span>Logout</span>
                </button>
              </li>
            ) : (
              <>
                {/* Login Button */}
                <li>
                  <a 
                    href="/login"
                    className="flex items-center gap-2 bg-white text-teal-700 px-5 py-2 rounded-lg font-semibold hover:bg-teal-50 transition-all shadow-md hover:shadow-lg transform hover:scale-105 group"
                  >
                    <User className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>Login</span>
                  </a>
                </li>

                {/* Sign Up Button */}
                <li>
                  <a 
                    href="/signup"
                    className="bg-teal-800 text-white px-5 py-2 rounded-lg font-semibold hover:bg-teal-900 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    Sign Up
                  </a>
                </li>
              </>
            )}

          </ul>
        </div>
      </nav>
    </div>
  );
}