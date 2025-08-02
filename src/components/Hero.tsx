import React from 'react';
import { ChevronDown, User, Mail, Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-amber-50/30 pt-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/20 via-transparent to-slate-100/20"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-amber-200/20 to-slate-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-slate-200/20 to-amber-200/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-slate-200/50 rounded-full px-6 py-3 mb-8 shadow-lg">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span className="text-sm font-semibold text-slate-700 tracking-wide">PUBLISHED AUTHOR AT 13</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-800 mb-8 leading-[1.1] tracking-tight">
            K. Kaustubh — A{' '}
            <span className="bg-gradient-to-r from-slate-800 via-slate-700 to-amber-600 bg-clip-text text-transparent">
              13-Year-Old Author
            </span>{' '}
            Reimagining the Art of{' '}
            <span className="relative">
              Storytelling
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"></div>
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-slate-600 mb-12 leading-relaxed max-w-4xl mx-auto font-light">
            Author of four published books spanning fiction, poetry, and wonder. 
            Dive into tales that inspire, surprise, and stay with you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button 
              onClick={() => scrollToSection('books')}
              className="group bg-slate-800 hover:bg-slate-900 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center space-x-3 border border-slate-700"
            >
              <span>Explore the Books</span>
              <ChevronDown className="h-5 w-5 group-hover:translate-y-1 transition-transform duration-300" />
            </button>
            
            <button 
              onClick={() => scrollToSection('about')}
              className="group bg-white hover:bg-slate-50 text-slate-800 px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl border-2 border-slate-200 hover:border-slate-300 flex items-center space-x-3"
            >
              <User className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              <span>Meet the Author</span>
            </button>
            
            <button 
              onClick={() => scrollToSection('contact')}
              className="group bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center space-x-3"
            >
              <Mail className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              <span>Contact</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;