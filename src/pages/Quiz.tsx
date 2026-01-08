import React, { useState } from 'react';
import Header from '../components/jaragua/Header';
import QuizCard from '../components/jaragua/QuizCard';
import { Award } from 'lucide-react';

// 1. Definimos a interface para as perguntas para uso no map
interface Question {
  text: string;
  options: string[];
  correct: number;
}

const questions: Question[] = [
  {
    text: 'Qual irmandade foi responsável pela construção da Igreja do Rosário?',
    options: ['Irmandade dos Passos', 'Irmandade de N. Sra. do Rosário e São Benedito', 'Irmandade da Penha'],
    correct: 1
  },
  {
    text: 'O que foi descoberto na Praça do Rosário no ano de 2024?',
    options: ['Uma mina de ouro', 'Vestígios arqueológicos da antiga igreja', 'Um túnel secreto'],
    correct: 1
  }
];

export default function Quiz() {
  // 2. Tipamos o estado: ele é um objeto onde a chave é um número e o valor é um booleano
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  // 3. Cálculo da pontuação
  const score = Object.values(answers).filter(a => a === true).length;

  return (
    <div className="min-h-screen bg-[#f8f2ec]">
      <Header currentPage="Quiz" />
      <main className="max-w-[800px] mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <Award className="w-12 h-12 text-[#d4af77] mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-[#5e2e1d]">Desafio Jaraguá</h1>
          <p className="text-[#5e2e1d]/70 mt-2">Teste seus conhecimentos sobre o percurso histórico</p>
          
          {/* Mostra a pontuação apenas se já respondeu algo */}
          {Object.keys(answers).length > 0 && (
            <div className="mt-4 p-4 bg-white rounded-xl shadow-sm inline-block border border-[#d4af77]">
              <p className="text-[#5e2e1d] font-bold">
                Você acertou {score} de {questions.length} perguntas!
              </p>
            </div>
          )}
        </div>
        
        {questions.map((q, i) => (
          <QuizCard 
            key={i} 
            question={q} 
            questionNumber={i + 1} 
            onAnswer={(_idx, correct) => setAnswers(prev => ({...prev, [i]: correct}))}
            answered={answers[i] !== undefined}
          />
        ))}
      </main>
    </div>
  );
}