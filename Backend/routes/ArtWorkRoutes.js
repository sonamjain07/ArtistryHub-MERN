import { Router } from "express";
import upload from "../middleware/multer.js";
import { getArtWorks,getArtWorkById, addArtWork, updateArtWork, deleteArtWork } from "../controllers/ArtWorkController.js";
import userMiddleware from "../middleware/userMiddleware.js";

const router = Router();

router.get("/", getArtWorks);
router.get("/:id", getArtWorkById);
router.post("/",userMiddleware, upload.single("image"), addArtWork);
router.put("/:id", upload.single("image"), updateArtWork);
router.delete("/:id", deleteArtWork);

export default router;
