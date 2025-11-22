import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";


export default function ArtDetail() {
  const [artwork, setArtwork] = useState(null);
   const { id } = useParams(); 

  useEffect(() => {
    async function fetchArtwork() {
      try {
        const res = await axios.get(`http://localhost:5000/api/artworks/${id}`);
        console.log("API Response:", res.data);

        // API returns array → show first artwork
        if (res.data.length > 0) {
          setArtwork(res.data[0]);
        }
      } catch (error) {
        console.log("Error fetching artwork:", error);
      }
    }

    fetchArtwork();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-5xl">

        {artwork ? (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="md:flex">

              {/* Image Section */}
              <div className="md:w-1/2 bg-gray-100">
                <img
                  src={`http://localhost:5000/${artwork.image}`}
                  alt={artwork.title}
                  className="w-full h-full object-cover min-h-[400px]"
                />
              </div>

              {/* Details Section */}
              <div className="md:w-1/2 p-8 text-center md:text-left">
                <div className="space-y-6">

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-800">
                    {artwork.title}
                  </h3>

                  {/* Description */}
                  <div>
                    <h4 className="text-sm font-semibold text-teal-700 mb-2">
                      Description
                    </h4>
                    <p className="text-gray-600 text-base leading-relaxed">
                      {artwork.description}
                    </p>
                  </div>

                  {/* Artist */}
                  <div>
                    <h4 className="text-sm font-semibold text-teal-700 mb-2">
                      Artist
                    </h4>
                    <p className="text-gray-800 text-lg">{artwork.artist}</p>
                  </div>

                  {/* Year */}
                  <div>
                    <h4 className="text-sm font-semibold text-teal-700 mb-2">
                      Year
                    </h4>
                    <p className="text-gray-800 text-lg">{artwork.year}</p>
                  </div>

                </div>
              </div>

            </div>
          </div>
        ) : (
          <p className="text-center text-gray-600">Loading artwork...</p>
        )}

      </div>
    </div>
  );
}
