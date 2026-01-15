"use client";

import React, { useEffect, useState, useRef } from "react";
import { Mic, MicOff, Play, CheckCircle, Target } from "lucide-react";
import Link from "next/link";

const QUESTION_BANK = [
  { skill: "React", text: "Explain the Virtual DOM and why React uses it." },
  { skill: "React", text: "What are hooks and why were they introduced?" },
  { skill: "APIs", text: "Difference between REST and GraphQL?" },
  { skill: "APIs", text: "Explain HTTP status codes with examples." },
  { skill: "SQL", text: "What is a JOIN? Explain different types." },
  { skill: "SQL", text: "Difference between WHERE and HAVING clause?" },
  { skill: "DSA", text: "Explain time complexity with an example." },
  { skill: "DSA", text: "What is a stack and where is it used?" }
];

const MockInterview = () => {
  const [step, setStep] = useState("intro"); // intro | questioning | feedback
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [answers, setAnswers] = useState([]);
  const [scores, setScores] = useState([]);

  const recognitionRef = useRef(null);

  // Randomize questions per interview
  useEffect(() => {
    const shuffled = [...QUESTION_BANK].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 5));
  }, []);

  // Initialize Speech Recognition (ONCE)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = event => {
      let newText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        newText += event.results[i][0].transcript;
      }
      setTranscript(prev => (prev + " " + newText).trim());
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
  }, []);

  // Timer per question
  useEffect(() => {
    if (step !== "questioning") return;
    if (timeLeft === 0) {
      stopListening();
      submitAnswer();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, step]);

  // Reset speech + transcript when question changes
  useEffect(() => {
    setTranscript("");
    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }
    setListening(false);
  }, [currentQ]);

  const startListening = () => {
    if (!recognitionRef.current || listening) return;
    setTranscript("");
    setListening(true);
    recognitionRef.current.start();
  };

  const stopListening = () => {
    if (!recognitionRef.current || !listening) return;
    recognitionRef.current.stop();
    setListening(false);
  };

  // Simple rubric-based evaluator
  const evaluateAnswer = (text, skill) => {
    if (!text || text.length < 20)
      return { score: 4, remark: "Answer was too short or unclear." };

    if (text.length > 80)
      return { score: 8, remark: `Strong understanding of ${skill}.` };

    return { score: 6, remark: `Decent response, needs more depth.` };
  };

  const submitAnswer = () => {
    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }

    setListening(false);

    const current = questions[currentQ];
    const evaluation = evaluateAnswer(transcript, current.skill);

    setAnswers(prev => [
      ...prev,
      {
        question: current.text,
        skill: current.skill,
        response: transcript || "No response"
      }
    ]);

    setScores(prev => [...prev, evaluation]);

    setTranscript("");
    setTimeLeft(60);

    if (currentQ < questions.length - 1) {
      setCurrentQ(q => q + 1);
    } else {
      setStep("feedback");
    }
  };

  const finalScore =
    scores.length > 0
      ? (
          scores.reduce((sum, s) => sum + s.score, 0) / scores.length
        ).toFixed(1)
      : 0;

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Target className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">
            <Link href={"/"}>
            CareerFit<span className="text-blue-400">.ai</span>{" "}
            </Link>
            <span className="text-slate-400 font-normal">
              | Voice Interview Coach
            </span>
          </h1>
        </div>

        {/* INTRO */}
        {step === "intro" && (
          <div className="bg-white/5 p-10 rounded-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">
              Real Interview. Real Pressure.
            </h2>
            <p className="text-slate-400 mb-8">
              Answer live interview questions using your voice. Time pressure
              and role-based evaluation included.
            </p>
            <button
              onClick={() => setStep("questioning")}
              className="bg-blue-600 px-10 py-4 rounded-xl font-bold flex gap-2 mx-auto"
            >
              Start Interview <Play />
            </button>
          </div>
        )}

        {/* QUESTIONING */}
        {step === "questioning" && (
          <div className="space-y-8">
            <div className="flex justify-between">
              <div>
                <p className="text-blue-400 text-sm font-bold">
                  Question {currentQ + 1} / {questions.length}
                </p>
                <p className="text-slate-400">
                  Skill Focus:{" "}
                  <span className="text-white underline">
                    {questions[currentQ]?.skill}
                  </span>
                </p>
              </div>
              <p className="text-red-400 font-mono">⏱ {timeLeft}s</p>
            </div>

            <div className="bg-white/10 p-8 rounded-3xl text-2xl">
              “{questions[currentQ]?.text}”
            </div>

            <div className="text-center space-y-4">
              <button
                onClick={listening ? stopListening : startListening}
                className={`w-24 h-24 rounded-full border-4 flex items-center justify-center ${
                  listening
                    ? "bg-red-600 border-red-600 animate-pulse"
                    : "bg-red-500/20 border-red-500"
                }`}
              >
                {listening ? <MicOff /> : <Mic />}
              </button>

              <p className="text-slate-400">
                {listening ? "Listening..." : "Click to speak"}
              </p>

              <p className="text-slate-300 italic min-h-[60px]">
                {transcript || "Your answer will appear here..."}
              </p>

              <button
                onClick={submitAnswer}
                className="mt-4 text-blue-400 font-bold"
              >
                Submit Answer →
              </button>
            </div>
          </div>
        )}

        {/* FEEDBACK */}
        {step === "feedback" && (
          <div className="bg-green-500/10 p-10 rounded-3xl space-y-6">
            <div className="flex items-center gap-4">
              <CheckCircle className="text-green-500 w-10 h-10" />
              <h2 className="text-3xl font-bold">
                Interview Complete
              </h2>
            </div>

            <p className="text-xl">
              Final Interview Score:{" "}
              <span className="text-green-400 font-bold">
                {finalScore}/10
              </span>
            </p>

            {scores.map((s, i) => (
              <div key={i} className="bg-white/5 p-4 rounded-xl">
                <p className="text-blue-400 font-bold">
                  {answers[i]?.skill}
                </p>
                <p className="text-slate-300">{s.remark}</p>
              </div>
            ))}

            <Link href="/">
              <button className="w-full bg-white text-black py-4 rounded-xl font-bold">
                Back to Dashboard
              </button>
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default MockInterview;
