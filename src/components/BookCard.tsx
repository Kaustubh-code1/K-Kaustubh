import React from 'react';
import { ExternalLink, Star } from 'lucide-react';

interface Review {
  text: string;
  rating: number;
}

interface BookCardProps {
  amazonLink?: string;
  icon: string;
  title: string;
  genre: string;
  audience: string;
  description: string;
  reviews: Review[];
}

const BookCard: React.FC<BookCardProps> = ({ icon, title, genre, audience, description, reviews }) => {
  return (
    <div className="group bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 p-8 border border-slate-100/50 hover:border-slate-200/50 relative overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 via-transparent to-amber-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
      
      <div className="relative z-10">
        <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{icon}</div>
        
        <h3 className="text-2xl font-bold text-slate-800 mb-4 leading-tight">{title}</h3>
        
        <div className="flex flex-wrap gap-3 mb-6">
          <span className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 border border-slate-200">
            {genre}
          </span>
          <span className="bg-amber-100 hover:bg-amber-200 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 border border-amber-200">
            {audience}
          </span>
        </div>
        
        <p className="text-slate-600 mb-8 leading-relaxed text-lg font-light">{description}</p>
        
        <button className="group/btn bg-slate-800 hover:bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-3 mb-8 shadow-lg hover:shadow-xl transform hover:scale-105 w-full justify-center">
          <span>📖 Buy on Amazon</span>
          <ExternalLink className="h-4 w-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
        </button>
        
        <div className="space-y-5">
          <h4 className="font-bold text-slate-800 flex items-center space-x-2 text-lg">
            <span>💬</span>
            <span>Reviews</span>
          </h4>
          
          {reviews.map((review, index) => (
            <div key={index} className="bg-gradient-to-r from-slate-50 to-amber-50/50 p-6 rounded-2xl border-l-4 border-slate-800 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center space-x-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4 w-4 transition-colors duration-200 ${
                      i < review.rating 
                        ? 'text-amber-500 fill-current' 
                        : 'text-slate-300'
                    }`} 
                  />
                ))}
              </div>
              <p className="text-slate-700 italic font-medium leading-relaxed">"{review.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookCard;