import { NextFunction, Request, Response } from "express";
import { cathcAsync } from "../../util/chachAsyncFn";
import { authService } from "./auth.service";
import { SendResponse } from "../../util/sendResponsFn";
import httpStatus from 'http-status'
const logingUser=cathcAsync(async(req:Request,res:Response,next:NextFunction)=>{
const payload = req.body;
const {accesToken,refreshToken} =await authService.loginUser(payload)
res.cookie('accessToken',accesToken,
    {
        httpOnly:true,
        secure:false,
        sameSite:"none",
        maxAge: 1000 * 60 * 60 * 24 * 7
    }
)
res.cookie('resfrshToken',refreshToken,{
    httpOnly:true,
    secure:false,
    sameSite:'none',
    maxAge:1000 * 60 * 60 * 24 * 7
})


SendResponse(res,{
    success:true,
    statusCode:httpStatus.OK,
    message:"Login SuccessFull",
    data:{
        accesToken,refreshToken
    }
})
})
export const authController={
    logingUser
}