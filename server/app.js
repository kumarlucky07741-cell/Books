import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import routes from "./src/routes/book-routes.js";
const app=express();
const PORT=5000;
//! DataBase Connection 
connectDB();
//! Middleware
app.use(cors());
app.use(express.json());
//! Routes
app.use("/api/v1",routes);
app.listen(PORT,(err)=>{
    if(err)console.log("opps! server is not working:", err);
    else console.log(`server is running on port ${PORT}`);
})