/* 
    La capa de services es la capa donde se concentra la logica de negocio reutilizable
    entre distintos controllers.

    En este caso, centralizamos todo lo relacionado al envio del correo de verificacion
    de cuenta para poder reutilizarlo tanto en el registro como en el reenvio.
*/

import jwt from 'jsonwebtoken'
import ENVIRONMENT from "../config/environment.config.js"
import mailerTransport from "../config/mailer.config.js"

class AuthService {
    /* Genera un token de verificacion firmado con los datos del usuario */
    generarTokenDeVerificacion(usuario) {
        return jwt.sign(
            {
                email: usuario.email,
                id: usuario._id
            },
            ENVIRONMENT.JWT_SECRET_KEY
        )
    }

    /* Genera el token y envia el correo electronico con el enlace de verificacion */
    async enviarCorreoDeVerificacion(usuario) {
        const token_de_verificacion = this.generarTokenDeVerificacion(usuario)

        await mailerTransport.sendMail({
            to: usuario.email,
            from: ENVIRONMENT.GMAIL_USERNAME,
            subject: 'Verifica tu correo electronico',
            html: `
                <h1>Verifica tu correo electronico</h1>
                <a href='${ENVIRONMENT.URL_BACKEND}/api/auth/verify-email/${token_de_verificacion}'>Click aqui</a>
            `
        })

        return token_de_verificacion
    }
}

const authService = new AuthService()
export default authService
