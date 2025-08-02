import React from 'react';
import { Youtube, BookOpen, Heart, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-slate-700/20 to-transparent rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="mb-12">
            <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 mb-8">
              <span className="text-2xl">📺</span>
              <span className="text-sm font-bold text-white tracking-wide">FOLLOW ON YOUTUBE</span>
            </div>
            
            <h3 className="text-3xl font-bold mb-8 text-white">
              Join the Literary Journey
            </h3>
            <a 
              href="https://www.youtube.com/@K.Kaustubh" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-4 bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/25"
            >
              <Youtube className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
              <span>Visit K. Kaustubh's YouTube Channel</span>
              <ExternalLink className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </a>
          </div>
          
          <div className="border-t border-white/20 pt-12">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="relative">
                <BookOpen className="h-8 w-8 text-amber-400" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full"></div>
              </div>
              <div>
                <span className="text-2xl font-bold text-white tracking-tight">K. Kaustubh</span>
                <div className="text-xs text-slate-400 font-medium tracking-wide">AUTHOR</div>
              </div>
            </div>
            
            <p className="text-slate-300 flex items-center justify-center space-x-2 mb-8 text-lg">
              <span>Made with</span>
              <Heart className="h-5 w-5 text-red-500 fill-current animate-pulse" />
              <span>for readers everywhere</span>
            </p>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 max-w-md mx-auto">
              <p className="text-slate-400 text-sm font-medium">
                © 2025 K. Kaustubh. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;