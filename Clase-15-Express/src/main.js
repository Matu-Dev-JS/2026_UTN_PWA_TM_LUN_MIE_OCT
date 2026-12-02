import connectMongoDB from "./config/mongoDB.config.js";
import express from 'express'
import statusRouter from "./routes/status.router.js";
import productRouter from "./routes/product.router.js";
import ENVIRONMENT from "./config/environment.config.js";
import authRouter from "./routes/auth.router.js";


connectMongoDB()


/* Crear nuestra primera API en express */


//Se crea la api de express
const app = express()

//Middleware que permite que nuestro servidor de express PUEDA RECIBIR JSON
app.use(express.json())

app.use('/api/status', statusRouter)
app.use('/api/products', productRouter)
app.use('/api/auth', authRouter)


app.listen(
    ENVIRONMENT.PORT,
    () => {
        console.log(`Aplicacion escuchando exitosamente en el puerto ${ENVIRONMENT.PORT}`)
    }
)


/* 
Nunca debemos guardar datos sensibles crudos en la DB
- nro de tarjeta
- contraseña y credenciales
- conversaciones de indole personal

En caso de que quieras guardar un dato sensible en la DB solemos usar encriptacion
Password:
    Vamos a guardar un hash de la password del usuario (No la password cruda).
*/