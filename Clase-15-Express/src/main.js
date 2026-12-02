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

/* 
Crear una ruta llamda /api/auth
/api/auth: Trabajara consultas relacionadas a la autentificacion del usuario
    POST /register : body: {email: (debe ser email y requerido), name: (requerido), password: (requerido)}
        Que hace?
            1. Validar campos del body 
            2. Validar que el usuario no exista (para eso usar el email)
            3. Crear el usuario en la db
            4. Finalizar (responder que se creo correctamente)
*/

app.listen(
    ENVIRONMENT.PORT,
    () => {
        console.log(`Aplicacion escuchando exitosamente en el puerto ${ENVIRONMENT.PORT}`)
    }
)


