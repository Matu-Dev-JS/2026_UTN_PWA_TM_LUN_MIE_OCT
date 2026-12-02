import express from "express"
import { buscarUsuarioPorEmail, crearUsuario } from "../repository/user.repository.js"
import { validarEmail, validarStringRequerido } from "../utils/validation.utils.js"

const authRouter = express.Router()

// POST /api/auth/register
authRouter.post(
    "/register", 
    async function (request, response) {
    try {
        const {name, email, password} = request.body || {}
        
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

        // 3. Crear el usuario en la db
        const usuarioCreado = await crearUsuario(nombreNormalizado, emailNormalizado, password)

        // 4. Finalizar (responder que se creo correctamente)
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

export default authRouter