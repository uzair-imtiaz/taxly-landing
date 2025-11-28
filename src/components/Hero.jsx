import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-taxly-200/50 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-200/50 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-taxly-500"></span>
          <span className="text-sm font-medium text-slate-600">Made for Australian Taxpayers</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-6"
        >
          Automate Your Tax.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-taxly-600 to-taxly-400">Simplify Your Bookkeeping.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Taxly helps individuals, sole traders, and small businesses track income, expenses, GST, and tax obligations — without needing an accountant.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <button className="w-full sm:w-auto bg-taxly-500 hover:bg-taxly-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg shadow-taxly-500/25 hover:shadow-taxly-500/40 flex items-center justify-center gap-2">
            Get Started Free <ArrowRight size={20} />
          </button>
          <button className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center">
            View Demo
          </button>
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl border border-slate-200 bg-white/50 backdrop-blur-xl shadow-2xl overflow-hidden p-2">
            <div className="rounded-xl bg-slate-50 border border-slate-100 overflow-hidden aspect-[16/9] flex items-center justify-center relative">
               {/* Placeholder for Dashboard UI */}
               <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100"></div>
               
               {/* Simple UI Mockup Elements */}
               <div className="absolute top-8 left-8 right-8 bottom-8 flex gap-6">
                  {/* Sidebar */}
                  <div className="w-48 bg-white rounded-lg shadow-sm border border-slate-100 hidden md:block p-4 space-y-3">
                    <div className="h-2 w-20 bg-slate-200 rounded mb-6"></div>
                    <div className="h-8 w-full bg-taxly-50 rounded-md"></div>
                    <div className="h-8 w-full bg-white rounded-md"></div>
                    <div className="h-8 w-full bg-white rounded-md"></div>
                  </div>
                  
                  {/* Main Content */}
                  <div className="flex-1 flex flex-col gap-4">
                    {/* Header */}
                    <div className="h-16 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center px-6 justify-between">
                       <div className="h-4 w-32 bg-slate-200 rounded"></div>
                       <div className="h-8 w-8 bg-slate-200 rounded-full"></div>
                    </div>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-4">
                       <div className="h-32 bg-white rounded-lg shadow-sm border border-slate-100 p-4">
                          <div className="h-8 w-8 bg-green-100 rounded-full mb-4"></div>
                          <div className="h-4 w-24 bg-slate-200 rounded mb-2"></div>
                          <div className="h-6 w-16 bg-slate-300 rounded"></div>
                       </div>
                       <div className="h-32 bg-white rounded-lg shadow-sm border border-slate-100 p-4">
                          <div className="h-8 w-8 bg-blue-100 rounded-full mb-4"></div>
                          <div className="h-4 w-24 bg-slate-200 rounded mb-2"></div>
                          <div className="h-6 w-16 bg-slate-300 rounded"></div>
                       </div>
                       <div className="h-32 bg-white rounded-lg shadow-sm border border-slate-100 p-4">
                          <div className="h-8 w-8 bg-purple-100 rounded-full mb-4"></div>
                          <div className="h-4 w-24 bg-slate-200 rounded mb-2"></div>
                          <div className="h-6 w-16 bg-slate-300 rounded"></div>
                       </div>
                    </div>
                    
                    {/* Chart Area */}
                    <div className="flex-1 bg-white rounded-lg shadow-sm border border-slate-100 p-6 flex items-end gap-4">
                       <div className="w-full bg-slate-100 rounded-t-lg h-[40%]"></div>
                       <div className="w-full bg-taxly-200 rounded-t-lg h-[70%]"></div>
                       <div className="w-full bg-slate-100 rounded-t-lg h-[50%]"></div>
                       <div className="w-full bg-taxly-500 rounded-t-lg h-[85%]"></div>
                       <div className="w-full bg-slate-100 rounded-t-lg h-[60%]"></div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-8 top-20 bg-white p-4 rounded-xl shadow-xl border border-slate-100 hidden lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Tax Saved</p>
                <p className="text-lg font-bold text-slate-900">$2,450</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
