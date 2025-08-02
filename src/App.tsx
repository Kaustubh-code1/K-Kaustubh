import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Bookshelf from './components/Bookshelf';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Bookshelf />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;