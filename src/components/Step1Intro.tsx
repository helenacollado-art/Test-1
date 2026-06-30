import React, { useState } from 'react';
import { BookOpen, Calendar, HelpCircle, Shield, Info, ArrowRight, Search, ListFilter } from 'lucide-react';
import { ALL_VERBS } from '../data/verbs';
import { motion } from 'motion/react';

export default function Step1Intro() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');

  const filteredVerbs = ALL_VERBS.filter(verb => {
    const matchesSearch = 
      verb.baseForm.toLowerCase().includes(searchQuery.toLowerCase()) ||
      verb.pastSimple.toLowerCase().includes(searchQuery.toLowerCase()) ||
      verb.pastParticiple.toLowerCase().includes(searchQuery.toLowerCase()) ||
      verb.translation.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterDifficulty === 'all') return matchesSearch;
    return matchesSearch && verb.difficulty === filterDifficulty;
  });

  return (
    <div className="space-y-8 pb-12 font-sans text-slate-800">
      {/* Intro Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#536ac4]/5 rounded-bl-full pointer-events-none" />
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#536ac4]/10 border border-[#536ac4]/20 rounded-xl text-[#536ac4] shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <span className="bg-[#536ac4]/10 text-[#536ac4] border border-[#536ac4]/20 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wider uppercase">
              Step 1: Theory & Core Rules
            </span>
            <h2 className="text-2xl font-bold text-slate-800 leading-tight">When do we use Past Simple?</h2>
            <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">
              We use the <strong className="text-slate-800 font-semibold">Past Simple</strong> to talk about actions or situations that started and finished in the past. These actions are completely done and usually happen at a specific time (e.g., *yesterday*, *last week*, *two years ago*).
            </p>
          </div>
        </div>
      </motion.div>

      {/* Grid of Rules and Past Expressions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Regular vs Irregular Card */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm"
        >
          <h3 className="text-lg font-bold text-[#536ac4] flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Regulars vs Irregulars
          </h3>
          <p className="text-xs text-slate-500">
            In English, past verbs are divided into two distinct groups:
          </p>
          
          <div className="space-y-3 pt-2">
            <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl">
              <h4 className="text-sm font-semibold text-slate-800 flex justify-between">
                <span>1. Regular Verbs (Verbs Regulars)</span>
                <span className="text-[#A8C453] text-xs font-mono font-bold">+ED</span>
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Just add <strong className="text-emerald-600 font-semibold">-ed</strong> or <strong className="text-emerald-600 font-semibold">-d</strong> to the infinitive form.
              </p>
              <div className="mt-2 text-xs font-mono text-slate-600 flex flex-wrap gap-2">
                <span className="bg-slate-100 border border-slate-200/60 px-2 py-1 rounded">play &rarr; played</span>
                <span className="bg-slate-100 border border-slate-200/60 px-2 py-1 rounded">like &rarr; liked</span>
                <span className="bg-slate-100 border border-slate-200/60 px-2 py-1 rounded">study &rarr; studied</span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl">
              <h4 className="text-sm font-semibold text-slate-800 flex justify-between">
                <span>2. Irregular Verbs (Verbs Irregulars)</span>
                <span className="text-[#536ac4] text-xs font-mono font-bold">No rule!</span>
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                They do not follow rules! You must memorize them with their three forms.
              </p>
              <div className="mt-2 text-xs font-mono text-slate-600 flex flex-wrap gap-2">
                <span className="bg-slate-100 border border-slate-200/60 px-2 py-1 rounded">go &rarr; went</span>
                <span className="bg-slate-100 border border-slate-200/60 px-2 py-1 rounded">buy &rarr; bought</span>
                <span className="bg-slate-100 border border-slate-200/60 px-2 py-1 rounded">eat &rarr; ate</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Temporal Expressions Card */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm"
        >
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#A8C453] flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Past Time Expressions
            </h3>
            <p className="text-xs text-slate-500">
              These keywords immediately indicate we need to use the Past Simple tense:
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg flex flex-col justify-center">
                <span className="text-xs text-[#A8C453] font-bold">Yesterday</span>
                <span className="text-[11px] text-slate-400 mt-0.5">Ahir</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg flex flex-col justify-center">
                <span className="text-xs text-[#A8C453] font-bold">Last week / month</span>
                <span className="text-[11px] text-slate-400 mt-0.5">La setmana / mes passat</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg flex flex-col justify-center">
                <span className="text-xs text-[#A8C453] font-bold">Two days ago</span>
                <span className="text-[11px] text-slate-400 mt-0.5">Fa dos dies</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg flex flex-col justify-center">
                <span className="text-xs text-[#A8C453] font-bold">In 2018</span>
                <span className="text-[11px] text-slate-400 mt-0.5">L'any 2018</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg flex flex-col justify-center col-span-2">
                <span className="text-xs text-[#A8C453] font-bold">When I was a child / younger</span>
                <span className="text-[11px] text-slate-400 mt-0.5">Quan era petit/a / més jove</span>
              </div>
            </div>
          </div>

          <div className="mt-4 bg-[#A8C453]/5 border border-[#A8C453]/15 p-3 rounded-xl flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#A8C453] shrink-0 mt-0.5" />
            <p className="text-xs text-slate-500 italic">
              Use "ago" at the end of duration (e.g. "three years <strong className="text-slate-700 font-semibold">ago</strong>" - fa tres anys).
            </p>
          </div>
        </motion.div>
      </div>

      {/* Irregular Verbs Dictionary Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Search className="w-5 h-5 text-[#536ac4]" />
              Common Irregular Verbs Quick Reference
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Search and explore common irregular verbs for study.
            </p>
          </div>

          {/* Filtering controls */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search verb (e.g. eat, was)..."
                className="w-48 md:w-64 h-10 bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#536ac4] focus:ring-1 focus:ring-[#536ac4]/35 transition-all"
              />
            </div>

            <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
              <button
                onClick={() => setFilterDifficulty('all')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${filterDifficulty === 'all' ? 'bg-[#536ac4] text-white shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-800'}`}
              >
                All
              </button>
              <button
                onClick={() => setFilterDifficulty('easy')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${filterDifficulty === 'easy' ? 'bg-[#A8C453] text-white shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Easy
              </button>
              <button
                onClick={() => setFilterDifficulty('medium')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${filterDifficulty === 'medium' ? 'bg-amber-600 text-white shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Medium
              </button>
              <button
                onClick={() => setFilterDifficulty('hard')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${filterDifficulty === 'hard' ? 'bg-rose-600 text-white shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Hard
              </button>
            </div>
          </div>
        </div>

        {/* Verbs Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr className="bg-slate-50 text-xs font-bold uppercase text-slate-700 border-b border-slate-200">
                <th className="py-3.5 px-4">Base Form (Infinitive)</th>
                <th className="py-3.5 px-4">Past Simple</th>
                <th className="py-3.5 px-4">Past Participle</th>
                <th className="py-3.5 px-4">Catalan Translation</th>
                <th className="py-3.5 px-4 text-center">Difficulty</th>
              </tr>
            </thead>
            <tbody className="text-xs text-slate-600 divide-y divide-slate-100">
              {filteredVerbs.length > 0 ? (
                filteredVerbs.map((verb, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-800">{verb.baseForm}</td>
                    <td className="py-3 px-4 font-mono text-[#536ac4] font-semibold">{verb.pastSimple}</td>
                    <td className="py-3 px-4 font-mono text-amber-600 font-semibold">{verb.pastParticiple}</td>
                    <td className="py-3 px-4 italic text-slate-500">{verb.translation}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold inline-block uppercase ${
                        verb.difficulty === 'easy' ? 'bg-emerald-50 text-emerald-700 border border-emerald-150' :
                        verb.difficulty === 'medium' ? 'bg-amber-50 text-amber-700 border border-amber-150' :
                        'bg-rose-50 text-rose-700 border border-rose-150'
                      }`}>
                        {verb.difficulty}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400 italic">
                    No verbs match your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
