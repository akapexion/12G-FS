import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import product from './models/products.js';

const app = express();

dotenv.config();


const dbConnect = async() => {
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("MongoDB Connected Successfully");
    }
    catch(err){
        console.log(err);
    }
}

dbConnect();

app.use(cors());
app.use(express.json());

app.post("/addproduct", async(req, res) => {
    try{
        await product.insertOne({product_name : req.body.productName});
        res.send({message : "Product added successfully"});
    }
    catch(err){
        console.log(err);
    }
})

app.listen(process.env.PORT, () => {
    console.log("Server Started");
})