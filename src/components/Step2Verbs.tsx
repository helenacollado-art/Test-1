import React, { useState, useEffect } from 'react';
import { BookOpen, RefreshCw, CheckCircle, HelpCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { VERB_BLOCKS } from '../data/verbs';
import { IrregularVerb } from '../types';
import { motion } from 'motion/react';

interface Step2VerbsProps {
  onVerbMemorizedChange: (count: number) => void;
}

export default function Step2Verbs({ onVerbMemorizedChange }: Step2VerbsProps) {
  const [selectedBlockId, setSelectedBlockId] = useState<string>(VERB_BLOCKS[0].id);
  const [flippedCards, setFlippedCards] = useState<{ [key: string]: boolean }>({});
  const [memorizedVerbs, setMemorizedVerbs] = useState<{ [key: string]: boolean }>({});

  // Load memorized verbs from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('school_pia_memorized_verbs');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setMemorizedVerbs(parsed);
        // Calculate total count
        const count = Object.values(parsed).filter(Boolean).length;
        onVerbMemorizedChange(count);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleFlipCard = (baseForm: string) => {
    setFlippedCards(prev => ({
      ...prev,
      [baseForm]: !prev[baseForm]
    }));
  };

  const handleToggleMemorized = (baseForm: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid flipping when clicking the check button
    const updated = {
      ...memorizedVerbs,
      [baseForm]: !memorizedVerbs[baseForm]
    };
    setMemorizedVerbs(updated);
    localStorage.setItem('school_pia_memorized_verbs', JSON.stringify(updated));

    // Calculate total count
    const count = Object.values(updated).filter(Boolean).length;
    onVerbMemorizedChange(count);
  };

  const selectedBlock = VERB_BLOCKS.find(b => b.id === selectedBlockId) || VERB_BLOCKS[0];

  // Calculate stats for current block
  const blockVerbCount = selectedBlock.verbs.length;
  const blockMemorizedCount = selectedBlock.verbs.filter(v => memorizedVerbs[v.baseForm]).length;
  const blockPercentage = blockVerbCount > 0 ? Math.round((blockMemorizedCount / blockVerbCount) * 100) : 0;

  // Reset flips when changing block
  const handleBlockChange = (id: string) => {
    setSelectedBlockId(id);
    setFlippedCards({});
  };

  return (
    <div className="space-y-6 pb-12 font-sans text-slate-800">
      {/* Intro Description */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm"
      >
        <div className="space-y-1">
          <span className="text-[#A8C453] text-xs font-bold tracking-widest uppercase">
            Step 2: Study Packages
          </span>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800">Memorize Irregular Verbs</h2>
          <p className="text-slate-500 text-sm max-w-xl">
            Choose a block of verbs to practice. Click a card to flip it and reveal its past forms, and mark it as mastered when you feel confident!
          </p>
        </div>

        {/* Global Memorized Stats */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shrink-0 w-full md:w-auto text-center md:text-left shadow-inner">
          <div className="text-xs text-slate-400 uppercase font-bold tracking-wider font-sans">Total Progress</div>
          <div className="text-2xl font-black text-[#536ac4] mt-0.5">
            {Object.values(memorizedVerbs).filter(Boolean).length} / {VERB_BLOCKS.reduce((acc, curr) => acc + curr.verbs.length, 0)} Mastered
          </div>
        </div>
      </motion.div>

      {/* Block Selector Tabs */}
      <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200/60 scroll-thin overflow-x-auto gap-2">
        {VERB_BLOCKS.map(block => {
          const isSelected = block.id === selectedBlockId;
          const totalInBlock = block.verbs.length;
          const memorizedInBlock = block.verbs.filter(v => memorizedVerbs[v.baseForm]).length;
          const isFullyDone = totalInBlock === memorizedInBlock;

          return (
            <button
              key={block.id}
              onClick={() => handleBlockChange(block.id)}
              className={`px-4 py-3 rounded-lg text-sm font-semibold transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
                isSelected
                  ? 'bg-[#536ac4] text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
              }`}
            >
              <span>{block.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                isSelected 
                  ? 'bg-white/20 text-white' 
                  : isFullyDone 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : 'bg-slate-200 text-slate-500'
              }`}>
                {memorizedInBlock}/{totalInBlock}
              </span>
            </button>
          );
        })}
      </div>

      {/* Block Progress Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-800">{selectedBlock.name}</h3>
          <p className="text-xs text-slate-500">
            Study package of {blockVerbCount} irregular verbs.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full md:w-80 space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
            <span className="text-[#A8C453]">Progress</span>
            <span className="text-slate-500">{blockPercentage}% Completed</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/40">
            <div
              className="h-full bg-[#A8C453] rounded-full transition-all duration-700"
              style={{ width: `${blockPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Flip Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {selectedBlock.verbs.map((verb) => {
          const isFlipped = !!flippedCards[verb.baseForm];
          const isMemorized = !!memorizedVerbs[verb.baseForm];

          return (
            <div
              key={verb.baseForm}
              onClick={() => handleFlipCard(verb.baseForm)}
              className="h-44 w-full perspective-1000 cursor-pointer"
            >
              <div
                className={`w-full h-full duration-500 transform-style-3d relative transition-card rounded-xl border ${
                  isFlipped ? 'rotate-y-180' : ''
                } ${isMemorized ? 'border-[#A8C453] bg-[#A8C453]/5 shadow-sm' : 'border-slate-200 bg-white shadow-xs hover:border-slate-350 hover:shadow-sm'}`}
              >
                {/* CARD FRONT */}
                <div className="absolute inset-0 w-full h-full backface-hidden bg-white p-5 rounded-xl flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold text-[#536ac4] uppercase tracking-widest bg-[#536ac4]/10 border border-[#536ac4]/15 px-2 py-0.5 rounded-full">
                      Base Form
                    </span>
                    
                    <button
                      onClick={(e) => handleToggleMemorized(verb.baseForm, e)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                        isMemorized
                          ? 'bg-[#A8C453] border-[#A8C453] text-white shadow-xs'
                          : 'border-slate-200 text-slate-300 hover:border-slate-400 hover:text-slate-500'
                      }`}
                    >
                      <CheckCircle className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  <div className="text-center my-2">
                    <h4 className="text-3xl font-black text-slate-800 tracking-tight">
                      {verb.baseForm}
                    </h4>
                    <p className="text-sm text-slate-500 mt-1 italic">
                      {verb.translation}
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold uppercase">
                    <span>Click to reveal past</span>
                    <RefreshCw className="w-3 h-3 text-slate-400 animate-pulse" />
                  </div>
                </div>

                {/* CARD BACK */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-slate-50 p-5 rounded-xl flex flex-col justify-between border border-slate-200/50">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold text-[#A8C453] uppercase tracking-widest bg-[#A8C453]/10 border border-[#A8C453]/15 px-2 py-0.5 rounded-full">
                      Past Forms
                    </span>
                    
                    <button
                      onClick={(e) => handleToggleMemorized(verb.baseForm, e)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                        isMemorized
                          ? 'bg-[#A8C453] border-[#A8C453] text-white shadow-xs'
                          : 'border-slate-200 text-slate-300 hover:border-slate-400 hover:text-slate-500'
                      }`}
                    >
                      <CheckCircle className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  {/* Past & Participle Display */}
                  <div className="space-y-2 py-1">
                    <div className="flex justify-between items-baseline border-b border-slate-200 pb-1.5">
                      <span className="text-[10px] uppercase font-bold text-slate-400">Past Simple</span>
                      <span className="text-xl font-extrabold text-[#536ac4] font-mono">
                        {verb.pastSimple}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-[10px] uppercase font-bold text-slate-400">Past Participle</span>
                      <span className="text-xl font-extrabold text-amber-600 font-mono">
                        {verb.pastParticiple}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold uppercase">
                    <span>Click to flip back</span>
                    <RefreshCw className="w-3 h-3 text-slate-400" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
