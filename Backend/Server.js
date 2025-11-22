import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import db from './config/db.js';
import UserRoutes from './routes/UserRoutes.js';
import ArtWorkRoutes from './routes/ArtWorkRoutes.js';




const app = express();
app.use(cors());
app.use(express.json());

db();


app.use('/api/users', UserRoutes);
app.use('/api/artworks', ArtWorkRoutes);

app.use("/uploads", express.static("uploads"));


let Port = process.env.PORT || 5000;
app.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});