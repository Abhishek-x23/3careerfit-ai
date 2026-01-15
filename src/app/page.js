"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Upload,
  CheckCircle,
  AlertCircle,
  FileText,
  Target,
  Shield,
  BarChart3,
  ChevronRight,
  Zap,
  MessageSquare,
} from "lucide-react";

const CareerFitLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Target className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                CareerFit<span className="text-blue-600">.ai</span>
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-sm font-medium hover:text-blue-600 transition-colors"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-sm font-medium hover:text-blue-600 transition-colors"
              >
                How it Works
              </a>
              <a
                href="#mock-interview"
                className="text-sm font-medium hover:text-blue-600 transition-colors"
              >
                Mock Interview
              </a>
              <Link href={"/upload"}>
                <button className="bg-slate-900 cursor-pointer text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
                  Analyze Now
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-20 pb-16 lg:pt-32 lg:pb-28 overflow-hidden border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold mb-6 uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Built for Students & Campus Hiring
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Stop guessing. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Beat the ATS.
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg lg:text-xl text-slate-600 mb-10 leading-relaxed">
            CareerFit.ai analyzes your resume against real job descriptions. Get
            your ATS score, find missing skills, and follow a roadmap to your
            dream job—all for free.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={"/upload"}>
              <button className="w-full cursor-pointer sm:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                <Upload className="w-5 h-5" /> Upload Resume (PDF)
              </button>
            </Link>
            <button className="w-full sm:w-auto text-slate-700 border border-slate-300 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all">
              View Demo Report
            </button>
          </div>

          <div className="mt-16 relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full"></div>
            <div className="relative bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden p-4 lg:p-8">
              <div className="flex items-center gap-4 mb-8 text-left border-b border-slate-100 pb-4">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center border-4 border-green-50">
                  <span className="text-2xl font-bold text-green-600">84</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-none">
                    ATS Match Score
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Role: Software Developer (Frontend)
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="space-y-3">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Matched Keywords
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["React", "Tailwind CSS", "TypeScript", "REST APIs"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-sm font-medium flex items-center gap-1 border border-blue-100"
                        >
                          <CheckCircle className="w-3 h-3" /> {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Missing Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Unit Testing", "CI/CD", "Docker"].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-red-50 text-red-700 rounded-md text-sm font-medium flex items-center gap-1 border border-red-100"
                      >
                        <AlertCircle className="w-3 h-3" /> {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Feature Grid */}
      <section id="features" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why use CareerFit.ai?
            </h2>
            <p className="text-slate-400">
              Feedback shouldn't be guesswork. We give you data-driven clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <BarChart3 className="w-8 h-8 text-blue-400" />,
                title: "ATS Similarity Score",
                desc: "Get an instant score (0-100) based on how modern applicant tracking systems read your resume text.",
              },
              {
                icon: <AlertCircle className="w-8 h-8 text-indigo-400" />,
                title: "Structural Audit",
                desc: "Identify rejection reasons like poor structure, missing sections, or font styles that break ATS logic.",
              },
              {
                icon: <ChevronRight className="w-8 h-8 text-emerald-400" />,
                title: "Personalized Roadmap",
                desc: "Beyond scoring, we show you exactly which projects or certifications will boost your shortlisting chances.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: How It Works Section */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">
              How Feedback Becomes Guidance
            </h2>
            <p className="text-slate-500 mt-4">
              We don't just point out mistakes; we show you the path to fix
              them.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Extract",
                desc: "Our system strips layout fluff to read the raw text ATS bots prioritize.",
              },
              {
                step: "02",
                title: "Match",
                desc: "We compare your skills against industry-standard templates for your target role.",
              },
              {
                step: "03",
                title: "Audit",
                desc: "We check for structural red flags like missing LinkedIn or poor section titles.",
              },
              {
                step: "04",
                title: "Roadmap",
                desc: "You get a custom plan showing which project or cert to add next.",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="relative p-8 rounded-2xl bg-slate-50 border border-slate-100"
              >
                <span className="text-4xl font-black text-blue-600/10 absolute top-4 right-4">
                  {s.step}
                </span>
                <h3 className="font-bold text-xl mb-3 text-slate-900">
                  {s.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Mock Interview Add-on */}
      <section id="mock-interview" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] p-8 md:p-16 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-3xl rounded-full -mr-32 -mt-32"></div>
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-400/20 border border-blue-400/30 text-blue-100 text-xs font-bold mb-6 uppercase tracking-widest">
                  Alpha Beta Release
                </div>
                <h2 className="text-4xl font-bold mb-6 leading-tight">
                  Master the Interview Room.
                </h2>
                <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                  Don't stop at the resume. Our AI generates mock interview
                  questions based specifically on the "Critical Gaps" we found.
                  Practice role-playing before the real deal.
                </p>
                <Link href="/interview">
                  <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all flex items-center gap-2">
                    Start Practice <MessageSquare className="w-5 h-5" />
                  </button>
                </Link>
              </div>
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex gap-4 items-start bg-white/10 p-4 rounded-xl">
                  <div className="bg-blue-500 p-2 rounded-lg">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm font-medium text-blue-50 italic">
                    "Based on your missing skills, how would you explain the
                    difference between REST and GraphQL?"
                  </p>
                </div>
                <div className="flex gap-4 items-start bg-white/10 p-4 rounded-xl opacity-60">
                  <div className="bg-indigo-500 p-2 rounded-lg">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm font-medium text-blue-50 italic">
                    "Tell me about a time you had to optimize a slow API
                    endpoint."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section id="privacy" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 bg-blue-50 rounded-3xl p-8 lg:p-16">
            <div className="lg:w-1/2">
              <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <Shield className="text-white w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Your Data is Yours.
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                We respect student privacy. Resumes are processed in volatile
                memory and automatically deleted after analysis. We never store
                your files unless you explicitly choose to save your progress.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-blue-600 w-5 h-5 mt-1" />
                  <p className="font-semibold">
                    No persistent storage of PDF files
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-blue-600 w-5 h-5 mt-1" />
                  <p className="font-semibold">GDPR-friendly text extraction</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-blue-100">
                <h4 className="font-bold text-blue-600 mb-4 uppercase tracking-widest text-sm">
                  Upcoming Features
                </h4>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center text-slate-700">
                    <span>Upskilling Recommendations</span>
                    <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-bold">
                      SOON
                    </span>
                  </li>
                  <li className="flex justify-between items-center text-slate-700">
                    <span>College Partner Dashboard</span>
                    <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-bold">
                      BETA
                    </span>
                  </li>
                  <li className="flex justify-between items-center text-slate-700">
                    <span>Skill-Gap Analysis Courses</span>
                    <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-bold">
                      SOON
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Target className="text-blue-600 w-6 h-6" />
            <span className="text-xl font-bold">CareerFit.ai</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 CareerFit.ai. Making students job-ready before rejection
            happens.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default CareerFitLanding;
