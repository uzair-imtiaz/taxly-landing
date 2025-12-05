import React from 'react';
import { ShieldCheck, MapPin, Lock, Sparkles } from 'lucide-react';

const SocialProof = () => {
  const badges = [
    { image: '/src/assets/australia.png', text: "Made for Australian Taxpayers" },
    // { icon: MapPin, text: "Made for Australian Taxpayers" },
    { icon: ShieldCheck, text: "ATO-compliant workflows" },
    { icon: Lock, text: "Secure. Encrypted. Private." },
    { icon: Sparkles, text: "Powered by Smart AI" },
  ];

  return (
    <section className="py-12 border-b border-slate-100 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {badges.map((badge, index) => (
            <div key={index} className="flex items-center gap-3 group">
              {badge.image ? (
                <img src={badge.image} alt="Australia" className="w-6 h-6 group-hover:scale-110 transition-transform" />
              ) : (
                <badge.icon className="w-6 h-6  group-hover:scale-110 transition-transform" />
              )}
              <span className="font-semibold text-slate-600 text-sm lg:text-base">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
