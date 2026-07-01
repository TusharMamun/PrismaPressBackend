import bcrypt from "bcryptjs"
import { prisma } from "../../lib/prisma"
import config from "../../config"
import { RegesterType } from "./user.interface"
import { JwtPayload } from "jsonwebtoken"


//regestraion or creat user wiht database 
const regesterUserIntoDb=async(payload:RegesterType)=>{
      const {name,email,password,profilePhoto,bio} = payload
 const isUsrExist = await  prisma.user.findUnique({
    where:{email}
 })
 if(isUsrExist){
    throw new Error("usr alrady exist")
 }
 const hashPassword =await bcrypt.hash(password,Number(config.bcrypt_salt_round))
 const createdUser = await prisma.user.create({
    data:{
        name,
        email,
        password:hashPassword,
        profile:{
          create:{
            profilePhoto,
            bio
          }
        }
    },

 })
// await prisma.profile.create({
//     data:{
//         userId:createdUser.id,
//    profilePhoto,
//    bio
//     }
//  })
const user = await prisma.user.findUnique({
    where:{
        id:createdUser.id,
        email:createdUser.email || email
    },
    omit:{
        password:true
    },
include:{
    profile:true
}
})
return user
}





const myProfileIntoDb=async(userId:string)=>{
const profile = await prisma.user.findUniqueOrThrow({
    where:{id:userId},
    omit:{
        password:true
    },
    include:{
        profile:true
    }

},

)
return profile
}
const UpdateMyProfileDb=async(userId:string,payload:any)=>{
const {name,email,profilePhoto,bio}=payload
const updateuserProfile=await prisma.user.update({
    where:{id:userId},
    data:{
        name,email,
        profile:{
        update:{
            profilePhoto,bio
        }
        }
    },
    omit:{password:true},
    include:{
        profile:true
    }
})
return updateuserProfile
}


export const userService = {
    regesterUserIntoDb,
    myProfileIntoDb,
    UpdateMyProfileDb
}