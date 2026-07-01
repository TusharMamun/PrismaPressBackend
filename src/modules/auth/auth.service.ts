import bcrypt from "bcryptjs";
import { prisma } from "../../lib/prisma";
import { IloginUser } from "./auth.interface"
import  Jwt, { SignOptions }  from "jsonwebtoken";

import config from "../../config";
import { JwtUtils } from "../../util/jwt";



const loginUser=async(payload:IloginUser)=>{
const {email,password}=payload;
const user = await prisma.user.findUniqueOrThrow({where:{email}})
  if(!user){
    throw new Error("usr not found")
  }
  if(user.activeStatus==="Blocked"){
throw new Error("Your account has been blocked")
  }
const metchPassword = await bcrypt.compare(password,user.password)
if(!metchPassword){
    throw new Error ("password Is Incorrect")
}
const jwtpayload ={
   id:user.id,
    name:user.name,
    email:user.email,
    role:user.role
}
// const accesToken =
//  JwtUtils.creatToken(jwtpayload,
//     config.jwt_access_secret,
//     config.jwt_access_expires_in as SignOptions)
// const refreshToken =
//  JwtUtils.creatToken(jwtpayload,
//     config.jwt_refresh_secret,
//     config.jwt_refresh_expires_in as SignOptions)
// const accesToken = Jwt.sign(jwtpayload,config.jwt_access_secret,{
//     expiresIn:config.jwt_access_expires_in 
// } as SignOptions
// )
// const accesToken = Jwt.sign(jwtpayload,config.jwt_access_secret,{
//     expiresIn :config.jwt_access_expires_in
// }as SignOptions)

// create With Acces Token 
const accesToken =JwtUtils.creatToken(jwtpayload,config.jwt_access_secret,config.jwt_access_expires_in as SignOptions)

//createing with refhresh token


const refreshToken = JwtUtils.creatToken(jwtpayload,config.jwt_refresh_secret,config.jwt_refresh_expires_in as SignOptions)
return {
accesToken,
refreshToken
}
}
export const authService={
    loginUser
}