import React from 'react';
import { Shield, Lock, Server, FileKey } from 'lucide-react';

const Security = () => {
  const features = [
    { icon: Lock, title: "AES-256 Encryption", desc: "Bank-grade encryption for all your data." },
    { icon: Server, title: "Secure Australian Servers", desc: "Your data never leaves Australian shores." },
    { icon: Shield, title: "MFA & Access Controls", desc: "Advanced protection for your account." },
    { icon: FileKey, title: "GDPR & APP Compliant", desc: "Full compliance with privacy laws." }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-700 font-medium text-sm mb-6">
              Security First
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Your Data Is Safe With Us</h2>
            <p className="text-lg text-slate-600 mb-8">
              We use enterprise-grade security to ensure your financial information is protected at all times. We never share your data with third parties.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                    <feature.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-600">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-taxly-500/20 to-blue-500/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white border border-slate-100 rounded-3xl p-8 shadow-xl">
              <div className="flex items-center justify-center py-12">
                <Shield size={120} className="text-taxly-500 opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <Lock size={48} className="text-taxly-600" />
                </div>
              </div>
              <div className="text-center">
                 <div className="text-2xl font-bold text-slate-900 mb-2">100% Secure</div>
                 <p className="text-slate-500">Verified by leading security auditors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Security;
