 import React, { useState } from "react";
 import { useInterview } from "../hooks/useInterview";



import {
  Code2,
  MessageSquare,
  Send,
  ChevronDown,
  ChevronUp,
  Target,
  AlertTriangle,
  CheckCircle2,
  Circle,
  Clock3,
  BookOpen,
  Sparkles,
} from "lucide-react";

const Interview = () => {
  const {report,loading,getResumePdf} = useInterview()

  const [activeSection, setActiveSection] = useState("technical");
  const [openQuestions, setOpenQuestions] = useState([0]);
  
if (loading || !report) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080c12] text-white">
      <h1 className="text-lg text-gray-400">
        Loading interview report...
      </h1>
    </div>
  );
}

  const toggleQuestion = (index) => {
    setOpenQuestions((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const sections = [
    {
      id: "technical",
      label: "Technical Questions",
      icon: Code2,
    },
    {
      id: "behavioral",
      label: "Behavioral Questions",
      icon: MessageSquare,
    },
    {
      id: "roadmap",
      label: "Road Map",
      icon: Send,
    },
  ];

  const getSeverityClasses = (severity) => {
    switch (severity) {
      case "high":
        return "border-red-500/20 bg-red-500/10 text-red-400";

      case "medium":
        return "border-yellow-500/20 bg-yellow-500/10 text-yellow-400";

      case "low":
        return "border-green-500/20 bg-green-500/10 text-green-400";

      default:
        return "border-gray-700 bg-gray-800 text-gray-300";
    }
  };

  const questions =
    activeSection === "technical"
      ? report.technicalQuestions
      : report.behavioralQuestions;

 

  return (
    <div className="min-h-screen bg-[#080c12] text-white">
      {/* Main Container */}
      <div className="mx-auto flex min-h-screen max-w-[1500px] flex-col border-x border-white/5 bg-[#0b1018] lg:flex-row">
        {/* LEFT SIDEBAR */}
<aside className="flex w-full flex-col border-b border-white/5 bg-[#0c1119] lg:min-h-screen lg:w-[220px] lg:shrink-0 lg:border-b-0 lg:border-r">          <div className="p-5">
            <h1 className="mb-1 text-xl font-bold tracking-tight">
              Interview Report
            </h1>

            <p className="text-xs text-gray-500">
              {report.title}
            </p>
          </div>

          <div className="px-3 pb-4">
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
              Sections
            </p>

            <div className="flex gap-2 overflow-x-auto lg:block">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex min-w-fit items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all lg:mb-1 lg:w-full ${
                      active
                        ? "bg-pink-500/10 text-pink-400"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={17} />
                    <span>{section.label}</span>
                  </button>
                );
              })}
            </div>
          </div>


{/* DOWNLOAD RESUME */}
<div className="mt-auto p-4">
  <button
    onClick={() => getResumePdf(report._id)}
    className="flex w-full items-center justify-center gap-2 rounded-full bg-pink-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-600/20 transition-all hover:bg-pink-500 hover:shadow-pink-500/30 active:scale-[0.98]"
  >
    <Sparkles size={16} />
    <span>Download Resume</span>
  </button>
</div>

        </aside>

        {/* CENTER CONTENT */}
        <main className="min-w-0 flex-1">
          {/* Header */}
          <div className="border-b border-white/5 px-5 py-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="mb-1 text-xs font-medium uppercase tracking-widest text-pink-400">
                  AI Interview Analysis
                </p>

                <h2 className="text-xl font-bold sm:text-2xl">
                  {activeSection === "technical" &&
                    "Technical Questions"}

                  {activeSection === "behavioral" &&
                    "Behavioral Questions"}

                  {activeSection === "roadmap" &&
                    "Preparation Road Map"}
                </h2>
              </div>

              {activeSection !== "roadmap" && (
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-400">
                  {questions.length} Questions
                </div>
              )}

              {activeSection === "roadmap" && (
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-400">
                  7-day plan
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="px-5 py-6 sm:px-8">
            {/* QUESTIONS */}
            {(activeSection === "technical" ||
              activeSection === "behavioral") && (
              <div className="space-y-4">
                {questions.map((item, index) => {
                  const isOpen = openQuestions.includes(index);

                  return (
                    <div
                      key={index}
                      className="overflow-hidden rounded-xl border border-white/5 bg-[#111722] transition-all"
                    >
                      {/* Question */}
                      <button
                        onClick={() => toggleQuestion(index)}
                        className="flex w-full items-start gap-3 px-4 py-4 text-left hover:bg-white/[0.02] sm:px-5"
                      >
                        <span className="mt-0.5 shrink-0 rounded-md bg-pink-500/10 px-2 py-1 text-[11px] font-bold text-pink-400">
                          Q{index + 1}
                        </span>

                        <span className="flex-1 text-sm font-semibold leading-6 text-gray-100 sm:text-[15px]">
                          {item.question}
                        </span>

                        {isOpen ? (
                          <ChevronUp
                            size={18}
                            className="mt-1 shrink-0 text-pink-400"
                          />
                        ) : (
                          <ChevronDown
                            size={18}
                            className="mt-1 shrink-0 text-gray-500"
                          />
                        )}
                      </button>

                      {/* Answer */}
                      {isOpen && (
                        <div className="border-t border-white/5 px-4 pb-5 pt-4 sm:px-5">
                          <div className="mb-4">
                            <div className="mb-2 flex items-center gap-2">
                              <Target
                                size={14}
                                className="text-purple-400"
                              />

                              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
                                Intention
                              </span>
                            </div>

                            <p className="text-sm leading-6 text-gray-400">
                              {item.intention}
                            </p>
                          </div>

                          <div>
                            <div className="mb-2 flex items-center gap-2">
                              <CheckCircle2
                                size={14}
                                className="text-green-400"
                              />

                              <span className="text-[11px] font-bold uppercase tracking-wider text-green-400">
                                Model Answer
                              </span>
                            </div>

                            <div className="rounded-lg border border-white/5 bg-[#0c1119] p-4">
                              <p className="text-sm leading-6 text-gray-300">
                                {item.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* ROADMAP */}
            {activeSection === "roadmap" && (
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute bottom-4 left-[19px] top-4 w-px bg-pink-500/30" />

                <div className="space-y-7">
                  {report.preparationPlan.map((day) => (
                    <div
                      key={day.day}
                      className="relative flex gap-5"
                    >
                      {/* Circle */}
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-pink-500 bg-[#0b1018]">
                        <Circle
                          size={10}
                          fill="currentColor"
                          className="text-pink-500"
                        />
                      </div>

                      {/* Content */}
                      <div className="min-w-0 flex-1 pb-1">
                        <div className="mb-2 flex flex-wrap items-center gap-3">
                          <span className="rounded-full bg-pink-500/10 px-2.5 py-1 text-[11px] font-bold text-pink-400">
                            Day {day.day}
                          </span>

                          <h3 className="text-base font-bold text-gray-100 sm:text-lg">
                            {day.focus}
                          </h3>
                        </div>

                        <div className="space-y-2">
                          {day.tasks.map((task, index) => (
                            <div
                              key={index}
                              className="flex gap-2 text-sm leading-6 text-gray-400"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-500" />

                              <span>{task}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="w-full border-t border-white/5 bg-[#0c1119] lg:w-[245px] lg:shrink-0 lg:border-l lg:border-t-0">
          <div className="p-5 sm:p-6">
            {/* Match Score */}
            <div>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                Match Score
              </p>

              <div className="flex justify-center">
                <div
                  className="relative flex h-28 w-28 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(#22c55e ${report.matchScore}%, #1f2937 0)`,
                  }}
                >
                  <div className="absolute inset-[5px] flex flex-col items-center justify-center rounded-full bg-[#0c1119]">
                    <span className="text-3xl font-bold">
                      {report.matchScore}
                    </span>

                    <span className="text-xs text-gray-500">%</span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-sm font-medium text-green-400">
                Strong match for this role
              </p>
            </div>

            <div className="my-6 h-px bg-white/5" />

            {/* Skill Gaps */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <AlertTriangle
                  size={15}
                  className="text-yellow-400"
                />

                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Skill Gaps
                </p>
              </div>

              <div className="space-y-2">
                {report.skillGaps.map((gap, index) => (
                  <div
                    key={index}
                    className={`rounded-lg border px-3 py-2.5 text-xs font-medium leading-5 ${getSeverityClasses(
                      gap.severity
                    )}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span>{gap.skill}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="my-6 h-px bg-white/5" />

            {/* Report Info */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <BookOpen size={15} className="text-gray-500" />

                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Report
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Technical</span>
                  <span className="font-medium text-gray-300">
                    {report.technicalQuestions.length}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Behavioral</span>
                  <span className="font-medium text-gray-300">
                    {report.behavioralQuestions.length}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Preparation</span>
                  <span className="font-medium text-gray-300">
                    {report.preparationPlan.length} days
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Interview;