import { Response } from "express"
import { TResponse } from "../modules/user/user.interface"

export const SendResponse=<T>(res:Response,data:TResponse<T>)=>{
res.status(data.statusCode).json({
success:data.success,
StatusCode:data.statusCode,
message:data.message,
data:data.data,
metaData:data.meta
})
}