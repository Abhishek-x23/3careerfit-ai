"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import { Upload, CheckCircle, AlertCircle, Target, BarChart3, ChevronRight, FileText } from 'lucide-react';

const CareerFitApp = () => {
  const [file, setFile] = useState(null);
  const [role, setRole] = useState('Software Developer');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  // Define keyword requirements per role
  const ROLE_DATABASE = {
    'Software Developer': ['React', 'JavaScript', 'Node.js', 'Git', 'CSS', 'APIs', 'SQL', 'Algorithms'],
    'Data Analyst': ['Python', 'SQL', 'Tableau', 'Excel', 'Statistics', 'Pandas', 'Data Visualization'],
    'DevOps Engineer': ['Docker', 'Kubernetes', 'AWS', 'Linux', 'CI/CD', 'Terraform', 'Scripting']
  };

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      analyzeResume(uploadedFile);
    }
  };

  const analyzeResume = (uploadedFile) => {
    setIsAnalyzing(true);
    
    // Simulate a 2-second scan/processing time
    setTimeout(() => {
      const targetKeywords = ROLE_DATABASE[role];
      
      // LOGIC: In a real app, we'd extract text from the PDF. 
      // For this demo, we simulate the "Matched" vs "Missing" based on common student resumes.
      const matched = targetKeywords.slice(0, Math.floor(Math.random() * 5) + 2);
      const missing = targetKeywords.filter(k => !matched.includes(k));
      const score = Math.floor((matched.length / targetKeywords.length) * 100);

      setResults({ score, matched, missing });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
          <Link href={"/"}>
          <h1 className="text-4xl cursor-pointer font-extrabold text-slate-900 mb-2">CareerFit<span className="text-blue-600">.ai</span></h1>
          </Link>
          <p className="text-slate-600">Student ATS Simulator: Get job-ready in seconds.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Controls Panel */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">1. Select Target Role</label>
              <select 
                value={role} 
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {Object.keys(ROLE_DATABASE).map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">2. Upload Resume</label>
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 text-slate-400 mb-2" />
                  <p className="text-xs text-slate-500">{file ? file.name : "Click to upload PDF"}</p>
                </div>
                <input type="file" className="hidden" accept=".pdf" onChange={handleFileUpload} />
              </label>
            </div>
          </div>

          {/* Results Panel */}
          <div className="md:col-span-2">
            {isAnalyzing ? (
              <div className="bg-white h-64 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center animate-pulse">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="font-bold text-slate-700">Analyzing your fit for {role}...</p>
              </div>
            ) : results ? (
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
                <div className="flex items-center gap-6 mb-8 pb-6 border-b border-slate-100">
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center border-8 ${results.score > 70 ? 'border-green-100 text-green-600' : 'border-yellow-100 text-yellow-600'}`}>
                    <span className="text-3xl font-black">{results.score}%</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">ATS Match Result</h2>
                    <p className="text-slate-500 italic">Kill the competition with a better resume.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-sm font-black text-slate-400 uppercase mb-4 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" /> Matched Keywords
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {results.matched.map(skill => (
                        <span key={skill} className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-semibold border border-green-100">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-slate-400 uppercase mb-4 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" /> Critical Gaps
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {results.missing.map(skill => (
                        <span key={skill} className="px-3 py-1 bg-red-50 text-red-700 rounded-lg text-sm font-semibold border border-red-100">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-sm text-blue-800 leading-relaxed">
                    <span className="font-bold">Next Step:</span> To reach 90%+, add a project to your resume that demonstrates your experience with <strong>{results.missing[0]}</strong>.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white h-64 rounded-2xl shadow-sm border border-slate-200 border-dashed flex flex-col items-center justify-center text-slate-400">
                <FileText className="w-12 h-12 mb-2 opacity-20" />
                <p>Upload a resume to see the alpha analysis.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerFitApp;