import Jwt, { JwtPayload, SignOptions } from "jsonwebtoken"
//createing fuciton for creating token
const creatToken=(payload:JwtPayload,secret:string,expiresIn:SignOptions )=>{
const token = Jwt.sign(
    payload
    ,secret,
    {
        expiresIn
    } as SignOptions
)

return token
}





//vervyed Token fuciton
// veryfed token pate aobso token and secret lage 
const veryfyToken = (token:string,secret:string)=>{
try {
    const veryfyedToken =Jwt.verify(token,secret) 
    return {
        success:true,
        data:veryfyedToken
    }
} catch (error:any) {
    console.log("invalid Creadential :",error)
    throw new Error(error.message)
}
}
export const JwtUtils={
creatToken,veryfyToken
}