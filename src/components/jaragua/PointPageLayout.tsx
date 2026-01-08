import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import Header from './Header';
import ImageCarousel from './ImageCarousel';

// 1. Definimos as interfaces para o TypeScript
interface ImageItem {
  url: string;
  title: string;
  caption: string;
}

interface NavPoint {
  page: string;
  name: string;
}

interface PointPageProps {
  pointNumber: number;
  title: string;
  subtitle: string;
  content: string[];
  images: ImageItem[];
  prevPoint: NavPoint | null;
  nextPoint: NavPoint | null;
}

// 2. Aplicamos a tipagem no componente
export default function PointPageLayout({ 
  pointNumber, 
  title, 
  subtitle,
  content, 
  images,
  prevPoint,
  nextPoint 
}: PointPageProps) {
  return (
    <div className="min-h-screen bg-[#f8f2ec]">
      <Header currentPage={`Ponto${pointNumber}`} />
      
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-[#5e2e1d]/60 mb-6"
        >
          <Link to={createPageUrl('Home')} className="hover:text-[#5e2e1d]">Mapa</Link>
          <span>/</span>
          <span className="text-[#5e2e1d] font-medium">Ponto {pointNumber}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-[#5e2e1d] rounded-full flex items-center justify-center text-[#f8f2ec] font-bold text-xl shadow-lg">
              {pointNumber}
            </div>
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold text-[#5e2e1d]">{title}</h1>
              <p className="text-[#d4af77] font-medium">{subtitle}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-[#d4af77]/20"
          >
            <div className="flex items-center gap-2 mb-4 text-[#d4af77]">
              <MapPin className="w-5 h-5" />
              <span className="font-bold text-sm uppercase tracking-widest">História</span>
            </div>
            <div className="prose prose-lg text-[#5e2e1d]/90 leading-relaxed space-y-4">
              {content.map((paragraph, index) => (
                <p key={index} className="text-lg">{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-[#d4af77]/20"
          >
            <ImageCarousel images={images} />
          </motion.div>
        </div>

        <div className="flex justify-between items-center mt-12 pt-8 border-t border-[#d4af77]/30">
          {prevPoint ? (
            <Link to={createPageUrl(prevPoint.page)} className="flex items-center gap-2 text-[#5e2e1d] font-bold">
              <ArrowLeft size={20} /> <span className="hidden sm:inline">{prevPoint.name}</span>
            </Link>
          ) : <div />}

          <Link to="/" className="bg-[#5e2e1d] text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-[#7a3d28] transition-colors text-center">
            Ver Mapa
          </Link>

          {nextPoint ? (
            <Link to={createPageUrl(nextPoint.page)} className="flex items-center gap-2 text-[#5e2e1d] font-bold">
              <span className="hidden sm:inline">{nextPoint.name}</span> <ArrowRight size={20} />
            </Link>
          ) : <div />}
        </div>
      </main>
    </div>
  );
}