import connectMongoDB from "./config/mongoDB.config.js";
import express from 'express'
import statusRouter from "./routes/status.router.js";
import productRouter from "./routes/product.router.js";
import ENVIRONMENT from "./config/environment.config.js";


connectMongoDB()


/* Crear nuestra primera API en express */


//Se crea la api de express
const app = express()

//Middleware que permite que nuestro servidor de express PUEDA RECIBIR JSON
app.use(express.json())

app.use('/api/status', statusRouter)
app.use('/api/products', productRouter)



app.listen(
    ENVIRONMENT.PORT,
    () => {
        console.log(`Aplicacion escuchando exitosamente en el puerto ${PORT}`)
    }
)