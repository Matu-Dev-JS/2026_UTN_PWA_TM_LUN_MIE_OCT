import express from "express"
import authController from "../controllers/auth.controller.js"

const authRouter = express.Router()

// POST /api/auth/register
authRouter.post(
    "/register",
    authController.register
)

// POST /api/auth/login
// body: {email, password}
authRouter.post(
    '/login',
    authController.login
)

// GET /api/auth/verify-email/:verification_token
authRouter.get(
    "/verify-email/:verification_token",
    authController.verifyEmail
)

// POST /api/auth/resend-verification-email
// body: {email}
authRouter.post(
    "/resend-verification-email",
    authController.resendVerificationEmail
)

export default authRouter
