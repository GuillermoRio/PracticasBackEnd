import { Router } from "express";
import { verifyToken } from "../middleware/verifyToken";
import { Collection, ObjectId } from "mongodb";
import { products } from "../types";
import { getDb } from "../mongo";

const coleccion = () => getDb().collection<products>("products")

const router = Router()

router.get("/products", async(req, res) => {
    try{
        const products = coleccion();
        const productos = await products.find().toArray();

        res.status(200).json(productos);
    }catch(err){
        res.status(500).json({message: err})
    }
})

router.post("/products",verifyToken, async(req, res) => {
    try{
        const {name, description, price, stock} = req.body as {name:string, description:string, price:number, stock:number};
        if (!name || !description || !price || !stock) {
            return res.status(400).json({ message: "Missing fields" });
        }
        const prod = coleccion()
        const newProduct = {
            name,
            description,
            price,
            stock,
            createdAt: new Date()
        };

        await prod.insertOne(newProduct)

        return res.status(201).json({message: "Producto creado"});
    }catch(err){
        res.status(500).json({message: err})
    }
})

export default router