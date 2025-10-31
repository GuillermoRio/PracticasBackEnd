import { Router } from "express";
import { getDb } from "./mongo";
import { ObjectId } from "mongodb";

const router = Router();
const colection = () => getDb().collection('Books');

const checking = (newBookName: string, newAuthorName: string, newPagesNum: number) => {
    if (newBookName && newAuthorName && newPagesNum && typeof newBookName === "string" && typeof newAuthorName === "string" && typeof newPagesNum === "number"){
        return true;
    }
    throw new Error("Alguno de los tres esta mal");
} 
router.get('/', async (req, res) => {
    try{
        const books = await colection().find().toArray();
        res.status(200).json(books);
    }catch(err){
        res.status(404).json(err);
    }
});

router.post('/', async (req, res) => {
    try{
        const newBookName = req.body?.title;
        console.log(newBookName)
        const newAuthorName = req.body?.author;
        const newPagesNum = req.body?.pages;
        if (checking(newBookName, newAuthorName, newPagesNum)){
            const book = {
                ...req.body,
                createdAt: new Date(),
                updatedAt: new Date()
            }
            const result = await colection().insertOne(book);
            const idMongo = result.insertedId;
            const createdBook = await colection().findOne({_id: idMongo});
            res.status(201).json(createdBook);
        }
    }catch(error){
        res.status(400).json({message: "Invalid input body"})
    }
})

router.put('/:id', async (req, res) => {
    try{
        const newBookName = req.body?.title;
        const newAuthorName = req.body?.author;
        const newPagesNum = req.body?.pages;
        if(checking(newBookName, newAuthorName, newPagesNum)){
            const updatedData = {
                ...req.body,
                updatedAt: new Date()
            }
            const result = await colection().updateOne(
                { _id: new ObjectId(req.params?.id)},
                { $set: updatedData },
            );
            res.status(200).json(result);
        }
        
    }catch(error){
        res.status(400).json({message: "Invalid input body"});
    }
})

router.delete('/:id', async (req, res) => {
    try{
        const result = await colection().deleteOne(
            { _id: new ObjectId(req.params?.id)}
        );
        res.status(200).json({message: "Deleted succesfully"})
    }catch(error){
        res.status(400).json(error);
    }
})


export default router;