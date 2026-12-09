import express from 'express'
import statusController from '../controllers/status.controller.js'

const statusRouter = express.Router()

// GET /api/status/ping
statusRouter.get(
    '/ping',
    statusController.ping
)

// GET /api/status
statusRouter.get(
    '/',
    statusController.getStatus
)

export default statusRouter
