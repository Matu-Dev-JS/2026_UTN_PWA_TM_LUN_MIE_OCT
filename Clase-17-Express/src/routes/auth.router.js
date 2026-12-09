import express from "express"
import { actualizarUsuarioPorId, buscarUsuarioPorEmail, buscarUsuarioPorId, crearUsuario } from "../repository/user.repository.js"
import { validarEmail, validarStringRequerido } from "../utils/validation.utils.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import ENVIRONMENT from "../config/environment.config.js"
import mailerTransport from "../config/mailer.config.js"


const authRouter = express.Router()

// POST /api/auth/register
authRouter.post(
    "/register",
    async function (request, response) {
        try {
            const { name, email, password } = request.body || {}

            // 1. Validar campos del body
            if (!validarStringRequerido(email)) {
                return response.status(400).json({
                    ok: false,
                    message: "El campo email es requerido"
                })
            }
            if (!validarEmail(email)) {
                return response.status(400).json({
                    ok: false,
                    message: "El campo email debe tener un formato valido"
                })
            }
            if (!validarStringRequerido(name)) {
                return response.status(400).json({
                    ok: false,
                    message: "El campo name es requerido"
                })
            }
            if (!validarStringRequerido(password)) {
                return response.status(400).json({
                    ok: false,
                    message: "El campo password es requerido"
                })
            }
            const emailNormalizado = email.trim().toLowerCase()
            const nombreNormalizado = name.trim()

            // 2. Validar que el usuario no exista (para eso usar el email)
            const usuarioExistente = await buscarUsuarioPorEmail(emailNormalizado)

            if (usuarioExistente) {
                return response.status(409).json({
                    ok: false,
                    message: "Ya existe un usuario con ese email"
                })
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
        } catch (error) {
            console.log("ERROR AL REGISTRAR USUARIO", error)
            return response.status(500).json({
                ok: false,
                message: "Error interno del servidor",
                error: error.message
            })
        }
    })

//POST /api/auth/login
//body: {email, password}
/* 
Verificar email
Verificar password
Buscar por email al usuario
Comparar la password con el hash guardado en DB
*/

authRouter.post(
    '/login',
    async function (request, response) {
        const { email, password } = request.body || {}

        if (!validarStringRequerido(email)) {
            return response.status(400).json({
                ok: false,
                message: "El campo email es requerido"
            })
        }
        if (!validarEmail(email)) {
            return response.status(400).json({
                ok: false,
                message: "El campo email debe tener un formato valido"
            })
        }
        if (!validarStringRequerido(password)) {
            return response.status(400).json({
                ok: false,
                message: "El campo password es requerido"
            })
        }

        const usuario = await buscarUsuarioPorEmail(email)
        if (!usuario) {
            return response.status(401).json(
                {
                    ok: false,
                    message: "Mail o contraseña incorrecta"
                    //message: "Usuario no encontrado"
                }
            )
        }

        const esLaContraseniaCorrecta = await bcrypt.compare(password, usuario.password)

        if (!esLaContraseniaCorrecta) {
            return response.status(401).json(
                {
                    ok: false,
                    message: "Mail o contraseña incorrecta"
                }
            )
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

        .sing recibe: 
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
)



/* 
GET /api/auth/verify-email/:verification_token

request.params va a tener el sig formato {verification_token: string}

1. Verificar que el token sea valido
2. Tomar el id del token o el email y buscar al usuario en la DB (sino existe es error)
3. Verificar que el usuario no tenga ya su cuenta verificada (sino error de ya verificado)
4. Modificar la propiedad email_verificado a true y responder con exito
*/

authRouter.get(
    "/verify-email/:verification_token",
    async function (request, response) {
        try {
            const { verification_token } = request.params;

            const datos_token = jwt.verify(
                verification_token,
                ENVIRONMENT.JWT_SECRET_KEY
            );

            const usuario = await buscarUsuarioPorId(datos_token.id);

            if (!usuario) {
                return response.status(404).json({
                    ok: false,
                    message: "Usuario no encontrado"
                });
            }

            if (usuario.email_verificado) {
                return response.status(409).json({
                    ok: false,
                    message: "El email ya fue verificado"
                });
            }

            await actualizarUsuarioPorId(usuario._id, {
                email_verificado: true
            });

            return response.status(200).json({
                ok: true,
                message: "Email verificado correctamente"
            });
        } catch (error) {
            console.log("ERROR AL VERIFICAR EMAIL", error);
            if (
                error instanceof jwt.JsonWebTokenError ||
                error instanceof jwt.TokenExpiredError ||
                error instanceof jwt.NotBeforeError
            ) {
                return response.status(401).json({
                    ok: false,
                    message: "Token de verificación inválido"
                });
            }
            return response.status(500).json({
                ok: false,
                message: "Error interno del servidor"
            });
        }
    }
);

export default authRouter