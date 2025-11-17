import express from "express";
import { connectMongoDB } from "./mongo";
import authRoutes from './routes/auth';
import productsRoutes from './routes/products';
import cartsRoutes from './routes/carts';
import dotenv from "dotenv"

dotenv.config();

connectMongoDB();

const app = express();
app.use(express.json());
app.use('/api', authRoutes);
app.use('/api', productsRoutes);
app.use('/api', cartsRoutes);
app.listen(3000, () => console.log("El API ha comenzado baby"));

