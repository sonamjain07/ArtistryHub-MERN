import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, User } from 'lucide-react';

export default function Review() {
  // Load from localStorage when page opens
  const [reviews, setReviews] = useState(
    JSON.parse(localStorage.getItem("reviews")) || []
  );
  
  // Form data
  const [data, setData] = useState({
    name: "",
    rating: "",
    review: ""
  });
  
  // Save reviews to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);
  
  function submitForm(e) {
    e.preventDefault();
    const newList = [...reviews, data];
    setReviews(newList);
    // Reset form
    setData({
      name: "",
      rating: "",
      review: ""
    });
  }
  
  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  }

  // Render stars based on rating
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-teal-700 mb-2">Review Page</h1>
          <p className="text-gray-600">Share your experience with us</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* REVIEW FORM */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <MessageSquare className="w-8 h-8 text-teal-600" />
              <h2 className="text-2xl font-bold text-gray-800">Write a Review</h2>
            </div>

            <div onSubmit={submitForm}>
              <div className="space-y-5">
                
                {/* Name */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Name:</label>
                  <input 
                    type="text"
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-all"
                  />
                </div>
                
                {/* Rating */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Rating (1-5):</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="number"
                      name="rating"
                      value={data.rating}
                      onChange={handleChange}
                      min="1"
                      max="5"
                      required
                      className="w-24 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-all"
                    />
                    <div className="flex gap-1">
                      {data.rating && renderStars(parseInt(data.rating))}
                    </div>
                  </div>
                </div>
                
                {/* Review */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Review:</label>
                  <textarea
                    name="review"
                    value={data.review}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Write your review here..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-all resize-none"
                  ></textarea>
                </div>
                
                {/* Submit Button */}
                <button 
                  onClick={submitForm}
                  className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-teal-700 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  Submit Review
                </button>
              </div>
            </div>
          </div>

          {/* SHOW ALL REVIEWS */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">All Reviews ({reviews.length})</h2>
            
            {reviews.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No reviews yet. Be the first to review!</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {reviews.map((item, index) => (
                  <div 
                    key={index}
                    className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    {/* Name with Icon */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="bg-teal-100 p-2 rounded-full">
                        <User className="w-5 h-5 text-teal-600" />
                      </div>
                      <p className="font-bold text-gray-800 text-lg">{item.name}</p>
                    </div>
                    
                    {/* Rating Stars */}
                    <div className="flex gap-1 mb-3">
                      {renderStars(parseInt(item.rating))}
                      <span className="ml-2 text-gray-600 font-semibold">
                        {item.rating}/5
                      </span>
                    </div>
                    
                    {/* Review Text */}
                    <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
                      "{item.review}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}