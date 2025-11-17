import { Router } from "express";
import {authRequest, verifyToken  } from "../middleware/verifyToken";
import { getDb } from "../mongo";
import { carts, JwtPayload, products } from "../types";
import { ObjectId } from "mongodb";

const coleccionCa = () => getDb().collection<carts>("carts")
const coleccionPr = () => getDb().collection<products>("products")
const router = Router()

router.get('/cart',verifyToken, async (req: authRequest, res) => {
    try {
        const cartsCollection = coleccionCa();

        const userId = (req.user as { userId: string }).userId;

        const cart = await cartsCollection.findOne({ userId: new ObjectId(userId) });
        return res.status(200).json(cart || { items: [] });
    } catch (err) {
        return res.status(500).json({ message: err });
    }
});

router.put("/cart/add", verifyToken, async(req: authRequest, res) => {
    try{
        const items : {productId : string, quantity: number} = req.body;
    
        const userId = (req.user as any).userId;

        const carro = await coleccionCa().findOne({ userId : userId });
        const productObjectId = new ObjectId(items.productId);

        if (!carro) {
            const newCart = {
                userId : userId,
                items :{
                    productId : productObjectId,
                    quantity : items.quantity
                },
                createdAt : new Date()
            };

            const result = await coleccionCa().insertOne(newCart);
            const CarritoCreado = await coleccionCa().findOne({ _id: result.insertedId });
            return  res.status(201).json(CarritoCreado);

        }else{
            const updatedCart = {
                ...carro,
                items : req.body.items,
                updatedAt : new Date()
            };

            await coleccionCa().updateOne({
            userId : userId },
            { $set: updatedCart });

            const CarritoActualizado = await coleccionCa().findOne({ userId : userId });
            return res.status(200).json(CarritoActualizado);
        }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err });
  }
})
export default router