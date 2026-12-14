/* 
    Controller de espacios de trabajo.
    Los errores esperables se lanzan como ServerError y los maneja el error middleware de main.js.
*/

import { crearMembresia } from "../repository/membresia.repository.js"
import { crearEspacio as crearEspacioRepository } from "../repository/espacioTrabajo.repository.js"
import ServerError from "../utils/serverError.utils.js"
import { validarStringRequerido } from "../utils/validation.utils.js"

class WorkspaceController {
    async crearEspacio(request, response) {
        const { title, description } = request.body || {};

        if (!validarStringRequerido(title)) {
            throw new ServerError("El campo title es requerido", 400)
        }

        const espacioCreado = await crearEspacioRepository(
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
    }
}

const workspaceController = new WorkspaceController()
export default workspaceController
