import express from 'express'
import authMiddleware from '../middlewares/auth.middleware.js'
import workspaceController from '../controllers/workspace.controller.js'

const workspaceRouter = express.Router()

//A nivel de enrutador
workspaceRouter.use(authMiddleware)

// POST /api/workspace
workspaceRouter.post(
    '/',
    workspaceController.crearEspacio
)

export default workspaceRouter
