import { NextFunction, Request, Response, Router } from "express";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcryptjs";
import config from "../../config";
import  httpStatus  from "http-status";
import { usercontroller } from "./user.controller";
import { JwtUtils } from "../../util/jwt";
import { Role } from "../../../generated/prisma/enums";
import { JwtPayload } from "jsonwebtoken";
import { cathcAsync } from "../../util/chachAsyncFn";
import { auth } from "../../middlewear/Authrization";





const router = Router()




router.post("/regester", usercontroller.regesterUser)
router.get("/me",
//     (req:Request,res:Response,next:NextFunction)=>{





// const {accessToken}=req.cookies;

// // const veryfyedToken = JwtUtils.veryfyToken(accessToken,config.jwt_access_secret)
// const veryfyedToken = JwtUtils.veryfyToken(accessToken,config.jwt_access_secret)

// if(!veryfyedToken.success){
//     throw new Error
// }
// const{name ,email,role,id}=veryfyedToken.data as JwtPayload
// const requerdRole =[Role.ADMIN,Role.AUTHOR,Role.USER]

// if(!requerdRole.includes(role)){
// return res.status(403).json({
//     succes:false,
//     statuscode:httpStatus.FORBIDDEN,
//     message:"forbidden "
// })
// }
// // req.user={
// //     name,id,email,role
// // }
// req.user={
//     name,id,email,role
// }

// next()
// },
auth(Role.ADMIN,Role.USER,Role.AUTHOR),
usercontroller.getMyprofile)
router.put("/my-profile",
//     (req:Request,res:Response,next:NextFunction)=>{





// const {accessToken}=req.cookies;

// // const veryfyedToken = JwtUtils.veryfyToken(accessToken,config.jwt_access_secret)
// const veryfyedToken = JwtUtils.veryfyToken(accessToken,config.jwt_access_secret)

// if(!veryfyedToken.success){
//     throw new Error
// }
// const{name ,email,role,id}=veryfyedToken.data as JwtPayload
// const requerdRole =[Role.ADMIN,Role.AUTHOR,Role.USER]

// if(!requerdRole.includes(role)){
// return res.status(403).json({
//     succes:false,
//     statuscode:httpStatus.FORBIDDEN,
//     message:"forbidden "
// })
// }
// // req.user={
// //     name,id,email,role
// // }
// req.user={
//     name,id,email,role
// }

// next()
// },
auth(Role.ADMIN,Role.USER,Role.AUTHOR),
usercontroller.updateProfile)


export const userRout = router;