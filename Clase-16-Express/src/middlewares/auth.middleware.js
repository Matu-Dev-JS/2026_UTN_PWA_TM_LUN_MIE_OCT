import jwt from 'jsonwebtoken'
import ENVIRONMENT from '../config/environment.config.js'

function authMiddleware (request, response, next){
    try{
        /* 
        los tokens de acceso se suelen mandar por header de authorizacion
        */
        const authorization_header = request.headers.authorization
    
        if(!authorization_header){
            return response.status(401).json({
                ok:false,
                message: "No hay credencial de acceso"
            })
        }
    
        //authorization_header = 'Bearer jwqpnjsadsadnsaodasd.sadsadasdmas.sada'
        const access_token = authorization_header.split(' ')[1]
    
        if(!access_token){
            return response.status(401).json({
                ok:false,
                message: "No hay credencial de acceso"
            })
        }
    
    
        //Verificamos el token
        //Verificamos que la firma del token sea igual a la clave secreta de nuestro server, si son igual significa que lo emitimos nosotros
        //Si el verify falla lanza un error, nosotros manejamos eso en el catch
        const datos_sesion = jwt.verify(access_token, ENVIRONMENT.JWT_SECRET_KEY)
        
        //Guardamos los datos de sesion en la misma request
        request.user = datos_sesion

        //Te lleva al siguiente controlador
        next()
    }
    catch(error){
        if(
            error instanceof jwt.JsonWebTokenError  //Token invalido
            || 
            error instanceof jwt.TokenExpiredError //Token expirado
            || 
            error instanceof jwt.NotBeforeError //Token con fecha invalida
        ){
            return response.status(401).json({
                ok: false,
                message: 'Token invalido'
            })
        }
        else{
            return response.status(500).json({
                ok: false,
                message: 'Error interno del servidor'
            })
        }
    }
}

export default authMiddleware