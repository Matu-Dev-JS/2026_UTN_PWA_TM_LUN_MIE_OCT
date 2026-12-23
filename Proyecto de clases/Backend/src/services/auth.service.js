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
import { construirCorreoDeRecuperacion } from "../templates/resetPassword.template.js"

/* Logo de Slack (PNG) que se incrusta en el correo como imagen inline */
const SLACK_LOGO = readFileSync(new URL('../assets/slack-logo.png', import.meta.url))

/* Tiempo de vida del enlace de recuperacion de contraseña */
const EXPIRACION_TOKEN_RECUPERACION = '15m'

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

    /*
    El secreto del token de recuperacion incluye la contraseña hasheada actual
    del usuario. Asi, cuando la contraseña cambia, los tokens emitidos antes
    dejan de ser validos automaticamente (el enlace es de un solo uso).
    */
    obtenerSecretoDeRecuperacion(usuario) {
        return `${ENVIRONMENT.JWT_SECRET_KEY}:${usuario.password}`
    }

    /* Genera un token de recuperacion firmado, con vencimiento de 15 minutos */
    generarTokenDeRecuperacion(usuario) {
        return jwt.sign(
            {
                email: usuario.email,
                id: usuario._id,
                proposito: 'recuperacion_password'
            },
            this.obtenerSecretoDeRecuperacion(usuario),
            {
                expiresIn: EXPIRACION_TOKEN_RECUPERACION
            }
        )
    }

    /* Genera el token y envia el correo electronico con el enlace de recuperacion */
    async enviarCorreoDeRecuperacion(usuario) {
        const token_de_recuperacion = this.generarTokenDeRecuperacion(usuario)
        /* El enlace lleva al frontend, que se encarga de consumir la API de recuperacion */
        const enlace_de_recuperacion = `${ENVIRONMENT.URL_FRONTEND}/reset-password/${token_de_recuperacion}`

        const { subject, html, text } = construirCorreoDeRecuperacion({
            nombre: usuario.nombre,
            email: usuario.email,
            enlace: enlace_de_recuperacion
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

        return token_de_recuperacion
    }
}

const authService = new AuthService()
export default authService
