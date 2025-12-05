import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
    return (
        <section className="py-24 bg-taxly-600 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Let Taxly Do the Heavy Lifting</h2>
                <p className="text-xl text-taxly-100 mb-10">
                    Automate tax. Organise receipts. Make compliance stress-free.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="w-full sm:w-auto bg-white text-taxly-700 px-6 py-3 rounded-full font-bold text-lg hover:bg-taxly-50 transition-colors shadow-xl flex items-center justify-center gap-2">
                        Get Started Free <ArrowRight size={20} />
                    </button>
                    <button className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
                        Contact Sales
                    </button>
                </div>

                <p className="mt-6 text-sm text-taxly-200 opacity-80">
                    No credit card required. 14-day free trial.
                </p>
            </div>
        </section>
    );
};

export default CTA;
