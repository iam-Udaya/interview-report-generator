import express from "express"
import authController from "../controllers/auth.controller.js"
import authMiddleware from "../middlewares/auth.middleware.js"

const authRouter = express.Router()

authRouter.post('/register',authController.register)
authRouter.post('/login',authController.login)
authRouter.get('/logout',authController.logout)
authRouter.get('/get-me',authMiddleware.authUser,authController.getMe)

export default authRouter