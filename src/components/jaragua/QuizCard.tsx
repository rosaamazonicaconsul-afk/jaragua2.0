import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Circle } from 'lucide-react';

// 1. Definimos o que é uma pergunta
interface QuestionType {
  text: string;
  options: string[];
  correct: number;
}

// 2. Definimos as propriedades do componente
interface QuizCardProps {
  question: QuestionType;
  questionNumber: number;
  onAnswer: (index: number, isCorrect: boolean) => void;
  answered: boolean;
  selectedAnswer?: number | null; // O sinal '?' indica que é opcional
}

export default function QuizCard({ 
  question, 
  questionNumber, 
  onAnswer, 
  answered, 
  selectedAnswer = null 
}: QuizCardProps) {
  const [localSelected, setLocalSelected] = useState<number | null>(selectedAnswer);

  const handleSelect = (index: number) => {
    if (answered) return;
    setLocalSelected(index);
    onAnswer(index, index === question.correct);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-[#d4af77]/30 overflow-hidden mb-6"
    >
      <div className="bg-[#5e2e1d] px-6 py-4">
        <span className="text-[#d4af77] text-xs font-bold uppercase">Pergunta {questionNumber}</span>
        <h3 className="text-white font-semibold text-lg">{question.text}</h3>
      </div>

      <div className="p-6 space-y-3">
        {question.options.map((option, index) => {
          const isCorrect = index === question.correct;
          const isSelected = localSelected === index;
          
          let style = "border-[#d4af77] hover:bg-[#f8f2ec]";
          if (answered) {
            if (isCorrect) style = "border-emerald-500 bg-emerald-50 text-emerald-700";
            else if (isSelected) style = "border-red-400 bg-red-50 text-red-600";
            else style = "border-gray-100 opacity-50";
          } else if (isSelected) {
            style = "border-[#5e2e1d] bg-[#f8f2ec]";
          }

          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={answered}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${style}`}
            >
              {answered && isCorrect ? <CheckCircle2 className="text-emerald-500" /> : 
               answered && isSelected ? <XCircle className="text-red-400" /> : 
               <Circle className={isSelected ? "text-[#5e2e1d]" : "text-[#d4af77]"} />}
              {option}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}