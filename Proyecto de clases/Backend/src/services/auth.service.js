/* 
    La capa de services es la capa donde se concentra la logica de negocio reutilizable
    entre distintos controllers.

    En este caso, centralizamos todo lo relacionado al envio del correo de verificacion
    de cuenta para poder reutilizarlo tanto en el registro como en el reenvio.
*/

import jwt from 'jsonwebtoken'
import { readFileSync } from 'node:fs'
import ENVIRONMENT from "../config/environment.config.js"
import mailerTransport from "../config/mailer.config.js"
import { construirCorreoDeVerificacion } from "../templates/verifyEmail.template.js"

/* Logo de Slack (PNG) que se incrusta en el correo como imagen inline */
const SLACK_LOGO = readFileSync(new URL('../assets/slack-logo.png', import.meta.url))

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
        /* El enlace lleva al frontend, que se encarga de consumir la API de verificacion */
        const enlace_de_verificacion = `${ENVIRONMENT.URL_FRONTEND}/email-verified/${token_de_verificacion}`

        const { subject, html, text } = construirCorreoDeVerificacion({
            nombre: usuario.nombre,
            email: usuario.email,
            enlace: enlace_de_verificacion
        })

        await mailerTransport.sendMail({
            to: usuario.email,
            from: {
                name: 'Slack',
                address: ENVIRONMENT.GMAIL_USERNAME
            },
            subject,
            html,
            text,
            attachments: [
                {
                    filename: 'slack-logo.png',
                    content: SLACK_LOGO,
                    cid: 'slack-logo',
                    contentDisposition: 'inline'
                }
            ]
        })

        return token_de_verificacion
    }
}

const authService = new AuthService()
export default authService
