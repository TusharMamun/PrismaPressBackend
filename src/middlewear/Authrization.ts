import { NextFunction, Request, Response } from "express"
import { cathcAsync } from "../util/chachAsyncFn"
import { JwtUtils } from "../util/jwt"
import config from "../config"
import jwt, { JwtPayload } from 'jsonwebtoken'
import { JsonWebTokenError } from "jsonwebtoken"
import { Role } from "../../generated/prisma/enums"
import { prisma } from "../lib/prisma"
declare global{
 namespace Express{
    interface Request{
        user?:{
            id:string
            name:string,
            email:string,
            role:Role
        }
    }
 }   
}



export const auth=(...requerdRole:Role[])=>{
    return cathcAsync(async(req:Request,res:Response,next:NextFunction)=>{
        const token = req.cookies.accessToken ? req.cookies.accessToken:req.headers.authorization?.startsWith("Bearer") ? req.headers.authorization.split(" ")[1] : req.headers.authorization
  if(!token){
    throw new Error("you are not loginUser")
  }
  const veryfyedToken = JwtUtils.veryfyToken(token,config.jwt_access_secret)
  if(!veryfyedToken.success){
    throw new Error()
  }

const{name ,email,role,id}=veryfyedToken.data as JwtPayload
  if(!requerdRole.length&& requerdRole.includes(role)){
    throw new Error("Forbidden .Your don't have access")
  }
  const user = await prisma.user.findUniqueOrThrow({
    where:{
    id,
    email,
    name,
    role
    }
  })
  if(!user){
    throw new Error("usr not found")
  }
  if(user.activeStatus==="Blocked"){
throw new Error("Your account has been blocked")
  }
  req.user={
    email,name,id,role
  }
  next()
    })
}