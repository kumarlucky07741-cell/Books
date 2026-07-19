import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import routes from "./src/routes/book-routes.js";
import authRoutes from "./src/routes/auth-routes.js"
import cookieParser from "cookie-parser";
const app=express();
const PORT=5000;
//! DataBase Connection 
connectDB();
//! Middleware
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(express.json());
app.use(cookieParser())
//! Routes
app.use("/api/v1",routes);
app.use("/api/user",authRoutes);
app.listen(PORT,(err)=>{
    if(err)console.log("opps! server is not working:", err);
    else console.log(`server is running on port ${PORT}`);
})