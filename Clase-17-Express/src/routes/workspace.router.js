

import express from 'express'
import authMiddleware from '../middlewares/auth.middleware.js'
import { crearMembresia } from '../repository/membresia.repository.js'
import { crearEspacio } from '../repository/espacioTrabajo.repository.js'
import { validarStringRequerido } from '../utils/validation.utils.js'

const workspaceRouter = new express.Router()

//A nivel de enrutador
workspaceRouter.use(authMiddleware)



workspaceRouter.post(
    '/',
    async function (request, response) {
        try {
            const { title, description } = request.body || {};

            if (!validarStringRequerido(title)) {
                return response.status(400).json({
                    ok: false,
                    message: "El campo title es requerido"
                });
            }
            
            const espacioCreado = await crearEspacio(
                title.trim(),
                description
            );
            
            await crearMembresia(
                "dueño",
                request.user.id,
                espacioCreado._id
            );

            return response.status(201).json({
                ok: true,
                message: "Espacio de trabajo creado correctamente",
                data: {
                    espacio: espacioCreado
                }
            });
        } catch (error) {
            console.log("ERROR AL CREAR ESPACIO DE TRABAJO", error);
            return response.status(500).json({
                ok: false,
                message: "Error interno del servidor"
            });
        }
    }
)

export default workspaceRouter