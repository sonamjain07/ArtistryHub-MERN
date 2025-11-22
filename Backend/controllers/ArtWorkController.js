// controllers/artworkController.js
import Artwork from "../models/Artwork.js";
import mongoose from "mongoose";

export async function getArtWorks(req, res) {
  try {
    const artWorks = await Artwork.find();
    res.status(200).json(artWorks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getArtWorkById(req, res) {
  const { id } = req.params;
  try {
    const artwork = await Artwork.find({ _id: id });
    res.status(200).json(artwork);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function addArtWork(req, res) {
  const { title, description, artist, year, category } = req.body;

  const image = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    const newArtwork = new Artwork({
      title,
      image,
      description,
      artist,
      year,
      category,
    });

    await newArtwork.save();
    res.status(201).json(newArtwork);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function updateArtWork(req, res) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).send(`No artwork with id: ${id}`);
  }

  const { title, description, artist, year, category } = req.body;

  const image = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    const updated = await Artwork.findByIdAndUpdate(
      id,
      {
        title,
        description,
        artist,
        year,
        category,
        ...(image ? { image } : {}),
      },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function deleteArtWork(req, res) {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).send(`No artwork with id: ${id}`);
  }

  try {
    const artwork = await Artwork.findById(id);

    await Artwork.findByIdAndDelete(id);

    res.json({ message: "Artwork deleted successfully." });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
