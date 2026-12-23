/* 
Leer las variables de entorno, guardarlas y exportarlas para todo el proyecto
*/



import dotenv from 'dotenv'

//leer variables de entorno y se cargan en process.env
dotenv.configDotenv()

//Guardamos en un objeto comun los valores de las variables de entorno
const ENVIRONMENT = {
    MONGO_DB_URL: process.env.MONGO_DB_URL,
    MONGO_DB_NAME: process.env.MONGO_DB_NAME,
    PORT: process.env.PORT,
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
    GMAIL_PASSWORD: process.env.GMAIL_PASSWORD,
    GMAIL_USERNAME: process.env.GMAIL_USERNAME,
    URL_BACKEND: process.env.URL_BACKEND,
    URL_FRONTEND: process.env.URL_FRONTEND
}




export default ENVIRONMENT