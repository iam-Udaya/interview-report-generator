import { useState,useRef } from "react";
import InterviewCard from "../components/InterviewCard";
import  { useInterview }  from "../hooks/useInterview.js";
import { useNavigate } from "react-router";

const Home = () => {

  const {generateReport,loading,reports} = useInterview()
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [resumeName, setResumeName] = useState("");
  const resumeInputRef = useRef();
  const navigate = useNavigate()

  const submitForm = async (e) => {
    e.preventDefault()
    const resumeFile = resumeInputRef.current.files[0];

    const data = await generateReport({resumeFile,selfDescription,jobDescription});
    navigate(`/interview/${data._id}`)
    
  }


 if(loading) {
   return(<h1>loading...</h1>)
 }

  return (
    <main className="min-h-screen bg-[#0b0d14] px-6 py-14 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <div className="mb-12 text-center">

          <h1 className="text-5xl font-bold leading-tight">
            Create Your Custom{" "}
            <span className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 bg-clip-text text-transparent">
              Interview Plan
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Let our AI analyze the job requirements and your unique profile to
            build a winning strategy.
          </p>

        </div>

        {/* Form */}

        <form onSubmit={submitForm}>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141821] shadow-2xl">

            <div className="grid lg:grid-cols-2">

              {/* Left Side */}

              <div className="border-r border-white/10 p-8">

                <div className="mb-6 flex items-center justify-between">

                  <div className="flex items-center gap-2">

                    <span>📁</span>

                    <h2 className="text-lg font-semibold">
                      Target Job Description
                    </h2>

                  </div>

                  <span className="rounded-full bg-pink-500/20 px-3 py-1 text-xs font-medium text-pink-400">
                    Required
                  </span>

                </div>

                <textarea
                  placeholder={`Paste the full job description here...

Example:
Senior Frontend Engineer at Google requires proficiency in React, TypeScript and large-scale system design...`}
                  className="h-[500px] w-full resize-none rounded-xl border border-white/10 bg-[#1b202c] p-5 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-pink-500"
                  onChange={(e)=> {
                    setJobDescription(e.target.value)
                  }}
                />

                <p className="mt-3 text-right text-xs text-gray-500">
                  0 / 5000 Characters
                </p>

              </div>

              {/* Right Side */}

              <div className="p-8">

                <div className="mb-6 flex items-center gap-2">

                  <span>👤</span>

                  <h2 className="text-lg font-semibold">
                    Your Profile
                  </h2>

                </div>

                {/* Resume */}

                <label className="mb-2 block text-sm font-medium">
                  Upload Resume{" "}
                  <span className="text-xs text-pink-400">
                    (Best Results)
                  </span>
                </label>

                <input
                  id="resume"
                 ref={resumeInputRef}
                 type="file"
              accept=".pdf"
                 hidden
                 onChange={(e) => {
                setResumeName(e.target.files[0]?.name || "");
                   }}
                  />

                  <p className="font-medium">
  {resumeName || "Click to upload or drag & drop"}
</p>

                <label
                  htmlFor="resume"
                  className="flex h-52 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-700 bg-[#171b24] transition hover:border-pink-500"
                >

                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#232938] text-2xl text-pink-500">
                    ⬆
                  </div>

                  <p className="font-medium">
                    Click to upload or drag & drop
                  </p>

                  <span className="mt-1 text-sm text-gray-400">
                    PDF (Max 5MB)
                  </span>

                </label>

                {/* Divider */}

                <div className="my-8 flex items-center">

                  <div className="h-px flex-1 bg-white/10"></div>

                  <span className="px-4 text-sm text-gray-500">
                    OR
                  </span>

                  <div className="h-px flex-1 bg-white/10"></div>

                </div>

                {/* Self Description */}

                <label className="mb-2 block text-sm font-medium">
                  Quick Self Description
                </label>

                <textarea
                  placeholder="Briefly describe your experience, skills, projects and achievements..."
                  onChange={(e) => {
                    setSelfDescription(e.target.value)
                  }}
                  className="h-36 w-full resize-none rounded-xl border border-white/10 bg-[#1b202c] p-4 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-pink-500"
                />

                {/* Info */}

                <div className="mt-6 flex gap-3 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4">

                  <span>ℹ️</span>

                  <p className="text-sm text-blue-200">
                    Either a <strong>Resume</strong> or a{" "}
                    <strong>Self Description</strong> is required to generate a
                    personalized interview strategy.
                  </p>

                </div>

              </div>

            </div>

              {/* Footer */}

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 bg-[#10141c] p-6 lg:flex-row">

            <p className="text-sm text-gray-400">
              AI-Powered Strategy Generation • Approx 30s
            </p>

            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-pink-600 to-fuchsia-600 px-8 py-3 font-semibold text-white shadow-lg shadow-pink-500/30 transition hover:scale-105"
            >
              ✨ Generate My Interview Strategy
            </button>

          </div>

        </div>

      </form>

 {/* Recent Interview Plans */}

<section className="mt-14">

  <h2 className="mb-2 text-4xl font-bold text-white">
    My Recent Interview Plans
  </h2>

  <p className="mb-8 text-gray-400">
    View all of your previously generated interview strategies.
  </p>

  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

    {reports.map((report) => (
  <InterviewCard
  onClick={() => {
    navigate(`/interview/${report._id}`)
  }}
    key={report._id}
    title={report.title}
    date={new Date(report.createdAt).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })}
    matchScore={report.matchScore}
  />
))}

<p className="text-white">
  Total reports: {reports.length}
</p>

  </div>

</section>

    </div>

  </main>
  );
};

export default Home;