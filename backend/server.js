import express, { Router } from "express";
import dotenv from "dotenv";
import './models/index.js';
import cors from 'cors';
import router from "./routes/adminRoutes.js";
import userRouter from "./routes/user.routes.js";
import locationRoutes from "./routes/locationRoutes.js"
import orderRouter from "./routes/orderRoutes.js"

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5678;
const HOST = "0.0.0.0";

app.use(express.json());
app.use(cors({   origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "https://darhubfrontend.onrender.com"
    ], credentials: true }));


app.get("/",(req,res)=>{
    res.send("Welcome to darhub Backend");
})

app.use('/admin',router)
app.use('/api',userRouter)
app.use("/api/locations", locationRoutes);
app.use('/order',orderRouter)



app.listen(PORT,HOST,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})