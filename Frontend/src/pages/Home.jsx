import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [artworks, setArtworks] = useState([]);
  const [filteredArt, setFilteredArt] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  let navigate = useNavigate();

  useEffect(() => {
    async function fetchArtworks() {
      try {
        const res = await fetch("http://localhost:5000/api/artworks");
        const data = await res.json();
        console.log("API response:", data);
        setArtworks(data);
        setFilteredArt(data);
      } catch (error) {
        console.log("Error fetching artworks:", error);
      }
    }

    fetchArtworks();
  }, []);

  
  useEffect(() => {
    let temp = artworks;

    // Search filter
    if (search.trim() !== "") {
      temp = temp.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category filter
    if (category !== "All") {
      temp = temp.filter(
        (item) =>
          (item.category || "Other").toLowerCase() === category.toLowerCase()
      );
    }

    setFilteredArt(temp);
  }, [search, category, artworks]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="text-teal-600 py-10 px-4 italic">
        <div className="container mx-auto">
          <p className="text-lg text-center">
            Welcome to ArtistryHub, a creative space where imagination comes to
            life. Here, artists can share their unique artworks, explore
            inspiring creations, and connect with a world of creativity. Whether
            you are an artist or an art lover, ArtistryHub offers a platform to
            upload, discover, and appreciate beautiful pieces of art. Every
            artwork tells a story, and we are here to celebrate those stories
            with passion and simplicity. Dive in, explore, and let art inspire
            your heart.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search artwork..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-3 border border-none rounded-lg w-full max-w-md  text-teal-700"
        />

        {/* Category Select */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-3 text-teal-700 border border-none rounded-lg"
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

      {/* Gallery Grid */}
      <div className="container mx-auto px-4 py-12">
        {filteredArt.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No artworks found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArt.map((artwork) => (
              <div
                key={artwork._id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-gray-200">
                  <img
                    src={`http://localhost:5000/${artwork.image}`}
                    alt={artwork.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {artwork.title}
                  </h3>

                  {/* Show category */}
                  <p className="text-sm text-gray-500 mb-3">
                    {artwork.category || "Other"}
                  </p>

                  {/* Button */}
                  <button
                    onClick={() => navigate(`/art-detail/${artwork._id}`)}
                    className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors duration-300"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
