import mongoose from "mongoose";

const ArtWorkSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
  type: String,
  required: true,
  default: "Other"
},
  image: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  artist: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
});

export default mongoose.model("Artwork", ArtWorkSchema);
