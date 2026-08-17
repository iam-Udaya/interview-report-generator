import express from "express"
import authMiddleware from "../middlewares/auth.middleware.js"
import interviewController from "../controllers/interview.controller.js"
import upload from "../middlewares/file.middleware.js"


const interviewRouter = express.Router()

interviewRouter.post('/',authMiddleware.authUser,upload.single("resume"),interviewController.generateInterviewReportController)

interviewRouter.get("/report/:interviewId",authMiddleware.authUser,interviewController.getInterviewReportByIdController)

interviewRouter.get("/",authMiddleware.authUser,interviewController.getAllInterviewReportController)

interviewRouter.post("/resume/pdf/:interviewId",authMiddleware.authUser,interviewController.generateResumePdfController)

export default interviewRouter

