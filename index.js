import mongoose from "mongoose";
import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import router from "./routes/userroutes.js";

const app = express()
dotenv.config()
app.use(express.json())
app.use(cors());
app.use('/api',router)
const port = process.env.port 
const mongo_uri=process.env.mongo_uri
mongoose.connect(mongo_uri)
.then(()=>{console.log("connected to MongoDb")})
.catch((err)=>{console.log("connected failed",err)})
app.listen(port,()=>{
    console.log("server running on port 8000")
})
