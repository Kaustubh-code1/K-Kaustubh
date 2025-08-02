import React from 'react';
import { Quote, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-amber-100/30 to-slate-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-slate-100/30 to-amber-100/30 rounded-full blur-3xl"></div>
      
      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-3 bg-slate-50 border border-slate-200 rounded-full px-6 py-3 mb-8 shadow-sm">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span className="text-sm font-semibold text-slate-700 tracking-wide">THE AUTHOR</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 mb-8 tracking-tight">
            Meet{' '}
            <span className="bg-gradient-to-r from-slate-800 to-amber-600 bg-clip-text text-transparent">
              K. Kaustubh
            </span>
          </h2>
        </div>
        
        {/* <div className="bg-gradient-to-br from-slate-50 via-white to-amber-50/50 rounded-3xl p-12 sm:p-16 shadow-2xl border border-slate-100 relative overflow-hidden">
          {/* Decorative elements */}
          {/* <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-200/20 to-transparent rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-slate-200/20 to-transparent rounded-full blur-2xl"></div>
          
          <div className="text-center relative z-10">
            <div className="w-40 h-40 bg-gradient-to-br from-slate-800 via-slate-700 to-amber-600 rounded-full mx-auto mb-12 flex items-center justify-center text-white text-5xl font-bold shadow-2xl transform hover:scale-105 transition-transform duration-300">
              K */}
            </div> */}
      
            
            <p className="text-xl text-slate-700 leading-relaxed mb-16 max-w-4xl mx-auto font-light">
              At just 13 years old, K. Kaustubh has published four inspiring books that blend imagination, insight, and creativity. From touching poems to wild animal adventures and deep short stories, Kaustubh's work resonates with readers of all ages.
            </p>
            
            <div className="bg-white rounded-3xl p-10 shadow-xl border-l-6 border-slate-800 max-w-3xl mx-auto relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white rounded-full p-3 shadow-lg border border-slate-100">
                <Quote className="h-6 w-6 text-slate-800" />
              </div>
              
              <blockquote className="text-2xl sm:text-3xl font-medium text-slate-800 italic leading-relaxed mt-4">
                "I write to explore, to question, and to spark wonder. Stories are magic—real magic."
              </blockquote>
              <cite className="block mt-6 text-slate-600 font-semibold text-lg">— K. Kaustubh</cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;