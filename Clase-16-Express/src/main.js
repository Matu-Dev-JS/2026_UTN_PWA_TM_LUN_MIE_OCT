import connectMongoDB from "./config/mongoDB.config.js";
import express from 'express'
import statusRouter from "./routes/status.router.js";
import productRouter from "./routes/product.router.js";
import ENVIRONMENT from "./config/environment.config.js";
import authRouter from "./routes/auth.router.js";
import workspaceRouter from "./routes/workspace.router.js";
import mailerTransport from "./config/mailer.config.js";


connectMongoDB()


/* Crear nuestra primera API en express */


//Se crea la api de express
const app = express()

//Middleware que permite que nuestro servidor de express PUEDA RECIBIR JSON
app.use(express.json())

app.use('/api/status', statusRouter)
app.use('/api/products', productRouter)
app.use('/api/auth', authRouter)
app.use('/api/workspace', workspaceRouter)

app.listen(
    ENVIRONMENT.PORT,
    () => {
        console.log(`Aplicacion escuchando exitosamente en el puerto ${ENVIRONMENT.PORT}`)
    }
)


/* 
Crear un enrutador de workspaceRouter para las consultas de /api/workspace

Crear un endopoint POST /api/workspace dentro del enrutador para crear un espacio de trabajo, para hacer esta operacion el usuario DEBE ESTAR AUTENTIFICADO
Recibe por body: {title, description}
Debe crear validar que haya titulo
Debe crear un espacio de trabajo en la DB
Debe crear una membresia con rol "dueño" al id del usuario que emitio la consulta  
PROTIP: Recuerden que pueden acceder a info de sesion mediante request.user (consologuenlo para ver en que formato viene)
*/

/* mailerTransport.sendMail(
    {
        to: 'mati.dev.gimenez@gmail.com',
        from: ENVIRONMENT.GMAIL_USERNAME,
        subject: "Mail prueba",
        html: `
            <h1>Correo de prueba</h1>
            <p>Hola a todos desde node.js</p>
        `
    }
) */