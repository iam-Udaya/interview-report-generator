//Generate Content API

import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import { generatePdfFromHtml } from "./pdf.service.js";

export const invokeGeminiAi = async () => {
  
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await ai.models.generateContent({
       model:"gemini-3.5-flash",
       contents:"Hello Gemini! Explain what is an Interview" 
  })
  
  console.log(response.text)

};


const generateInterviewReport = async ({jobDescription,resume,selfDescription}) => {

  const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job description"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The behavioral question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum([ "low", "medium", "high" ]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
    })).describe("List of skill gaps in the candidate's profile along with their severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("Day number of the preparation plan. Must be an integer from 1 to 7."),
        focus: z.string().describe("The main topic or skill the candidate should focus on for this day. Base it on the candidate's skill gaps, resume, and job description."),
        tasks: z.array(z.string()).describe("A list of specific and actionable tasks the candidate should complete on this day. Tasks can include studying concepts, reading documentation, watching tutorials, implementing features, solving coding problems, or practicing interview questions.")
    }))
    .length(7)
    .describe("A structured 7-day interview preparation plan. Return exactly 7 objects, one for each day from Day 1 through Day 7. The plan should be personalized according to the candidate's resume, skill gaps, technical requirements, and job description. Each day should have a clear focus and multiple actionable tasks."),
    title: z.string().describe("The title of the job for which the interview report is generated"),
})

  const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY,
  });

   const prompt = `Generate an interview report for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}
`

  const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: z.toJSONSchema(interviewReportSchema),
        }
    })

  // console.log(response.text);
  // console.log(JSON.parse(response.text));
  // console.log(JSON.stringify(response, null, 2));

    return(JSON.parse(response.text));
  
}

const generateResumePdf = async ({jobDescription,resume,selfDescription}) => {
  
   const resumePdfSchema = z.object({
        html: z.string().describe("The HTML content of the resume which can be converted to PDF using any library like puppeteer")
    })

    const prompt = `Generate resume for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}

                        the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
                        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                        The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
     
                        `
            
  const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY,
  });


    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(resumePdfSchema),
        }
    })


    const jsonContent = JSON.parse(response.text)

    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)

    return pdfBuffer
}

export {generateInterviewReport,generateResumePdf}



