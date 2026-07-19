import jwt from "jsonwebtoken";
export const isAuthenticated=(req,res,next)=>{
    try {
        const token =req.cookies.token;
        if(!token){
           return res.status(404).json({
                succes:false,
                message:"Login please"
            })
        }
        const decoded=jwt.verify(token,"my_secret_key")
        req.user=decoded;
       return next();
    } catch (error) {
       return res.status(404).json({
            succes:false,
            message:error.message
        })
    }
}