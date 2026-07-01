import { NextFunction, Request, RequestHandler, Response } from "express";

import httpStatus from 'http-status'
import { userService } from "./user.service";
import { cathcAsync } from "../../util/chachAsyncFn";
import jwt, { JsonWebTokenError, JwtPayload } from 'jsonwebtoken'
import { SendResponse } from "../../util/sendResponsFn";
import config from "../../config";
import { JwtUtils } from "../../util/jwt";
;


// Make Regestrion Controllear request response
const regesterUser = cathcAsync(async(req:Request,res:Response)=>{
       const payload =req.body
const user = await  userService.regesterUserIntoDb(payload)
  SendResponse(res,{
    success:true,
    statusCode:httpStatus.CREATED,
    message:"Usercreated success full",
    data:{user},
  })
})

//get profile with my user profil
const getMyprofile = cathcAsync(async(req:Request,res:Response,next:NextFunction)=>{
// const {accessToken}= req.cookies

// console.log(req.user,"from user Controller")
// const veryfyToken = JwtUtils.veryfyToken(accessToken,config.jwt_access_secret)
// if(typeof veryfyToken ==='string'){
// throw new Error(veryfyToken)
// }
// const profile = await userService.myProfileIntoDb(req.user.id as string)
const profile = await userService.myProfileIntoDb(req.user?.id as string)

SendResponse(res,{
  success:true,    
  statusCode:httpStatus.OK,
  message:"user PRofile fetched successfullt",
  data:{profile}
})
})
const updateProfile=cathcAsync(async(req:Request,res:Response,next:NextFunction)=>{
const userId = req.user?.id as string
const payload =req.body;
const updatedProfile = await userService.UpdateMyProfileDb(userId,payload)
SendResponse(res,{
  success:true,
  statusCode:httpStatus.OK,
  message:"User Update successfull",
  data:{
    updatedProfile
  }
})
})




export const usercontroller ={
    regesterUser,
    getMyprofile,
    updateProfile
} 