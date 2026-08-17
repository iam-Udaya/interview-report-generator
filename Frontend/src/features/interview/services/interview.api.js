import axios from "axios"

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
})

export const generateInterviewReport = async ({resumeFile, selfDescription, jobDescription}) => {
    try {

       const formData = new FormData()

       formData.append("jobDescription",jobDescription)
       formData.append("selfDescription",selfDescription)
       formData.append("resume",resumeFile)

        const response = await api.post('/api/interview',formData,{
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })

        return response.data
        
    } catch(e) {
        console.log("Error in generating interview report:",e);
        throw new Error("Error in generating interview report")
    }
}

export const getInterviewReportById = async (interviewId) => {
    try{
        const response = await api.get(`/api/interview/report/${interviewId}`)

        return response.data
    } catch(e) {
        console.log("Error in fetching interview report by id:",e);
        throw new Error("Error in fetching interview report by id")
    }
}

export const getAllInterviewReport = async () => {
    try {
        const response = await api.get('/api/interview')

        return response.data
    } catch(e) {
        console.log("Error in fetching all interview reports:",e);
        throw new Error("Error in fetching all interview reports")
    }
}

export const generateResumePdf = async(interviewId) => {
  try {
    const response = await api.post(`/api/interview/resume/pdf/${interviewId}`,null,{responseType: "blob"})
    return response.data;
  } catch (e) {
    console.log("Error in generating resume pdf:", e);
    throw new Error("Error in generating resume pdf");
  }
}