import React, { useState } from 'react';
import { HelpCircle, CheckCircle, AlertCircle, Sparkles, HelpCircle as HelpIcon, ArrowRight, Lightbulb } from 'lucide-react';
import { STEP3_EXERCISES } from '../data/exercises';
import { motion, AnimatePresence } from 'motion/react';

interface Step3SentencesProps {
  onAddXp: (amount: number) => void;
}

export default function Step3Sentences({ onAddXp }: Step3SentencesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [particles, setParticles] = useState<{ id: number; left: number; top: number; color: string }[]>([]);

  const exercise = STEP3_EXERCISES[currentIndex];

  const handleSelectOption = (option: string) => {
    if (hasAnswered) return;
    setSelectedOption(option);
  };

  const handleConfirmAnswer = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (hasAnswered || !selectedOption) return;

    const correct = selectedOption === exercise.correctAnswer;
    setIsCorrect(correct);
    setHasAnswered(true);

    if (correct) {
      onAddXp(25); // Add 25 XP points
      // Trigger particles
      const rect = e.currentTarget.getBoundingClientRect();
      const newParticles = Array.from({ length: 15 }).map((_, i) => ({
        id: Date.now() + i,
        left: rect.left + rect.width / 2 + (Math.random() - 0.5) * 100,
        top: rect.top - 20 + (Math.random() - 0.5) * 50,
        color: ['#A8C453', '#536ac4', '#F59E0B'][Math.floor(Math.random() * 3)]
      }));
      setParticles(newParticles);
      setTimeout(() => setParticles([]), 1500);
    } else {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
    }
  };

  const handleNextExercise = () => {
    setSelectedOption(null);
    setHasAnswered(false);
    setIsCorrect(false);
    if (currentIndex < STEP3_EXERCISES.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Loop back or reset for continued practice
      setCurrentIndex(0);
    }
  };

  const progressPercentage = Math.round(((currentIndex + 1) / STEP3_EXERCISES.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12 font-sans text-slate-800">
      {/* Step Header */}
      <div className="space-y-1">
        <span className="bg-[#536ac4]/10 text-[#536ac4] border border-[#536ac4]/20 px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider inline-block">
          Step 3: Sentence Practice
        </span>
        <h2 className="text-xl md:text-2xl font-bold text-slate-800">Irregular Verbs in Action</h2>
        <p className="text-slate-500 text-sm">
          Practice irregular verbs by completing sentences. Get instant feedback on your choices!
        </p>
      </div>

      {/* Progress & Stats Bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center gap-3 shadow-sm">
        <div className="flex flex-col">
          <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
            Sentence {currentIndex + 1} of {STEP3_EXERCISES.length}
          </span>
          <span className="text-base font-bold text-[#536ac4]">
            {isCorrect && hasAnswered ? 'Well Done! +25 XP' : 'Choose the correct form'}
          </span>
        </div>

        {/* Fluid progress bar */}
        <div className="w-full sm:w-48 space-y-1">
          <div className="w-full h-2.5 bg-slate-100 border border-slate-200/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#536ac4] rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question / Sentence Card */}
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border-l-4 border-[#536ac4] border-y-slate-200 border-r-slate-200 border p-8 rounded-xl relative overflow-hidden shadow-sm"
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#536ac4]/5 rounded-bl-full pointer-events-none" />
        <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
          Fill in the blank
        </span>
        <h3 className="text-xl md:text-2xl font-extrabold text-slate-800 mt-2 leading-relaxed">
          {exercise.prompt.split('________').map((part, i) => (
            <React.Fragment key={i}>
              {part}
              {i === 0 && (
                <span className={`inline-block min-w-[120px] text-center border-b-2 font-mono mx-1.5 px-3 py-0.5 text-lg ${
                  hasAnswered
                    ? isCorrect
                      ? 'border-emerald-500 text-emerald-600 font-bold'
                      : 'border-rose-500 text-rose-500 line-through'
                    : selectedOption
                      ? 'border-[#536ac4] text-[#536ac4]'
                      : 'border-slate-300 text-slate-400 italic'
                }`}>
                  {selectedOption || '_______'}
                </span>
              )}
            </React.Fragment>
          ))}
        </h3>
        <p className="text-xs text-slate-500 mt-3 italic flex items-center gap-1">
          <HelpIcon className="w-3.5 h-3.5 text-[#536ac4] shrink-0" />
          <span>Tip: {exercise.hint}</span>
        </p>
      </motion.div>

      {/* Options Stack */}
      <div className={`grid grid-cols-1 gap-3.5 ${shaking ? 'animate-bounce' : ''}`}>
        {exercise.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrectAnswer = option === exercise.correctAnswer;
          
          let btnClass = 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/50';
          let indicatorClass = 'bg-slate-100 text-slate-500 border-slate-250';
          
          if (hasAnswered) {
            if (isCorrectAnswer) {
              btnClass = 'border-emerald-300 bg-emerald-50/80 text-emerald-800 font-bold';
              indicatorClass = 'bg-emerald-500 text-white border-emerald-500';
            } else if (isSelected) {
              btnClass = 'border-rose-300 bg-rose-50 text-rose-700 line-through';
              indicatorClass = 'bg-rose-500 text-white border-rose-500';
            } else {
              btnClass = 'border-slate-150 bg-slate-50/50 text-slate-400';
              indicatorClass = 'bg-slate-100 text-slate-300 border-slate-150';
            }
          } else if (isSelected) {
            btnClass = 'border-[#536ac4] bg-[#536ac4]/5 text-[#536ac4] font-bold shadow-xs';
            indicatorClass = 'bg-[#536ac4] text-white border-[#536ac4]';
          }

          const letter = String.fromCharCode(65 + idx); // A, B, C...

          return (
            <button
              key={idx}
              disabled={hasAnswered}
              onClick={() => handleSelectOption(option)}
              className={`w-full p-5 rounded-xl border flex items-center text-left transition-all text-base duration-200 cursor-pointer ${btnClass}`}
            >
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm border mr-4 transition-all ${indicatorClass}`}>
                {letter}
              </span>
              <span className="font-medium">{option}</span>
            </button>
          );
        })}
      </div>

      {/* Instant Action Button / Feedback Banner */}
      <AnimatePresence mode="wait">
        {!hasAnswered ? (
          <button
            onClick={handleConfirmAnswer}
            disabled={!selectedOption}
            className={`w-full h-15 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all ${
              selectedOption
                ? 'bg-[#536ac4] hover:bg-[#536ac4]/90 text-white shadow-[#536ac4]/10 cursor-pointer active:scale-98'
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
                  {isCorrect ? 'Excellent Job!' : "Let's review this!"}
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
              <span>{currentIndex === STEP3_EXERCISES.length - 1 ? 'Start Over' : 'Next sentence'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confetti Particles Container */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ x: p.left, y: p.top, opacity: 1, scale: 1 }}
            animate={{
              y: p.top + 300,
              x: p.left + (Math.random() - 0.5) * 150,
              opacity: 0,
              rotate: 360,
              scale: 0.5
            }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute w-2 h-2 rounded-full"
            style={{ backgroundColor: p.color }}
          />
        ))}
      </div>

      {/* Decorative Help Box (Matching Screenshot Tips) */}
      <div className="bg-[#A8C453]/5 border border-[#A8C453]/15 p-5 rounded-xl flex gap-4 items-start shadow-xs">
        <div className="p-2 bg-[#A8C453]/15 rounded-lg text-[#A8C453] shrink-0">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-[#A8C453]">Study Tip</h4>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Unlike regular verbs that always end in <span className="text-slate-800 font-semibold font-mono">-ed</span>, irregular verbs must be memorized individually. For example, the past simple of <strong className="text-slate-700">meet</strong> is <strong className="text-slate-700">met</strong> and the past simple of <strong className="text-slate-700">buy</strong> is <strong className="text-slate-700">bought</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
