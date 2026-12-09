/* 
    La capa de controller es la capa de la API donde se manejan la recepcion y envio de datos
    Basicamente es la funcion que asociamos al endpoint de express

    Sintaxis: 
        randomRouter.get('/', authMiddleware, authController.randomGet)
*/

import ENVIRONMENT from "../config/environment.config.js"
import mailerTransport from "../config/mailer.config.js"
import { buscarUsuarioPorEmail, crearUsuario } from "../repository/user.repository.js"
import ServerError from "../utils/serverError.utils.js"
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { validarEmail, validarStringRequerido } from "../utils/validation.utils.js"

class AuthController {
    async register (request, response) {
    
            const { name, email, password } = request.body || {}
    
            if (!validarStringRequerido(email)) {
                throw new ServerError('El campo email es requerido', 400)
            }
            if (!validarEmail(email)) {
                throw new ServerError("El campo email debe tener un formato valido", 400)
            }
            if (!validarStringRequerido(name)) {
                throw new ServerError("El campo name es requerido", 400)
            }
            if (!validarStringRequerido(password)) {
                throw new ServerError("El campo password es requerido", 400)
            }
    
            const emailNormalizado = email.trim().toLowerCase()
    
            const usuarioExistente = await buscarUsuarioPorEmail(emailNormalizado)
    
            if (usuarioExistente) {
                throw new ServerError("Ya existe un usuario con ese email", 409)
            }
    
            const contraseniaEncriptada = await bcrypt.hash(password, 12)
    
            const usuarioCreado = await crearUsuario(name, email, contraseniaEncriptada)
    
            const token_de_verificacion = jwt.sign(
                {
                    email: email,
                    id: usuarioCreado._id
                },
                ENVIRONMENT.JWT_SECRET_KEY
            )
    
            await mailerTransport.sendMail({
                to: email,
                from: ENVIRONMENT.GMAIL_USERNAME,
                subject: 'Verifica tu correo electronico',
                html: `
                    <h1>Verifica tu correo electronico</h1>
                    <a href='${ENVIRONMENT.URL_BACKEND}/api/auth/verify-email/${token_de_verificacion}'>Click aqui</a>
                `
            })
    
            return response.status(201).json({
                ok: true,
                message: "Usuario creado correctamente",
                data: {
                    user_created: {
                        id: usuarioCreado._id,
                        nombre: usuarioCreado.nombre,
                        email: usuarioCreado.email
                    },
                    id_created: usuarioCreado._id
                }
            })
    
    }

    
}

const authController = new AuthController()
export default authController