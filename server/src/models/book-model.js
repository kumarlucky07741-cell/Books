import mongoose from "mongoose";
const bookSchema =new mongoose.Schema({
    title:{
        type:String,
        required:[true,"Please provide title"],
        trim:true,
        maxLenght:[100, "Title cannot exced 100 characters"],

    },
    author:{
        type:String,
        required:[true,"Please provide Author Name"],
        trim:true,
        maxLenght:[100, "Title cannot exced 100 characters"],
    },
    year: {
         type:Number,
         require:[true,"Please provide publication year"],
         min:[1000,"Publiction year cannot be less than 1000"],
         max:[new Date().getFullYear(),"Publication year cannot be more than current year ",]
    }
},{timestamps:true});
 
export default mongoose.model("book",bookSchema);