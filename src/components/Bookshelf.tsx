import React from 'react';
import BookCard from './BookCard';

const Bookshelf = () => {
  const books = [
    {
      icon: '📘',
      title: '7 Mind‑Capturing Stories',
      genre: 'Short Fiction',
      audience: 'Ages 8+',
      description: 'Seven captivating tales filled with mystery, surprises, and thoughtful twists.',
      amazonLink: "https://www.amazon.com/MIND-CAPTURING-STORIES-Storybook-children-reading/dp/B0D9Q3M36N",
      amazonLink: "https://www.amazon.com/ULTIMATE-POEMS-Book-children-reading/dp/B0DC4988CX",
      amazonLink: "https://www.amazon.com/Animal-Tastic-Stories-Storybook-children-reading-ebook/dp/B0DKBLB2G3",
      amazonLink: "https://www.amazon.com/11-Short-Stories-Wonder-K-Kaustubh/dp/B0FDW6YFYX",
      reviews: [
        { text: 'Every story had me guessing — and thinking!', rating: 5 },
        { text: 'Incredible imagination and storytelling from someone so young.', rating: 5 }
      ]
    },
    {
      icon: '✒️',
      title: 'The 3 Ultimate Poems',
      genre: 'Poetry',
      audience: 'All Ages',
      description: 'Three emotionally resonant poems exploring courage, creativity, and reflection.',
      reviews: [
        { text: 'Beautiful and meaningful. My daughter read them aloud three times!', rating: 4 },
        { text: 'Short but deeply moving.', rating: 5 }
      ]
    },
    {
      icon: '🐾',
      title: '5 Animal‑Tastic Stories',
      genre: 'Animal Fiction',
      audience: 'Children (7–12)',
      description: 'Adventures filled with lovable animals and heartwarming moments.',
      reviews: [
        { text: 'Fun and furry! Each story taught something valuable.', rating: 5 },
        { text: 'My 9-year-old wants a sequel!', rating: 4 }
      ]
    },
    {
      icon: '🌠',
      title: '11 Short Stories of Wonder',
      genre: 'Fantasy & Imaginative Fiction',
      audience: 'Ages 10+',
      description: 'A rich collection of magical, mysterious, and meaningful stories.',
      reviews: [
        { text: 'Each story transported me to a different world.', rating: 5 },
        { text: 'Wonderfully imaginative and beautifully written.', rating: 5 }
      ]
    }
  ];

  return (
    <section id="books" className="py-24 bg-gradient-to-br from-slate-50 via-white to-amber-50/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-amber-100/20 to-slate-100/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-slate-100/20 to-amber-100/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-3 bg-white/80 backdrop-blur-sm border border-slate-200/50 rounded-full px-6 py-3 mb-8 shadow-lg">
            <span className="text-2xl">📚</span>
            <span className="text-sm font-semibold text-slate-700 tracking-wide">LITERARY COLLECTION</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 mb-6 tracking-tight">
            Books by{' '}
            <span className="bg-gradient-to-r from-slate-800 to-amber-600 bg-clip-text text-transparent">
              K. Kaustubh
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
            Discover a collection of imaginative stories and poetry that spark wonder and inspire readers of all ages.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {books.map((book, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <BookCard {...book} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bookshelf;