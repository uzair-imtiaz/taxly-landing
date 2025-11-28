import React from 'react';
import { User, Briefcase, Laptop, Building2, Home } from 'lucide-react';

const UseCases = () => {
  const cases = [
    {
      title: "Individuals",
      description: "Track deductions and prepare for tax return.",
      icon: User,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Sole Traders",
      description: "Simple bookkeeping, BAS-ready, GST tracking.",
      icon: Briefcase,
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Freelancers",
      description: "Organise receipts + cash flow.",
      icon: Laptop,
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "Small Business",
      description: "Simple replacement for complicated accounting systems.",
      icon: Building2,
      color: "bg-orange-100 text-orange-600"
    },
    {
      title: "Property Investors",
      description: "Track rental income, expenses, negative gearing.",
      icon: Home,
      color: "bg-teal-100 text-teal-600"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Who is Taxly for?</h2>
          <p className="text-lg text-slate-600">Tailored solutions for every Australian taxpayer.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {cases.map((item, index) => (
            <div key={index} className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all duration-300 group">
              <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <item.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
