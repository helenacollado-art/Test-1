import React, { useState } from 'react';
import { ShieldAlert, HelpCircle, CheckCircle, ArrowRight, Zap, RefreshCw, AlertCircle, Sparkles } from 'lucide-react';
import { STEP4_EXERCISES } from '../data/exercises';
import { motion, AnimatePresence } from 'motion/react';

interface Step4GeneralProps {
  onAddXp: (amount: number) => void;
}

export default function Step4General({ onAddXp }: Step4GeneralProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [shaking, setShaking] = useState(false);

  // Split into Normal vs Rephrasing
  const normalExercises = STEP4_EXERCISES.filter(ex => ex.type !== 'rephrasing');
  const rephraseExercises = STEP4_EXERCISES.filter(ex => ex.type === 'rephrasing');

  const [activeTab, setActiveTab] = useState<'standard' | 'hard'>('standard');
  const activeList = activeTab === 'standard' ? normalExercises : rephraseExercises;

  // Reset exercise index if tab changes
  const handleTabChange = (tab: 'standard' | 'hard') => {
    setActiveTab(tab);
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setIsCorrect(false);
  };

  const exercise = activeList[currentIndex] || activeList[0];

  const handleSelectOption = (option: string) => {
    if (hasAnswered) return;
    setSelectedOption(option);
  };

  const handleConfirmAnswer = () => {
    if (hasAnswered || !selectedOption) return;

    const correct = selectedOption === exercise.correctAnswer;
    setIsCorrect(correct);
    setHasAnswered(true);

    if (correct) {
      onAddXp(activeTab === 'hard' ? 40 : 30); // Higher reward for hard rephrasing tasks!
    } else {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
    }
  };

  const handleNextExercise = () => {
    setSelectedOption(null);
    setHasAnswered(false);
    setIsCorrect(false);
    if (currentIndex < activeList.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setCurrentIndex(0); // Loop back
    }
  };

  const progressPercentage = Math.round(((currentIndex + 1) / activeList.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12 font-sans text-slate-800">
      {/* Intro Header */}
      <div className="space-y-1">
        <span className="bg-[#A8C453]/15 text-[#A8C453] border border-[#A8C453]/20 px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider inline-block">
          Step 4: Past Simple Practice
        </span>
        <h2 className="text-xl md:text-2xl font-bold text-slate-800">Affirmatives, Negatives, Interrogatives & Rephrasing</h2>
        <p className="text-slate-500 text-sm">
          Challenge yourself with different forms of the past simple tense. Toggle levels for standard structure review or advanced sentence rephrasing exercises.
        </p>
      </div>

      {/* Level Toggle Selector */}
      <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200/60 gap-2">
        <button
          onClick={() => handleTabChange('standard')}
          className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all cursor-pointer text-center ${
            activeTab === 'standard'
              ? 'bg-[#536ac4] text-white shadow-md'
              : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
          }`}
        >
          Standard Level (Structures)
        </button>
        <button
          onClick={() => handleTabChange('hard')}
          className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 ${
            activeTab === 'hard'
              ? 'bg-rose-600 text-white shadow-md'
              : 'text-slate-500 hover:text-rose-700 hover:bg-rose-50'
          }`}
        >
          <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
          <span>Advanced Level (Rephrasing)</span>
        </button>
      </div>

      {/* Progress Card */}
      <div className="bg-white border border-slate-200 p-4 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center gap-3 shadow-sm">
        <div className="flex flex-col">
          <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
            {activeTab === 'standard' ? 'Standard' : 'Advanced Rephrasing'} Exercise {currentIndex + 1} of {activeList.length}
          </span>
          <span className={`text-base font-bold ${activeTab === 'hard' ? 'text-rose-600' : 'text-[#536ac4]'}`}>
            {isCorrect && hasAnswered
              ? `Correct! +${activeTab === 'hard' ? 40 : 30} XP`
              : 'Select the best past simple form'}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full sm:w-48 space-y-1">
          <div className="w-full h-2.5 bg-slate-100 border border-slate-200/40 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                activeTab === 'hard'
                  ? 'bg-rose-600'
                  : 'bg-[#536ac4]'
              }`}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question Sentence Display */}
      <motion.div
        key={activeTab + '_' + currentIndex}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-white border-l-4 border p-8 rounded-xl relative overflow-hidden shadow-sm ${
          activeTab === 'hard' ? 'border-l-rose-600 border-slate-200' : 'border-l-[#536ac4] border-slate-200'
        }`}
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full pointer-events-none" />
        <span className={`text-[10px] font-bold tracking-widest uppercase ${activeTab === 'hard' ? 'text-rose-500' : 'text-[#536ac4]'}`}>
          {activeTab === 'hard' ? 'Rephrasing Task' : `${exercise.type} Form Exercise`}
        </span>

        {/* Rephrasing source display */}
        {exercise.originalSentence && (
          <div className="mt-3 p-3.5 bg-slate-50 rounded-lg border border-slate-150">
            <div className="text-[10px] text-slate-400 font-bold uppercase">Original Sentence:</div>
            <div className="text-base text-slate-700 mt-0.5 font-medium italic">
              "{exercise.originalSentence}"
            </div>
          </div>
        )}

        {/* Main prompt text */}
        <h3 className="text-lg md:text-xl font-bold text-slate-800 mt-4 leading-relaxed">
          {exercise.prompt}
        </h3>
        
        <p className="text-xs text-slate-500 mt-3 italic flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Tip: {exercise.hint}</span>
        </p>
      </motion.div>

      {/* Options Grid */}
      <div className={`grid grid-cols-1 gap-3.5 ${shaking ? 'animate-bounce' : ''}`}>
        {exercise.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrectAnswer = option === exercise.correctAnswer;

          let btnClass = 'border-slate-200 bg-white text-slate-700 hover:border-slate-350 hover:bg-slate-50/50';
          let indicatorClass = 'bg-slate-100 text-slate-400 border-slate-200';

          if (hasAnswered) {
            if (isCorrectAnswer) {
              btnClass = 'border-emerald-300 bg-emerald-50 text-emerald-800 font-bold';
              indicatorClass = 'bg-emerald-500 text-white border-emerald-500';
            } else if (isSelected) {
              btnClass = 'border-rose-300 bg-rose-50 text-rose-700 line-through';
              indicatorClass = 'bg-rose-500 text-white border-rose-500';
            } else {
              btnClass = 'border-slate-150 bg-slate-50/50 text-slate-400';
              indicatorClass = 'bg-slate-100 text-slate-300 border-slate-150';
            }
          } else if (isSelected) {
            btnClass = activeTab === 'hard'
              ? 'border-rose-500 bg-rose-50 text-rose-700 font-bold shadow-xs'
              : 'border-[#536ac4] bg-[#536ac4]/5 text-[#536ac4] font-bold shadow-xs';
            indicatorClass = activeTab === 'hard' ? 'bg-rose-500 text-white border-rose-500' : 'bg-[#536ac4] text-white border-[#536ac4]';
          }

          const letter = String.fromCharCode(65 + idx);

          return (
            <button
              key={idx}
              disabled={hasAnswered}
              onClick={() => handleSelectOption(option)}
              className={`w-full p-4 rounded-xl border flex items-center text-left transition-all text-sm duration-200 cursor-pointer ${btnClass}`}
            >
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs border mr-4 transition-all ${indicatorClass}`}>
                {letter}
              </span>
              <span className="font-medium">{option}</span>
            </button>
          );
        })}
      </div>

      {/* Confirmation Actions */}
      <AnimatePresence mode="wait">
        {!hasAnswered ? (
          <button
            onClick={handleConfirmAnswer}
            disabled={!selectedOption}
            className={`w-full h-15 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all ${
              selectedOption
                ? activeTab === 'hard'
                  ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/10 cursor-pointer active:scale-98'
                  : 'bg-[#536ac4] hover:bg-[#536ac4]/95 text-white shadow-[#536ac4]/10 cursor-pointer active:scale-98'
                : 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>Confirm Answer</span>
            <CheckCircle className="w-5 h-5" />
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-5 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            <div className="flex gap-3">
              <div className="mt-0.5 shrink-0">
                {isCorrect ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-500" />
                )}
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-800">
                  {isCorrect ? "Awesome! That's Correct" : 'Incorrect form'}
                </h4>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {exercise.explanation}
                </p>
              </div>
            </div>

            <button
              onClick={handleNextExercise}
              className={`w-full sm:w-auto px-5 h-11 rounded-lg font-bold text-xs shrink-0 cursor-pointer flex items-center justify-center gap-2 transition-all ${
                isCorrect
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-rose-600 text-white hover:bg-rose-700'
              }`}
            >
              <span>{currentIndex === activeList.length - 1 ? 'Start Over' : 'Next Exercise'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
