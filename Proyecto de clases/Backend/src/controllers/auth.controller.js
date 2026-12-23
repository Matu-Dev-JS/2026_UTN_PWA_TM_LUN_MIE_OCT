/* 
    La capa de controller es la capa de la API donde se manejan la recepcion y envio de datos
    Basicamente es la funcion que asociamos al endpoint de express

    Sintaxis: 
        randomRouter.get('/', authMiddleware, authController.randomGet)
*/

import ENVIRONMENT from "../config/environment.config.js"
import { actualizarUsuarioPorId, buscarUsuarioPorEmail, buscarUsuarioPorId, crearUsuario } from "../repository/user.repository.js"
import authService from "../services/auth.service.js"
import ServerError from "../utils/serverError.utils.js"
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { validarEmail, validarObjectId, validarStringRequerido } from "../utils/validation.utils.js"

class AuthController {
    async register(request, response) {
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

        const usuarioExistente = await buscarUsuarioPorEmail(email)

        if (usuarioExistente) {
            throw new ServerError("Ya existe un usuario con ese email", 409)
        }

        const contraseniaEncriptada = await bcrypt.hash(password, 12)

        const usuarioCreado = await crearUsuario(name, email, contraseniaEncriptada)

        await authService.enviarCorreoDeVerificacion(usuarioCreado)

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

    async login(request, response) {
        const { email, password } = request.body || {}

        if (!validarStringRequerido(email)) {
            throw new ServerError("El campo email es requerido", 400)
        }
        if (!validarEmail(email)) {
            throw new ServerError("El campo email debe tener un formato valido", 400)
        }
        if (!validarStringRequerido(password)) {
            throw new ServerError("El campo password es requerido", 400)
        }

        const usuario = await buscarUsuarioPorEmail(email)
        if (!usuario) {
            throw new ServerError("Mail o contraseña incorrecta", 401)
        }

        if(!usuario.email_verificado){
            throw new ServerError('Cuenta no verificada, verifica tu correo electronico', 403)
        }

        const esLaContraseniaCorrecta = await bcrypt.compare(password, usuario.password)
        if (!esLaContraseniaCorrecta) {
            throw new ServerError("Mail o contraseña incorrecta", 401)
        }

        /* Estos datos se guardaran en la credencial de acceso, IMPORTANTE NO COLOCAR DATOS SENSIBLES */
        const datos_sesion = {
            email: usuario.email,
            nombre: usuario.nombre,
            fecha_creacion: usuario.fecha_creacion,
            id: usuario._id
        }

        /* 
        Firmar un jsonwebtoken
        un JSONWEBTOKEN es un objeto de JS pasado a JSON y luego pasado a base64, a su vez este token estara firmado por medio de una clave encriptada, osea que info esta "publica" pero la gracia es que esta FIRMADA, es decir que podemos verificar su autoria

        .sign recibe: 
            1. contenido (un objeto de JS con los datos a guardar en sesion)
            2. clave
        */
        const access_token = jwt.sign(
            datos_sesion,
            ENVIRONMENT.JWT_SECRET_KEY
        )

        return response.status(200).json({
            ok: true,
            message: "Sesion iniciada con exito",
            data: {
                access_token
            }
        })
    }

    /* 
    GET /api/auth/verify-email/:verification_token

    request.params va a tener el sig formato {verification_token: string}

    1. Verificar que el token sea valido
    2. Tomar el id del token o el email y buscar al usuario en la DB (sino existe es error)
    3. Verificar que el usuario no tenga ya su cuenta verificada (sino error de ya verificado)
    4. Modificar la propiedad email_verificado a true y responder con exito
    */
    async verifyEmail(request, response) {
        const { verification_token } = request.params;

        let datos_token;

        try {
            datos_token = jwt.verify(
                verification_token,
                ENVIRONMENT.JWT_SECRET_KEY
            );
        } catch (error) {
            if (
                error instanceof jwt.JsonWebTokenError ||
                error instanceof jwt.TokenExpiredError ||
                error instanceof jwt.NotBeforeError
            ) {
                throw new ServerError("Token de verificación inválido", 401)
            }
            throw error
        }

        const usuario = await buscarUsuarioPorId(datos_token.id);

        if (!usuario) {
            throw new ServerError("Usuario no encontrado", 404)
        }

        if (usuario.email_verificado) {
            throw new ServerError("El email ya fue verificado", 409)
        }

        await actualizarUsuarioPorId(usuario._id, {
            email_verificado: true
        });

        return response.status(200).json({
            ok: true,
            message: "Email verificado correctamente"
        });
    }

    /* 
    POST /api/auth/resend-verification-email
    body: {email}

    1. Validar que el email este presente y tenga formato valido
    2. Buscar al usuario por email
    3. Si el usuario existe y todavia no verifico su email:
        - Generar un nuevo token de verificacion y reenviar el correo
    4. Responder SIEMPRE con el mismo mensaje generico para no revelar
        si el email existe o si la cuenta ya estaba verificada
    */
    async resendVerificationEmail(request, response) {
        const { email } = request.body || {}

        if (!validarStringRequerido(email)) {
            throw new ServerError('El campo email es requerido', 400)
        }
        if (!validarEmail(email)) {
            throw new ServerError("El campo email debe tener un formato valido", 400)
        }

        const MENSAJE_GENERICO = "Te enviaremos un correo electronico con los pasos para verificar tu cuenta"

        const usuario = await buscarUsuarioPorEmail(email)

        if (usuario && !usuario.email_verificado) {
            await authService.enviarCorreoDeVerificacion(usuario)
        }

        return response.status(200).json({
            ok: true,
            message: MENSAJE_GENERICO
        })
    }

    /* 
    POST /api/auth/forgot-password
    body: {email}

    1. Validar que el email este presente y tenga formato valido
    2. Buscar al usuario por email
    3. Si el usuario existe:
        - Generar un token de recuperacion y enviar el correo con el enlace al frontend
    4. Responder SIEMPRE con el mismo mensaje generico para no revelar
        si el email existe o no
    */
    async forgotPassword(request, response) {
        const { email } = request.body || {}

        if (!validarStringRequerido(email)) {
            throw new ServerError('El campo email es requerido', 400)
        }
        if (!validarEmail(email)) {
            throw new ServerError("El campo email debe tener un formato valido", 400)
        }

        const MENSAJE_GENERICO = "Si el correo está registrado, te enviaremos las instrucciones para restablecer tu contraseña."

        const usuario = await buscarUsuarioPorEmail(email.trim())

        if (usuario) {
            await authService.enviarCorreoDeRecuperacion(usuario)
        }

        return response.status(200).json({
            ok: true,
            message: MENSAJE_GENERICO
        })
    }

    /* 
    POST /api/auth/reset-password/:reset_token
    body: {password}

    1. Validar que la nueva contraseña este presente y tenga un minimo de caracteres
    2. Leer el id del usuario desde el token (sin confiar todavia en el)
    3. Buscar al usuario en la DB
    4. Verificar la firma y el vencimiento del token con el secreto de recuperacion
    5. Hashear la nueva contraseña y actualizarla en la DB
    6. Responder con exito (el frontend redirige al login despues de 3 segundos)
    */
    async resetPassword(request, response) {
        const { reset_token } = request.params
        const { password } = request.body || {}

        if (!validarStringRequerido(password)) {
            throw new ServerError('El campo password es requerido', 400)
        }
        if (password.length < 8) {
            throw new ServerError('La contraseña debe tener al menos 8 caracteres', 400)
        }

        const datos_decodificados = jwt.decode(reset_token)

        if (
            !datos_decodificados ||
            typeof datos_decodificados !== 'object' ||
            !datos_decodificados.id ||
            !validarObjectId(datos_decodificados.id)
        ) {
            throw new ServerError("Token de recuperación inválido o expirado", 401)
        }

        const usuario = await buscarUsuarioPorId(datos_decodificados.id)

        if (!usuario) {
            throw new ServerError("Token de recuperación inválido o expirado", 401)
        }

        let datos_token

        try {
            datos_token = jwt.verify(
                reset_token,
                authService.obtenerSecretoDeRecuperacion(usuario)
            )
        } catch (error) {
            if (
                error instanceof jwt.JsonWebTokenError ||
                error instanceof jwt.TokenExpiredError ||
                error instanceof jwt.NotBeforeError
            ) {
                throw new ServerError("Token de recuperación inválido o expirado", 401)
            }
            throw error
        }

        if (datos_token.proposito !== 'recuperacion_password') {
            throw new ServerError("Token de recuperación inválido o expirado", 401)
        }

        const contraseniaEncriptada = await bcrypt.hash(password, 12)

        await actualizarUsuarioPorId(usuario._id, {
            password: contraseniaEncriptada
        })

        return response.status(200).json({
            ok: true,
            message: "Contraseña actualizada correctamente. Redirigiendo al inicio de sesión..."
        })
    }
}

const authController = new AuthController()
export default authController
