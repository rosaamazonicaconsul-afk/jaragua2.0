import { HelpCircle, Home, MapPin, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';

interface HeaderProps {
  currentPage: string;
}

export default function Header({ currentPage }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: 'Início', page: 'Home', icon: Home },
    { name: 'Quiz', page: 'Quiz', icon: HelpCircle },
  ];

  return (
    <header className="bg-gradient-to-r from-[#5e2e1d] to-[#7a3d28] shadow-lg sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link to={createPageUrl('Home')} className="flex items-center gap-2 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#d4af77] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#5e2e1d]" />
            </div>
            <div>
              <h1 className="text-[#f8f2ec] font-bold text-lg leading-tight">Jaraguá/GO</h1>
              <p className="text-[#d4af77] text-xs">Percurso Histórico</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.page;
              return (
                <Link
                  key={item.page}
                  to={createPageUrl(item.page)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                    isActive ? 'bg-[#d4af77] text-[#5e2e1d]' : 'text-[#f8f2ec] hover:bg-[#d4af77]/20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-[#f8f2ec]">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}