import { ObjectId } from "mongodb"

type users = {
    _id?: ObjectId
    username: string,
    email: string,
    passwordHash: string,
    createdAt: Date,
}
 
type products = {
    _id?: ObjectId
    name: string, 
    description: string, 
    price: Number,
    stock: Number,
    createdAt: Date
 }
type carts ={
    _id?: ObjectId,
    userId: ObjectId,
    items: { productId: ObjectId, quantity: number }
}

type JwtPayload = {
    userId: string,
}

export { users, products, carts, JwtPayload} 