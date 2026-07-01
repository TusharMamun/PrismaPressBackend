export interface RegesterType{
name:string,
email:string,
password:string,
profilePhoto?:string
bio?:string
}



export type Tmeta={
page:number,
limit:number,
total:number
}


export type TResponse<T>={
success:boolean,
statusCode:number,
message:string,
data:T,
meta?:Tmeta
}