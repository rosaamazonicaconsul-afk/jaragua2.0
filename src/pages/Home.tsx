import React from 'react';
import { motion } from 'framer-motion';
import { History, MapPin } from 'lucide-react';
import Header from '../components/jaragua/Header';
import InteractiveMap from '../components/jaragua/InteractiveMap';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8f2ec]">
      <Header currentPage="Home" />
      
      <section className="relative bg-gradient-to-br from-[#5e2e1d] via-[#7a3d28] to-[#5e2e1d] py-20 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 relative z-10 text-center text-[#f8f2ec]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-[#d4af77]/20 px-4 py-2 rounded-full mb-6">
              <History className="w-4 h-4 text-[#d4af77]" />
              <span className="text-[#d4af77] text-sm font-medium uppercase tracking-widest">Patrimônio de Goiás</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-bold mb-6">Jaraguá</h1>
            <p className="text-xl max-w-2xl mx-auto opacity-90 leading-relaxed">
              Explore a memória afro-brasileira e as camadas históricas de uma das cidades mais antigas do coração de Goiás.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#5e2e1d] mb-4">Percurso Interativo</h2>
          <p className="text-[#5e2e1d]/70">Clique nos pontos para descobrir os marcos da Educação Patrimonial</p>
        </div>
        <InteractiveMap />
      </section>

      <footer className="bg-[#5e2e1d] text-[#f8f2ec]/50 py-10 text-center">
        <p className="text-sm">© 2024 Projeto de Mestrado - Educação Patrimonial em Jaraguá/GO</p>
      </footer>
    </div>
  );
}