import mongoose from "mongoose";
const connectDB=async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/book-store");
        console.log("database is connected");
    }catch(err){
        console.log("opps! database is not connected:", err);
    }
}
export default connectDB;
