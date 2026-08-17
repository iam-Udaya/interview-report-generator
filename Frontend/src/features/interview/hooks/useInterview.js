import { useContext, useEffect } from "react";
import { interviewContext } from "../interview.context.jsx";
import {generateInterviewReport,getInterviewReportById,getAllInterviewReport,generateResumePdf} from "../services/interview.api.js"
import { useParams } from "react-router";


export const useInterview = () => {
    
    const context = useContext(interviewContext);
    const {loading,setLoading,report,setReport,reports,setReports} = context
    const {interviewId} = useParams()

  const generateReport = async ({resumeFile,selfDescription,jobDescription}) => {
      let data = null;
     try {
        setLoading(true);
        data = await generateInterviewReport({resumeFile,selfDescription,jobDescription})
        setReport(data.interviewReport)
     } catch (error) {
        console.error("Error generating interview report:", error);
     } finally {
        setLoading(false);
     }

     return data.interviewReport;
  }

  const getReport = async (interviewId) => {
      let data = null;
    try {
        setLoading(true);
        data = await getInterviewReportById(interviewId);
        setReport(data.interviewReport);
        return data.interviewReport;
    } catch (error) {
        console.error("Error fetching interview report:", error);
    } finally {
        setLoading(false);
    }
  };

  const getReports = async () => {
      let data = null;
    try {
        setLoading(true);
        data = await getAllInterviewReport();
        setReports(data.interviewReports);
        return data.interviewReports;
    } catch (error) {
        console.error("Error fetching interview reports:", error);
    } finally {
        setLoading(false);
    }
    return data.interviewReports;
  };

  const getResumePdf = async (interviewId) => {
    let response = null;
    try {
        setLoading(true);
        response = await generateResumePdf(interviewId);
        const url = window.URL.createObjectURL(new Blob([response], { type: 'application/pdf' }));
        const link = document.createElement('a');
        link.href = url; 
        link.setAttribute('download', `resume_${interviewId}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.remove();
    } catch (error) {
        console.error("Error generating resume PDF:", error);
    } finally {
        setLoading(false);
    }   

  }

  useEffect(()=> {
    
    if(interviewId) {
        getReport(interviewId)
    } else {
        getReports();
    }

  },[interviewId])

  return { generateReport, getReport, getReports, loading, report, reports, getResumePdf };

}

