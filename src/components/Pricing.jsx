import React from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-taxly-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-slate-400">Start for free, upgrade as you grow.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Plan */}
          <div className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-2">Starter</h3>
            <div className="text-4xl font-bold mb-6">$0<span className="text-lg text-slate-400 font-normal">/mo</span></div>
            <p className="text-slate-400 mb-8">Perfect for individuals just getting started.</p>
            <button className="w-full py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition-colors mb-8">Get Started</button>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-center gap-3"><Check size={18} className="text-taxly-500" /> Track Income & Expenses</li>
              <li className="flex items-center gap-3"><Check size={18} className="text-taxly-500" /> Basic Reports</li>
              <li className="flex items-center gap-3"><Check size={18} className="text-taxly-500" /> 1 User</li>
            </ul>
          </div>

          {/* Pro Plan */}
          <div className="p-8 rounded-3xl bg-taxly-600 border border-taxly-500 relative transform md:-translate-y-4 shadow-2xl shadow-taxly-900/50">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-taxly-700 px-4 py-1 rounded-full text-sm font-bold shadow-sm">Most Popular</div>
            <h3 className="text-xl font-bold mb-2">Pro</h3>
            <div className="text-4xl font-bold mb-6">$29<span className="text-lg text-taxly-200 font-normal">/mo</span></div>
            <p className="text-taxly-100 mb-8">For sole traders and freelancers.</p>
            <button className="w-full py-2.5 rounded-xl bg-white text-taxly-700 font-bold hover:bg-taxly-50 transition-colors mb-8">Start Free Trial</button>
            <ul className="space-y-4 text-white">
              <li className="flex items-center gap-3"><Check size={18} className="text-white" /> Everything in Starter</li>
              <li className="flex items-center gap-3"><Check size={18} className="text-white" /> Unlimited Receipts</li>
              <li className="flex items-center gap-3"><Check size={18} className="text-white" /> BAS & GST Reports</li>
              <li className="flex items-center gap-3"><Check size={18} className="text-white" /> AI Tax Assistant</li>
            </ul>
          </div>

          {/* Business Plan */}
          <div className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-2">Business</h3>
            <div className="text-4xl font-bold mb-6">$49<span className="text-lg text-slate-400 font-normal">/mo</span></div>
            <p className="text-slate-400 mb-8">For growing small businesses.</p>
            <button className="w-full py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition-colors mb-8">Get Started</button>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-center gap-3"><Check size={18} className="text-taxly-500" /> Everything in Pro</li>
              <li className="flex items-center gap-3"><Check size={18} className="text-taxly-500" /> Multi-user Access</li>
              <li className="flex items-center gap-3"><Check size={18} className="text-taxly-500" /> Payroll Integration</li>
              <li className="flex items-center gap-3"><Check size={18} className="text-taxly-500" /> Priority Support</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
