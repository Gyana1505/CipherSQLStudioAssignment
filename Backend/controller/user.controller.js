import { User } from "../model/user.js";
import TryCatch from "../utills/trycatch.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const register=TryCatch(async(req,res)=>{ 
const { name,email,password } = req.body;
  if (!email || !password) {
       return res.status(400).json({message:"All field are required"})
    }
     let user=await User.findOne({email})
    if (user) {
         return res.status(400).json({message:"Email already present"})
     }
  const newuser = await User.create({
    name,
    email,
    password
  });
      const token= jwt.sign({userId:newuser._id},process.env.JWT_SECRET_KEY,{
        expiresIn:"7d"
     })

  const isProd = process.env.NODE_ENV === "production";
     res.cookie("jwt",token,{
        maxAge:7*24*60*60*1000,
        httpOnly:true,
       sameSite: isProd ? "none" : "lax",
  secure: isProd,
     })
     res.status(200).json({user})

})


export const login=TryCatch(async(req,res)=>{
    const {email,password}=req.body;
   
    if (!email || !password) {
       return res.status(400).json({message:"All field are required"})
    }
    let user=await User.findOne({email});
    if (!user) {
       return res.status(400).json({message:"Register first"})
    }
    const isPasswordCorrect=await user.matchPassword(password)
    if (!isPasswordCorrect) {
        return res.status(400).json({message:"Wrong password"})
    }
    console.log("hiighhh")
    const token= jwt.sign({userId:user._id},process.env.JWT_SECRET_KEY,{
        expiresIn:"7d"
     })
     const isProd = process.env.NODE_ENV === "production";
     res.cookie("jwt",token,{
        maxAge:7*24*60*60*1000,
        httpOnly:true,
       sameSite: isProd ? "none" : "lax",
  secure: isProd,
     })
     res.status(200).json({user})
})

export const logout=(req,res)=>{
   console.log("enter in log out")
   res.clearCookie("jwt");
   res.status(200).json({ success:true,message:"Logout successful"})
}