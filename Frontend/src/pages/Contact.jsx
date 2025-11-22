import React, { useState, useEffect } from 'react';

export default function Contact() {

  // Load previous contact list from localStorage
  const [contactList, setContactList] = useState(
    JSON.parse(localStorage.getItem("contacts")) || []
  );

  // Form state
  const [data, setData] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Save contact list to localStorage whenever it updates
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contactList));
  }, [contactList]);

  function submitForm(e) {
    e.preventDefault();

    // Add submitted data to list
    const updatedList = [...contactList, data];
    setContactList(updatedList);

    // Reset form
    setData({
      name: "",
      email: "",
      message: ""
    });

    console.log("Saved:", data);
  }

  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-2xl">

        <h1 className="text-4xl font-bold text-center text-teal-700 mb-10">
          Contact Page
        </h1>

        <div className="bg-white rounded-lg shadow-lg p-8">

          {/* CONTACT FORM */}
          <form onSubmit={submitForm}>
            <div className="space-y-6">

              {/* Name */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Name:
                </label>
                <input 
                  type="text"
                  name="name"
                  value={data.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border rounded-lg"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Email:
                </label>
                <input 
                  type="email"
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border rounded-lg"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Message:
                </label>
                <textarea
                  name="message"
                  value={data.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="6"
                  className="w-full px-4 py-3 border rounded-lg"
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full bg-teal-600 text-white py-4 rounded-lg font-semibold text-lg"
              >
                Submit
              </button>
            </div>
          </form>

        </div>

        {/* CONTACT LIST DISPLAY BELOW FORM */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-teal-700 mb-4">
            Contact Submissions
          </h2>

          {contactList.length === 0 ? (
            <p className="text-gray-600">No one has contacted yet.</p>
          ) : (
            <ul className="space-y-4">
              {contactList.map((item, index) => (
                <li
                  key={index}
                  className="bg-white text-teal-900 p-4 shadow rounded-lg border"
                >
                  <p><strong>Name:</strong> {item.name}</p>
                  <p><strong>Email:</strong> {item.email}</p>
                  <p><strong>Message:</strong> {item.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}
