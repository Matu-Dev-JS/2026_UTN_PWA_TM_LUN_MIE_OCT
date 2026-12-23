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

// POST /api/auth/forgot-password
// body: {email}
authRouter.post(
    "/forgot-password",
    authController.forgotPassword
)

// POST /api/auth/reset-password/:reset_token
// body: {password}
authRouter.post(
    "/reset-password/:reset_token",
    authController.resetPassword
)

export default authRouter
