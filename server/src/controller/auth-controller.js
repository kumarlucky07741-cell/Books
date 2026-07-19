import { User } from "../models/auth-model.js";

export const handleLogout=async(req,res)=>{
    try {
     res.cookie("token","",{
     httpOnly:true,
     maxAge:0,
     }) 
     
     res.status(201).json({
        success:true,
        message:"Logout Succesfuly"
     })
    } catch (error) {
        res.status(404).json({
            succes:false,
            message:error.message
        })
    }
}

export const handleSignUp=async(req,res)=>{
    let {username,email,password}=req.body;
    try {
        if(!username||!email||!password){
            return  res.status(404).json({
            succes:false,
            message:"All fields are required"
        })
        }
     const find = await User.findOne({email}) 
     if(find){
        return  res.status(404).json({
            succes:false,
            message:"User already Exist"
        })  
     } 
     const user= await User.create({username,email,password});
     res.status(201).json({
        success:true,
        message:"Registration Successfull",
        user,
     })   
    } catch (error) {
        res.status(404).json({
            succes:false,
            message:error.message
        })
    }
}
export const handleLogin=async(req,res)=>{
    let {email,password}=req.body;
    try {
        if(!email||!password){
            return  res.status(404).json({
            succes:false,
            message:"All fields are required"
        })
        }
        const user= await User.findOne({email});
        console.log(user)
        if(!user){
             return  res.status(404).json({
            succes:false,
            message:"User does't exists"
        })
        }
        const isMatch=  await user.comparePassword(password);
        if(!isMatch){
              return  res.status(404).json({
            succes:false,
            message:"Invalid creditional"
        })  
        }
        const token= user.generateToken();
        console.log(token)

        res.cookie("token",token,{
            httpOnly:true,
            maxAge:7 * 24 * 60 * 60 * 1000,
        })

        res.status(201).json({
            success:true,
            message:"Login Successfull",

        })
    } catch (error) {
        res.status(404).json({
            succes:false,
            message:error.message
        })
    }
}