import { PDFParse } from "pdf-parse";
// import invokeGeminiAi from "./src/services/ai.service.js";
import {generateInterviewReport,generateResumePdf} from "../services/ai.service.js"
import interviewReportModel from "../models/interviewReport.model.js"
import { int } from "zod"

const generateInterviewReportController = async (req,res) =>{
  try{
    const parser = new PDFParse({
      data: Uint8Array.from(req.file.buffer),
       });   

    const resumeContent = await parser.getText();  
    const {selfDescription,jobDescription} = req.body
    const userId = req.user.id

    const interviewReportByAI = await generateInterviewReport({
        selfDescription,
        jobDescription, 
        resume:resumeContent.text
    })

    const interviewReport = await interviewReportModel.create({
        resume: resumeContent.text,
        user:userId,
        jobDescription, 
        selfDescription,
        ...interviewReportByAI
    })

    res.status(201).json({
        message:"Interview Report Generated Successfully",
        interviewReport
    })
 } catch(e) {
    console.log("Error in generating interview report:",e);
    return res.status(500).json({
        message:"Error in generating interview report",
        error:e.message
    })
 }
}

const getInterviewReportByIdController = async (req,res) => {

    const {interviewId} = req.params
    const userId = req.user.id

    const interviewReport = await interviewReportModel.findOne({
        _id:interviewId,
        user: userId
    })

    if(!interviewReport) {
        return res.status(404).json({
            message: "Interview Report not found"
        })
    }

    res.status(200).json({
        message: "Interview Report fetched successfully",
        interviewReport
    })
}

const getAllInterviewReportController = async (req,res) => {

    const userId = req.user.id

    const interviewReports = await interviewReportModel.find({
        user:userId
    }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    if(!interviewReports || interviewReports.length === 0) {
        return res.status(404).json({
            message: "No Interview Reports found"
        })
    }

    res.status(200).json({
        message: "Interview Reports fetched successfully",
        interviewReports
    })
}

const generateResumePdfController = async (req,res) => {
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findById(interviewId)

    if(!interviewReport) {
        return res.status(404).json({
            message: "Interview Report not found"
        })
    }

    const {resume,jobDescription,selfDescription} = interviewReport

    const pdfBuffer = await generateResumePdf({resume,selfDescription,jobDescription})

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewId}.pdf`
    })

    res.send(pdfBuffer)
}

export default {generateInterviewReportController,getInterviewReportByIdController,getAllInterviewReportController,generateResumePdfController}