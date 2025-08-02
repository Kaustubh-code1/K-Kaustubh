import React from 'react';
import { BookOpen, User, Mail } from 'lucide-react';

const Header = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-b border-slate-200/50 z-50 shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <BookOpen className="h-9 w-9 text-slate-800" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full"></div>
            </div>
            <div>
              <span className="text-2xl font-bold text-slate-800 tracking-tight">K. Kaustubh</span>
              <div className="text-xs text-slate-500 font-medium tracking-wide">AUTHOR</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            <button 
              onClick={() => scrollToSection('books')}
              className="text-slate-600 hover:text-slate-800 px-4 py-2 rounded-lg transition-all duration-200 font-medium hover:bg-slate-50"
            >
              Books
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-slate-600 hover:text-slate-800 px-4 py-2 rounded-lg transition-all duration-200 font-medium hover:bg-slate-50 flex items-center space-x-2"
            >
              <User className="h-4 w-4" />
              <span>About</span>
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg transition-all duration-200 font-medium flex items-center space-x-2 shadow-lg hover:shadow-xl"
            >
              <Mail className="h-4 w-4" />
              <span>Contact</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;