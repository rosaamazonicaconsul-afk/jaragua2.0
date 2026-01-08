import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// 1. Criamos a definição para o TypeScript entender o seu arquivo
interface ImageType {
  url: string;
  title: string;
  caption: string;
}

interface ImageCarouselProps {
  images: ImageType[];
}

// 2. Aplicamos a tipagem no componente ({ images }: ImageCarouselProps)
export default function ImageCarousel({ images }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // 3. Definimos que 'dir' é um número (number)
  const paginate = (dir: number) => {
    let next = currentIndex + dir;
    if (next < 0) next = images.length - 1;
    if (next >= images.length) next = 0;
    setCurrentIndex(next);
  };

  return (
    <div className="w-full">
      <h3 className="text-center text-[#5e2e1d] font-bold mb-4">
        {images[currentIndex].title}
      </h3>
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
        <AnimatePresence mode="wait">
          <motion.img 
            key={currentIndex}
            src={images[currentIndex].url} 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="w-full h-full object-cover" 
          />
        </AnimatePresence>
        <button 
          onClick={() => paginate(-1)} 
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#5e2e1d] text-white p-2 rounded-full"
        >
          <ChevronLeft />
        </button>
        <button 
          onClick={() => paginate(1)} 
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#5e2e1d] text-white p-2 rounded-full"
        >
          <ChevronRight />
        </button>
      </div>
      <p className="mt-4 text-sm text-[#5e2e1d]/80 text-center">
        {images[currentIndex].caption}
      </p>
    </div>
  );
}