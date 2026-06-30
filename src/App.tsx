import React, { useState, useEffect } from 'react';
import { BookOpen, Flame, Award, Trophy, Layers, CheckCircle, GraduationCap, Sparkles, User, RefreshCw, ClipboardCheck, ArrowRight } from 'lucide-react';
import LoginScreen from './components/LoginScreen';
import Step1Intro from './components/Step1Intro';
import Step2Verbs from './components/Step2Verbs';
import Step3Sentences from './components/Step3Sentences';
import Step4General from './components/Step4General';
import Step5Quiz from './components/Step5Quiz';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [studentName, setStudentName] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [xp, setXp] = useState<number>(0);
  const [streak, setStreak] = useState<number>(5); // Default encouraging streak
  const [verbMemorizedCount, setVerbMemorizedCount] = useState<number>(0);
  const [quizHighscore, setQuizHighscore] = useState<number>(0);

  // Load state from local storage on mount
  useEffect(() => {
    const savedName = localStorage.getItem('school_pia_student_name');
    if (savedName) {
      setStudentName(savedName);
    }

    const savedXp = localStorage.getItem('school_pia_xp');
    if (savedXp) {
      setXp(parseInt(savedXp, 10));
    }

    const savedStreak = localStorage.getItem('school_pia_streak');
    if (savedStreak) {
      setStreak(parseInt(savedStreak, 10));
    } else {
      localStorage.setItem('school_pia_streak', '5'); // seed initial streak
    }

    const savedHighscore = localStorage.getItem('school_pia_quiz_highscore');
    if (savedHighscore) {
      setQuizHighscore(parseInt(savedHighscore, 10));
    }
  }, []);

  const handleLogin = (name: string) => {
    setStudentName(name);
    localStorage.setItem('school_pia_student_name', name);
    localStorage.setItem('school_pia_xp', '0');
    setXp(0);
  };

  const handleLogout = () => {
    if (window.confirm('Do you want to sign out and start with a different name?')) {
      localStorage.removeItem('school_pia_student_name');
      localStorage.removeItem('school_pia_xp');
      localStorage.removeItem('school_pia_memorized_verbs');
      localStorage.removeItem('school_pia_quiz_highscore');
      setStudentName(null);
      setXp(0);
      setVerbMemorizedCount(0);
      setQuizHighscore(0);
      setActiveStep(1);
    }
  };

  const handleAddXp = (amount: number) => {
    setXp(prev => {
      const newXp = prev + amount;
      localStorage.setItem('school_pia_xp', newXp.toString());
      return newXp;
    });
  };

  const handleQuizComplete = (score: number) => {
    if (score > quizHighscore) {
      setQuizHighscore(score);
      localStorage.setItem('school_pia_quiz_highscore', score.toString());
    }
    // Also give a big XP bonus based on the quiz score!
    handleAddXp(score);
  };

  const handleVerbMemorizedChange = (count: number) => {
    setVerbMemorizedCount(count);
  };

  if (!studentName) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans relative pb-28">
      {/* Subtle dynamic background light */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#536ac4]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#A8C453]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Navigation Bar / Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 md:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">
        {/* Left: School Branding */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#A8C453] flex items-center justify-center text-white font-bold text-xl shadow-sm">
            EP
          </div>
          <div>
            <h1 className="text-[#536ac4] font-bold text-lg leading-none uppercase tracking-wider">
              Escola Pia
            </h1>
            <span className="text-[10px] font-semibold text-[#A8C453] uppercase tracking-widest mt-1 block">
              Nostra Senyora • English ESO
            </span>
          </div>
        </div>

        {/* Right: Stats and User profile details */}
        <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-end">
          {/* Active daily streak */}
          <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full text-xs font-bold text-amber-700">
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>{streak} DAY STREAK</span>
          </div>

          {/* Mastered verbs state */}
          <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-bold text-emerald-700">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{verbMemorizedCount} MASTERED</span>
          </div>

          {/* XP details */}
          <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-full text-xs font-bold text-blue-700 shadow-sm">
            <Sparkles className="w-4 h-4 text-[#536ac4] fill-[#536ac4]" />
            <span>{xp} XP</span>
          </div>

          {/* Student Profile dropdown info */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div className="text-right">
              <div className="text-xs font-bold text-slate-800 max-w-[120px] truncate">{studentName}</div>
              <button
                onClick={handleLogout}
                className="text-[10px] text-slate-400 hover:text-rose-600 cursor-pointer block text-left"
              >
                Sign out
              </button>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[#536ac4]">
              <User className="w-4.5 h-4.5" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 md:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {activeStep === 1 && <Step1Intro />}
            {activeStep === 2 && <Step2Verbs onVerbMemorizedChange={handleVerbMemorizedChange} />}
            {activeStep === 3 && <Step3Sentences onAddXp={handleAddXp} />}
            {activeStep === 4 && <Step4General onAddXp={handleAddXp} />}
            {activeStep === 5 && (
              <Step5Quiz studentName={studentName} onQuizComplete={handleQuizComplete} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Horizontal Navigation Bar */}
      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 py-4 px-3 sm:px-6 z-50 shadow-xl flex justify-around items-center">
        <div className="max-w-4xl w-full mx-auto flex justify-between gap-1 sm:gap-2">
          {/* Tab 1: Theory */}
          <button
            onClick={() => setActiveStep(1)}
            className={`flex-grow flex flex-col items-center gap-1.5 py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
              activeStep === 1
                ? 'bg-[#536ac4]/10 text-[#536ac4] border border-[#536ac4]/15 shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <BookOpen className={`w-5 h-5 ${activeStep === 1 ? 'stroke-[2.5]' : ''}`} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Theory</span>
          </button>

          {/* Tab 2: Study Cards */}
          <button
            onClick={() => setActiveStep(2)}
            className={`flex-grow flex flex-col items-center gap-1.5 py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
              activeStep === 2
                ? 'bg-[#536ac4]/10 text-[#536ac4] border border-[#536ac4]/15 shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Layers className={`w-5 h-5 ${activeStep === 2 ? 'stroke-[2.5]' : ''}`} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Verbs</span>
          </button>

          {/* Tab 3: Sentences */}
          <button
            onClick={() => setActiveStep(3)}
            className={`flex-grow flex flex-col items-center gap-1.5 py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
              activeStep === 3
                ? 'bg-[#536ac4]/10 text-[#536ac4] border border-[#536ac4]/15 shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <CheckCircle className={`w-5 h-5 ${activeStep === 3 ? 'stroke-[2.5]' : ''}`} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Sentences</span>
          </button>

          {/* Tab 4: Practice */}
          <button
            onClick={() => setActiveStep(4)}
            className={`flex-grow flex flex-col items-center gap-1.5 py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
              activeStep === 4
                ? 'bg-[#536ac4]/10 text-[#536ac4] border border-[#536ac4]/15 shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <ClipboardCheck className={`w-5 h-5 ${activeStep === 4 ? 'stroke-[2.5]' : ''}`} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Past Simple</span>
          </button>

          {/* Tab 5: Evaluation Quiz */}
          <button
            onClick={() => setActiveStep(5)}
            className={`flex-grow flex flex-col items-center gap-1.5 py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
              activeStep === 5
                ? 'bg-[#A8C453]/15 text-[#A8C453] border border-[#A8C453]/25 shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Sparkles className={`w-5 h-5 ${activeStep === 5 ? 'stroke-[2.5]' : ''}`} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Quiz</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
