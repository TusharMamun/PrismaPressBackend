import { app } from "./app"
import config from "./config";
import { prisma } from "./lib/prisma";
import "dotenv/config";
const PORT =config.port
async function main(){
    try {
        await prisma.$connect();
        console.log("connection is cuccess full")
        app.listen(PORT,()=>{
            console.log(`servier is running on port ${PORT}`)
        })
    } catch (error) {

        console.log("Error Starting The server:" ,error)
                await prisma.$disconnect();
    process.exit(1)
    }
}
main()