/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data';
import { HelpCircle, Award, CheckCircle2, ChevronRight, XCircle, RefreshCw } from 'lucide-react';

export default function Quiz() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [showResult, setShowResult] = useState<boolean>(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || isAnswered) return;
    setIsAnswered(true);
    if (selectedOption === currentQuestion.correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    if (currentIdx + 1 < totalQuestions) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm">
      <div className="text-center mb-6">
        <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider rounded-full">
          Проверка Знаний
        </span>
        <h3 className="text-2xl font-bold text-slate-900 mt-2">
          Мини-Тест «Проверь себя»
        </h3>
        <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-xl mx-auto">
          Закрепите теорию: ответьте на 4 простых вопроса о механизме работы паттерна Proxy.
        </p>
      </div>

      {!showResult ? (
        <div className="max-w-2xl mx-auto bg-slate-50 border border-slate-200 p-5 sm:p-6 rounded-xl">
          {/* Progress gauge */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-4 pb-2 border-b border-slate-200">
            <span>Вопрос {currentIdx + 1} из {totalQuestions}</span>
            <span className="font-semibold text-slate-700">Набрано очков: {score}</span>
          </div>

          {/* Question Text */}
          <h4 className="font-bold text-slate-900 text-sm sm:text-base mb-4 leading-relaxed">
            {currentQuestion.question}
          </h4>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOpt = idx === currentQuestion.correctIndex;
              
              let cardStyle = 'border-slate-200 bg-white hover:border-slate-300';
              if (isSelected && !isAnswered) {
                cardStyle = 'border-indigo-500 bg-indigo-50/50 text-indigo-900';
              } else if (isAnswered) {
                if (isCorrectOpt) {
                  cardStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                } else if (isSelected) {
                  cardStyle = 'border-rose-300 bg-rose-50 text-rose-950';
                } else {
                  cardStyle = 'border-slate-200 bg-white opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  id={`quiz-option-${idx}`}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer text-xs sm:text-sm flex items-center gap-3 ${cardStyle}`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] uppercase font-bold shrink-0 ${
                    isAnswered && isCorrectOpt 
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : isAnswered && isSelected
                      ? 'bg-rose-500 border-rose-500 text-white'
                      : isSelected
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'border-slate-300 text-slate-500'
                  }`}>
                    {String.fromCharCode(65 + idx)} {/* A, B, C, D */}
                  </div>
                  <span className="flex-1">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation Banner */}
          {isAnswered && (
            <div className={`mt-5 p-4 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 leading-relaxed bg-slate-100 text-slate-700 border-l-4 ${
              selectedOption === currentQuestion.correctIndex ? 'border-emerald-500' : 'border-rose-400'
            }`}>
              {selectedOption === currentQuestion.correctIndex ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-bold text-slate-900">
                  {selectedOption === currentQuestion.correctIndex ? 'Правильно!' : 'Не совсем верно'}
                </p>
                <p className="mt-1">{currentQuestion.explanation}</p>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="mt-6 flex justify-end gap-3">
            {!isAnswered ? (
              <button
                id="btn-quiz-check"
                onClick={handleCheckAnswer}
                disabled={selectedOption === null}
                className={`py-2 px-5 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer border ${
                  selectedOption !== null
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white border-transparent shadow-xs'
                    : 'bg-slate-200 text-slate-400 border-transparent cursor-not-allowed'
                }`}
              >
                Ответить
              </button>
            ) : (
              <button
                id="btn-quiz-next"
                onClick={handleNext}
                className="py-2.5 px-5 rounded-lg text-xs font-bold uppercase tracking-wider bg-slate-900 hover:bg-slate-800 text-white flex items-center gap-1 cursor-pointer shadow-xs"
              >
                <span>{currentIdx + 1 < totalQuestions ? 'Дальше' : 'Завершить'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="max-w-md mx-auto text-center py-8 px-4 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4 border border-indigo-200 shadow-md">
            <Award className="w-8 h-8" />
          </div>

          <h4 className="font-bold text-slate-900 text-lg sm:text-xl">Отличная работа!</h4>
          <p className="text-slate-600 text-sm mt-1">Вы завершили мини-тестирование по паттерну Proxy.</p>

          <div className="my-6 bg-white p-4 rounded-xl border border-slate-200">
            <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Ваш результат:</div>
            <div className="text-3xl font-bold text-slate-900 mt-1">
              {score} <span className="text-lg font-medium text-slate-400">из</span> {totalQuestions}
            </div>
            <p className="text-xs text-slate-500 mt-2">
              {score === totalQuestions 
                ? 'Идеально! Вы полностью освоили теорию заместителя!' 
                : score >= 2 
                ? 'Хороший результат. Рекомендуем повторить схему делегирования.' 
                : 'Попробуйте пройти тест еще раз, предварительно изучив схемы в песочнице.'}
            </p>
          </div>

          <button
            id="btn-quiz-restart"
            onClick={handleRestart}
            className="w-full sm:w-auto py-2.5 px-6 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 mx-auto cursor-pointer shadow-sm transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Пройти заново
          </button>
        </div>
      )}
    </div>
  );
}
