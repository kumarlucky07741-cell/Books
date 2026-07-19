import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

const userSchema= new mongoose.Schema({
    username:{
        type:String,
        require:true,
    },
     email:{
        type:String,
        require:true,
    },
     password:{
        type:String,
        require:true,
    }
},{timestamps:true});

// ! Hash Password

userSchema.pre("save",async function() {
    if(!this.isModified("password")) return;
    this.password=await bcrypt.hash(this.password,10);
})

// ! Compare password
userSchema.methods.comparePassword=async function(password){
    return await bcrypt.compare(password,this.password)
}

// ! Token generate

userSchema.methods.generateToken= function(){
    return jwt.sign({id:this._id},"my_secret_key",{expiresIn:"7d"});
}



export const User= mongoose.model("User",userSchema);