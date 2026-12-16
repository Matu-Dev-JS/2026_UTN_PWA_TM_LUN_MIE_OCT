import connectMongoDB from "./config/mongoDB.config.js";
import express from 'express'
import statusRouter from "./routes/status.router.js";
import productRouter from "./routes/product.router.js";
import ENVIRONMENT from "./config/environment.config.js";
import authRouter from "./routes/auth.router.js";
import workspaceRouter from "./routes/workspace.router.js";
import mailerTransport from "./config/mailer.config.js";
import ServerError from "./utils/serverError.utils.js";
import cors from 'cors'

connectMongoDB()


/* Crear nuestra primera API en express */


//Se crea la api de express
const app = express()

/* Habilitamos la consulta de origen cruzado */
app.use(cors())


//Middleware que permite que nuestro servidor de express PUEDA RECIBIR JSON
app.use(express.json())

app.use('/api/status', statusRouter)
app.use('/api/products', productRouter)
app.use('/api/auth', authRouter)
app.use('/api/workspace', workspaceRouter)


/* 
Este middleware activara si algun endopoint lanza un error
*/
app.use(
    (error, request, response, next) => {

        if(error instanceof ServerError){
            console.log("error esperable")
            response.status(error.status).json(
                {
                    ok: false,
                    message: error.message
                }
            )
        }
        else{
            console.log("Error inesperado")
            console.log('[SERVER ERROR]:', error.message)
            response.status(500).json(
                {
                    ok: false,
                    message: 'Error interno del servidor'
                }
            )
        }
    }
)



app.listen(
    ENVIRONMENT.PORT,
    () => {
        console.log(`Aplicacion escuchando exitosamente en el puerto ${ENVIRONMENT.PORT}`)
    }
)


/* 
EN las aplicaciones existen 2 tipos de error

Los errores esperables
    Tenemos codigos de status
        EJ:
            No se encuentra cierto recurso 404
            No se esta autorizado 401
            Consultaste muchas veces 429
            El servidor no se pudo conectar con otro servicio 503

Los errores inesperados
    NO hay codigo de status, porque justamente NO fueron previstos
        EJ:
            Un error de tipeo
            Un env mal cargado
            Una funcion asincrona mal manejada
            
*/