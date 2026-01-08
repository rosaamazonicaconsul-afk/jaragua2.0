import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { motion, AnimatePresence } from 'framer-motion';

// Definimos o formato dos pontos para o TypeScript
interface MapPoint {
  id: number;
  name: string;
  x: number;
  y: number;
  page: string;
}

const mapPoints: MapPoint[] = [
  { id: 1, name: 'Praça do Rosário', x: 28, y: 35, page: 'Ponto1' },
  { id: 2, name: 'Beco e Fonte do Galvão', x: 42, y: 48, page: 'Ponto2' },
  { id: 3, name: 'Rua das Flores', x: 58, y: 62, page: 'Ponto3' },
  { id: 4, name: 'Casa da Cultura', x: 72, y: 42, page: 'Ponto4' },
  { id: 5, name: 'Igreja da Penha', x: 85, y: 55, page: 'Ponto5' },
];

export default function InteractiveMap() {
  // Informamos ao TypeScript que o estado pode ser um número ou null
  const [activePoint, setActivePoint] = useState<number | null>(null);

  return (
    <div className="relative w-full aspect-[16/10] bg-[#e8dfd4] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#d4af77]">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('/assent/index/mapa.png')`, filter: 'sepia(20%)' }}
      />
      
      {mapPoints.map((point) => (
        <Link
          key={point.id}
          to={createPageUrl(point.page)}
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${point.x}%`, top: `${point.y}%` }}
          onMouseEnter={() => setActivePoint(point.id)}
          onMouseLeave={() => setActivePoint(null)}
        >
          <motion.div whileHover={{ scale: 1.2 }} className="relative">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#5e2e1d] rounded-full flex items-center justify-center border-2 border-[#d4af77] text-[#f8f2ec] font-bold shadow-xl cursor-pointer">
              {point.id}
            </div>
            <AnimatePresence>
              {activePoint === point.id && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-[#5e2e1d] text-white px-3 py-1 rounded text-xs whitespace-nowrap z-10"
                >
                  {point.name}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </Link>
      ))}
    </div>
  );
}