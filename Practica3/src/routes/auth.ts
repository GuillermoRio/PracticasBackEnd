import { Router } from "express";
import { connectMongoDB, getDb } from "../mongo";
import { ObjectId } from "mongodb";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { users } from "../types";

const routerAuth = Router()

const SECRET = process.env.SECRET

const coleccion = () => getDb().collection<users>("UsersMorning")

routerAuth.get("/", async(req, res) => {
    res.send("se ha conectado a la ruta")
})

routerAuth.post("/auth/register", async(req, res) => {
    try{
        const {username, email, password} = req.body as {username: string, email:string, password:string};
        if (!username || !email || !password) {
            return res.status(400).json({ message: "Te falta rellenar un apartado" });
        }
        const users = coleccion()
        const exist = await users.findOne({email})
        if (exist){
            return res.status(400).json({message: "Email ya existente"})
        }

        const passwordEncript = await bcrypt.hash(password,10)
        await users.insertOne({
            username: username,
            email: email,
            passwordHash: passwordEncript,
            createdAt: new Date()
        })

        res.status(201).json({message: "Usuario creado y contra encriptada"})

    }catch(err){
        res.status(500).json({message: err})
    }
})


routerAuth.post("/auth/login", async(req, res) => {
    try{
        const {email, password} = req.body as {
            email:string, 
            password:string
        };
        if (!email || !password) {
            return res.status(400).json({ message: "Te falta rellenar un apartado" });
        }
        const users = coleccion()

        const user = await users.findOne({email})
        if(!user) return res.status(404).json({message: "El email esta incorrecto"})
        
        const validPass = await bcrypt.compare(password, user.passwordHash)
        if(!validPass) return res.status(404).json({message: "contraseña incorrecta"})

        const token = jwt.sign({id: user._id?.toString(), email: user.email}, SECRET as string,{expiresIn: '1h'}) 

        res.status(200).json({message: "Login correcto", token})
    }catch(err){
        res.status(500).json({message: err})
    }
})


export default routerAuth
