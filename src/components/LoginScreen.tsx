import React, { useState } from 'react';
import { GraduationCap, ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginScreenProps {
  onLogin: (name: string) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name to start practice!');
      return;
    }
    if (name.trim().length < 3) {
      setError('Please enter at least 3 letters.');
      return;
    }
    onLogin(name.trim());
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 relative overflow-hidden font-sans">
      {/* Dynamic Background Glowing Accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#536ac4]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#A8C453]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-8 shadow-2xl relative z-10"
      >
        {/* School Branding */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 bg-[#536ac4]/10 border border-[#536ac4]/20 rounded-full flex items-center justify-center mb-4 text-[#536ac4] shadow-md">
            <GraduationCap className="w-8 h-8" />
          </div>
          <span className="text-[#A8C453] text-xs font-bold tracking-widest uppercase mb-1">
            Catalunya • ESO English Practice
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 leading-tight">
            Escola Pia <br />
            <span className="text-[#536ac4]">Nostra Senyora</span>
          </h1>
          <p className="text-slate-500 text-sm mt-3 max-w-sm">
            Master the English <span className="text-slate-800 font-medium">Past Simple</span> and <span className="text-slate-800 font-medium">Irregular Verbs</span> in a simple and fun way.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="student-name" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Student Name / Nom de l'alumne
            </label>
            <div className="relative">
              <input
                id="student-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder="Enter your name..."
                className="w-full h-14 bg-slate-50/50 border border-slate-200 rounded-xl px-5 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#536ac4] focus:ring-1 focus:ring-[#536ac4]/30 transition-all text-lg"
              />
            </div>
            {error && (
              <p className="text-rose-600 text-xs mt-1 font-medium flex items-center gap-1">
                ⚠️ {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full h-14 bg-[#536ac4] hover:bg-[#3f55a8] text-white font-bold text-lg rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#536ac4]/10 transition-all cursor-pointer active:scale-98"
          >
            <span>Let's start!</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {/* Decorative Details */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#A8C453]" />
            <span>Regular & Irregular Verbs</span>
          </div>
          <span>v2.0 • English Dept</span>
        </div>
      </motion.div>
    </div>
  );
}
