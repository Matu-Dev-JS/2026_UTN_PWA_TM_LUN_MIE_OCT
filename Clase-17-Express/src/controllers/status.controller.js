/* 
    Controller de estado del servidor.
*/

class StatusController {
    ping(request, response) {
        return response.status(200).json({
            ok: true,
            message: "Pong!"
        })
    }

    getStatus(request, response) {
        return response.status(200).json({
            ok: true
        })
    }
}

const statusController = new StatusController()
export default statusController
