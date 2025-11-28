import React from 'react';
import { Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-taxly-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                T
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">taxly</span>
            </div>
            <p className="text-sm mb-6">
              Making tax simple for everyday Australians. Automate your bookkeeping and stay compliant.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-taxly-400 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-taxly-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-taxly-400 transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-taxly-400 transition-colors">Roadmap</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-taxly-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-taxly-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-taxly-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-taxly-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-taxly-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-taxly-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-taxly-400 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Taxly Australia Pty Ltd. All rights reserved.</p>
          <p>Made with ❤️ in Melbourne.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
