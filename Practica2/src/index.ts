import express from "express";
import { connectMongoDB } from "./mongo";
import routerBooks from "./routes";

connectMongoDB();

const app = express();
app.use(express.json());
app.use("/api/books", routerBooks);
app.listen(3000, () => console.log("El API ha comenzado baby"));