import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-taxly-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            T
          </div>
          <span className="text-2xl font-bold text-slate-900 tracking-tight">taxly</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#solutions" className="text-slate-600 hover:text-taxly-600 font-medium transition-colors">Solutions</a>
          <a href="#features" className="text-slate-600 hover:text-taxly-600 font-medium transition-colors">Features</a>
          <a href="#pricing" className="text-slate-600 hover:text-taxly-600 font-medium transition-colors">Pricing</a>
          <a href="#faq" className="text-slate-600 hover:text-taxly-600 font-medium transition-colors">FAQ</a>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-slate-900 font-medium hover:text-taxly-600 transition-colors">
            Login
          </button>
          <button className="bg-taxly-500 hover:bg-taxly-600 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-taxly-500/20 hover:shadow-taxly-500/40">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-900">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 flex flex-col gap-4 shadow-lg">
          <a href="#solutions" className="text-slate-600 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Solutions</a>
          <a href="#features" className="text-slate-600 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
          <a href="#pricing" className="text-slate-600 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
          <a href="#faq" className="text-slate-600 font-medium" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
          <hr className="border-slate-100" />
          <button className="text-slate-900 font-medium text-left">Login</button>
          <button className="bg-taxly-500 text-white px-5 py-2.5 rounded-full font-medium text-center">Get Started</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
