import mongoose from "mongoose"
import ENVIRONMENT from "./environment.config.js"


async function connectMongoDB (){
    try{
        await mongoose.connect(`${ENVIRONMENT.MONGO_DB_URL}/${ENVIRONMENT.MONGO_DB_NAME}`)
        console.log("Conexion exitosa!")
    }
    catch(error){
        console.log("Error al conectar MongoDB:", error.message)
    }
    
}

export default connectMongoDB