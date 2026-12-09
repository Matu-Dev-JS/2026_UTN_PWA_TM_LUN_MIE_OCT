import express from 'express'
import ServerError from '../utils/serverError.utils.js'



const statusRouter = express.Router()

statusRouter.get(
    '/ping', // GET /api/status/ping
    (request, response) => {

        /* const numero_aleatorio = Math.random()
        
        if(numero_aleatorio > 0.5){
            throw new ServerError("No ganaste, mala suerte", 492)
        } */
        /* pepe */
        response.send(
            {
                ok: true,
                message: "Pong!"
            }
        )
    }
)


statusRouter.get(
    '/',
    (request, response) => {
    
        response.send(
            {
                ok: true,
            }
        )
    }
)


export default statusRouter