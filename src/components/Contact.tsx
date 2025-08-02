import axios from 'axios';
import React, { useState } from 'react';
import { Mail, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('https://formspree.io/f/xdoqgzjq', {
        name: formData.fullName,
        email: formData.email,
        message: formData.message
      });
      alert('Thank you! Your message has been sent.');
      setFormData({ fullName: '', email: '', message: '' });
    } catch (error) {
      alert('Oops! Something went wrong.');
    }
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-50 via-white to-amber-50/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-amber-100/20 to-slate-100/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-tl from-slate-100/20 to-amber-100/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-3 bg-white/80 backdrop-blur-sm border border-slate-200/50 rounded-full px-6 py-3 mb-8 shadow-lg">
            <MessageCircle className="h-4 w-4 text-amber-500" />
            <span className="text-sm font-semibold text-slate-700 tracking-wide">GET IN TOUCH</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 mb-6 tracking-tight">
            📩 Let's{' '}
            <span className="bg-gradient-to-r from-slate-800 to-amber-600 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto font-light">
            Want to get in touch or send your thoughts about Kaustubh's books? Send an email below — honest reviews are always welcome!
          </p>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 sm:p-12 border border-slate-100/50 relative overflow-hidden">
          {/* Decorative gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 via-transparent to-amber-50/30 rounded-3xl"></div>
          
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="fullName" className="block text-sm font-bold text-slate-700 mb-3 tracking-wide">
                  FULL NAME
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all duration-300 text-slate-800 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md font-medium"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-3 tracking-wide">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all duration-300 text-slate-800 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md font-medium"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-3 tracking-wide">
                YOUR MESSAGE
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-6 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all duration-300 text-slate-800 resize-none bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md font-medium"
                placeholder="Share your thoughts, questions, or feedback about the books..."
              />
            </div>
            
            <div className="text-center">
              <button
                type="submit"
                className="group bg-slate-800 hover:bg-slate-900 text-white px-12 py-5 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center space-x-3 mx-auto"
              >
                <Send className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                <span>Send Message</span>
              </button>
              
              <div className="mt-10 pt-8 border-t border-slate-200">
                <p className="text-slate-600 mb-6 font-medium">Or email directly:</p>
                <a 
                  href="mailto:kkaustubh3110@gmail.com"
                  className="group inline-flex items-center space-x-3 text-slate-800 hover:text-slate-900 font-bold transition-all duration-300 bg-slate-50 hover:bg-slate-100 px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Mail className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>kkaustubh3110@gmail.com</span>
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;