import React, { useState, useEffect } from "react";
import {
  Edit,
  Trash2,
  Image as ImageIcon,
  Calendar,
  User as UserIcon,
} from "lucide-react";

export default function UploadArt() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    artist: "",
    year: "",
    category: "Other",
  });

  const [image, setImage] = useState(null);
  const [artworks, setArtworks] = useState([]);
  const [editId, setEditId] = useState(null);

  const [filterCategory, setFilterCategory] = useState("All");

  // CHECK LOGIN
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to upload artwork");
      return;
    }

    fetchArtworks();
  }, []);

  // FETCH ALL ARTWORKS
  async function fetchArtworks() {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/artworks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setArtworks(data.data || data || []);
    } catch (err) {
      console.log("Fetch error:", err);
    }
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleFileChange(e) {
    setImage(e.target.files[0]);
  }

  // SUBMIT FORM (UPLOAD or EDIT)
  async function handleSubmit(e) {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const formData = new FormData();

    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("artist", form.artist);
    formData.append("year", form.year);
    formData.append("category", form.category);

    if (image) formData.append("image", image);

    try {
      let url = "http://localhost:5000/api/artworks";
      let method = "POST";

      if (editId) {
        url = `http://localhost:5000/api/artworks/${editId}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      await res.json();
      alert(editId ? "Artwork updated!" : "Artwork uploaded!");

      setForm({
        title: "",
        description: "",
        artist: "",
        year: "",
        category: "Other",
        image:"null"
      
      });
      setImage(null);
      setEditId(null);

      fetchArtworks();
    } catch (err) {
      console.log("Upload Error:", err);
      alert("Something went wrong");
    }
  }

  // DELETE ARTWORK
  async function deleteArt(id) {
    const token = localStorage.getItem("token");

    try {
      await fetch(`http://localhost:5000/api/artworks/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Deleted!");
      fetchArtworks();
    } catch (err) {
      alert("Delete failed");
    }
  }

  // EDIT ARTWORK
  function editArt(item) {
    setEditId(item._id);
    setForm({
      title: item.title,
      description: item.description,
      artist: item.artist,
      year: item.year,
      category: item.category || "Other",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // FILTERED ARTWORK LIST
  const filteredArtworks =
    filterCategory === "All"
      ? artworks
      : artworks.filter((item) => item.category === filterCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* ------------------- FORM SECTION --------------------- */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-teal-700 mb-6 flex items-center gap-3">
            <ImageIcon className="w-8 h-8" />
            {editId ? "Update Artwork" : "Upload Artwork"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Title */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-semibold mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter artwork title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-semibold mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  placeholder="Describe your artwork"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none"
                />
              </div>

              {/* Artist */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Artist
                </label>
                <input
                  type="text"
                  name="artist"
                  placeholder="Artist name"
                  value={form.artist}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                />
              </div>

              {/* Year */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Year
                </label>
                <input
                  type="text"
                  name="year"
                  placeholder="Year created"
                  value={form.year}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Category
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                >
                  <option value="All">All Categories</option>
                  <option value="Painting">Painting</option>
                  <option value="Sketch">Sketch</option>
                  <option value="3D">3D</option>
                  <option value="Digital">Digital</option>
                  <option value="Oil">Oil Painting</option>
                  <option value="Watercolor">Watercolor</option>
                  <option value="Abstract">Abstract Art</option>
                  <option value="Portrait">Portrait</option>
                  <option value="Modern">Modern Art</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Image Upload */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-semibold mb-2">
                  Image
                </label>
                <input type="file" onChange={handleFileChange} accept="image/*" />
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2">
                <button
                  className="w-full bg-teal-600 text-white py-4 rounded-lg font-semibold text-lg"
                >
                  {editId ? "Update Artwork" : "Upload Artwork"}
                </button>

                {editId && (
                  <button
                    onClick={() => {
                      setEditId(null);
                      setForm({
                        title: "",
                        description: "",
                        artist: "",
                        year: "",
                        category: "Other",
                      });
                      setImage(null);
                    }}
                    className="w-full mt-3 bg-gray-500 text-white py-3 rounded-lg"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* ------------------- LIST SECTION --------------------- */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Uploaded Artworks
          </h2>

          {/* Category Filter */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="mb-6 px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="All">All Categories</option>
            <option value="Painting">Painting</option>
            <option value="Sketch">Sketch</option>
            <option value="3D">3D</option>
            <option value="Digital">Digital</option>
            <option value="Oil">Oil Painting</option>
            <option value="Watercolor">Watercolor</option>
            <option value="Abstract">Abstract Art</option>
            <option value="Portrait">Portrait</option>
            <option value="Modern">Modern Art</option>
            <option value="Other">Other</option>
          </select>

          {filteredArtworks.length === 0 && (
            <p>No artworks found.</p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtworks.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                {item.image && (
                  <div className="relative h-64 overflow-hidden bg-gray-200">
                    <img
                      src={`http://localhost:5000/${item.image}`}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mb-1">
                    <b>Artist:</b> {item.artist}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <b>Year:</b> {item.year}
                  </p>
                  <p className="text-gray-600 mb-3">
                    <b>Category:</b> {item.category}
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={() => editArt(item)}
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                    >
                      <Edit className="w-4 h-4 inline-block mr-2" />
                      Edit
                    </button>

                    <button
                      onClick={() => deleteArt(item._id)}
                      className="flex-1 bg-red-600 text-white py-2 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4 inline-block mr-2" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
