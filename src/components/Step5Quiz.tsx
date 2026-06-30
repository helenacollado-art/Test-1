import React, { useState, useEffect, useRef } from 'react';
import { Award, Timer, RefreshCw, CheckCircle, AlertCircle, Sparkles, BookOpen, ChevronRight, HelpCircle, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/exercises';
import { motion, AnimatePresence } from 'motion/react';

interface Step5QuizProps {
  onQuizComplete: (score: number) => void;
  studentName: string;
}

export default function Step5Quiz({ onQuizComplete, studentName }: Step5QuizProps) {
  const [questions, setQuestions] = useState<typeof QUIZ_QUESTIONS>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize and randomize 10 questions
  useEffect(() => {
    startNewQuiz();
    return () => stopTimer();
  }, []);

  // Timer controls
  const startTimer = () => {
    stopTimer();
    setTimeLeft(15);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          stopTimer();
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleTimeout = () => {
    setSelectedOption('');
    setIsCorrect(false);
    setHasAnswered(true);
  };

  const startNewQuiz = () => {
    // Shuffle and pick 10 questions
    const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 10));
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setIsCorrect(false);
    setCorrectAnswersCount(0);
    setQuizFinished(false);
    setTimeLeft(15);
    startTimer();
  };

  useEffect(() => {
    if (questions.length > 0 && !hasAnswered && !quizFinished) {
      startTimer();
    }
  }, [currentIndex, questions, hasAnswered, quizFinished]);

  const handleSelectOption = (option: string) => {
    if (hasAnswered) return;
    setSelectedOption(option);
  };

  const handleConfirmAnswer = () => {
    if (hasAnswered || selectedOption === null) return;
    stopTimer();

    const currentQuestion = questions[currentIndex];
    const correct = selectedOption === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setHasAnswered(true);

    if (correct) {
      setCorrectAnswersCount(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setHasAnswered(false);
    setIsCorrect(false);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
      const finalScorePoints = correctAnswersCount * 10; // 10 questions * 10 points = 100 max points
      onQuizComplete(finalScorePoints);
    }
  };

  if (questions.length === 0) {
    return <div className="text-center py-12 text-slate-400 font-sans">Loading quiz questions...</div>;
  }

  const currentQuestion = questions[currentIndex];
  const progressPercentage = Math.round(((currentIndex) / questions.length) * 100);
  const finalScore = correctAnswersCount * 10; // Out of 100 points

  if (quizFinished) {
    let feedbackHeader = 'Keep practicing!';
    let feedbackColor = 'text-amber-600';
    let feedbackDescription = 'Irregular verbs can be tricky. Try reviewing steps 2 and 3 again to master all forms!';

    if (finalScore >= 80) {
      feedbackHeader = 'Outstanding Job!';
      feedbackColor = 'text-[#A8C453]';
      feedbackDescription = 'Excellent vocabulary and grammar control. You have a superior level of achievement!';
    } else if (finalScore >= 50) {
      feedbackHeader = 'Good effort!';
      feedbackColor = 'text-[#536ac4]';
      feedbackDescription = 'Nice try. Review the errors and you will reach 100 points next time!';
    }

    return (
      <div className="max-w-2xl mx-auto py-8 font-sans text-slate-800">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white border border-slate-200 rounded-2xl p-8 shadow-md relative text-center space-y-6"
        >
          {/* Sparkles / Celebratory Graphics */}
          <div className="absolute top-0 inset-x-0 flex justify-center -translate-y-1/2">
            <div className="w-16 h-16 bg-[#536ac4] rounded-full border-4 border-white flex items-center justify-center text-white shadow-md">
              <Award className="w-8 h-8" />
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <span className="text-[#A8C453] text-xs font-bold uppercase tracking-widest">
              Review Test Complete
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800">
              {studentName}'s Score Card
            </h2>
            <p className="text-slate-500 text-sm max-w-sm mx-auto">
              You've completed the randomized quiz over English irregular verbs and past structures.
            </p>
          </div>

          {/* Points display out of 100 */}
          <div className="py-6 bg-slate-50 border border-slate-200 rounded-2xl max-w-xs mx-auto">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">
              Your Achievement Score
            </span>
            <div className="text-5xl font-black text-slate-800 tracking-tight mt-1">
              <span className={feedbackColor}>{finalScore}</span>
              <span className="text-slate-400 text-3xl">/100</span>
            </div>
            <span className="text-xs text-slate-500 block mt-2 font-medium">
              ({correctAnswersCount} out of 10 correct answers)
            </span>
          </div>

          {/* Score feedback evaluation */}
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className={`text-xl font-bold ${feedbackColor}`}>{feedbackHeader}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {feedbackDescription}
            </p>
          </div>

          {/* Action buttons */}
          <div className="pt-4 max-w-sm mx-auto">
            <button
              onClick={startNewQuiz}
              className="w-full h-13 bg-[#536ac4] hover:bg-[#536ac4]/90 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98 shadow-sm"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry review test / Tornar a fer</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Timer ring calculation
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (timeLeft / 15) * circumference;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12 font-sans text-slate-800">
      {/* Quiz Progress & Timer Header */}
      <div className="bg-white border border-slate-200 p-5 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center gap-4 shadow-sm">
        <div className="flex flex-col">
          <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
            Review Quiz • Question {currentIndex + 1} of {questions.length}
          </span>
          <span className="text-lg font-bold text-[#536ac4]">
            {timeLeft <= 5 ? 'Hurry up!' : 'Reviewing your knowledge'}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Circle countdown timer */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle
                className="text-slate-100"
                cx="24"
                cy="24"
                fill="transparent"
                r="20"
                stroke="currentColor"
                strokeWidth="3.5"
              />
              <circle
                className={`transition-all duration-1000 ${timeLeft <= 5 ? 'text-rose-500' : 'text-[#A8C453]'}`}
                cx="24"
                cy="24"
                fill="transparent"
                r="20"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <span className={`absolute text-xs font-bold ${timeLeft <= 5 ? 'text-rose-500 animate-pulse' : 'text-slate-700'}`}>
              {timeLeft}s
            </span>
          </div>

          {/* Fluid Progress Bar */}
          <div className="w-24 sm:w-32 h-2.5 bg-slate-100 rounded-full border border-slate-200/40 overflow-hidden">
            <div
              className="h-full bg-[#536ac4] rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question Prompt Card */}
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border-l-4 border-[#536ac4] border border-y-slate-200 border-r-slate-200 p-8 rounded-xl relative overflow-hidden shadow-sm"
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#536ac4]/5 rounded-bl-full pointer-events-none" />
        <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
          Evaluate Your Skills
        </span>
        <h3 className="text-lg md:text-xl font-bold text-slate-800 mt-2 leading-relaxed">
          {currentQuestion.questionText}
        </h3>
        <p className="text-xs text-slate-500 mt-2 italic flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5 text-[#536ac4] shrink-0" />
          <span>Tip: Els verbs irregulars no segueixen la norma del "-ed".</span>
        </p>
      </motion.div>

      {/* Options Stack */}
      <div className="grid grid-cols-1 gap-3.5">
        {currentQuestion.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrectAnswer = option === currentQuestion.correctAnswer;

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
            btnClass = 'border-[#536ac4] bg-[#536ac4]/5 text-[#536ac4] font-bold shadow-xs';
            indicatorClass = 'bg-[#536ac4] text-white border-[#536ac4]';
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

      {/* Actions */}
      <AnimatePresence mode="wait">
        {!hasAnswered ? (
          <button
            onClick={handleConfirmAnswer}
            disabled={selectedOption === null}
            className={`w-full h-15 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all ${
              selectedOption !== null
                ? 'bg-[#536ac4] hover:bg-[#536ac4]/95 text-white shadow-[#536ac4]/10 cursor-pointer active:scale-98'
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
                  {isCorrect ? 'Correct! Well Done.' : "Let's study this!"}
                </h4>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>

            <button
              onClick={handleNextQuestion}
              className={`w-full sm:w-auto px-5 h-11 rounded-lg font-bold text-xs shrink-0 cursor-pointer flex items-center justify-center gap-2 transition-all ${
                isCorrect
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-rose-600 text-white hover:bg-rose-700'
              }`}
            >
              <span>{currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
