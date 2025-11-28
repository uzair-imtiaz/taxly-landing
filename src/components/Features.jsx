import React from 'react';
import { motion } from 'framer-motion';
import { Receipt, Calculator, Bot, ArrowRight } from 'lucide-react';

const Features = () => {
  const features = [
    {
      title: "Bookkeeping Made Easy",
      description: "No accountant required to manage your books.",
      icon: Receipt,
      color: "bg-blue-500",
      items: [
        "Add income & expenses",
        "Receipt + PDF upload",
        "Auto-categorization",
        "Tax-ready transaction history",
        "Cash flow tracking"
      ]
    },
    {
      title: "Smart Tax Automation",
      description: "Know your tax position all year, not just in June.",
      icon: Calculator,
      color: "bg-taxly-500",
      items: [
        "Real-time tax estimate",
        "Automatic deductions",
        "GST & BAS-ready summaries",
        "Depreciation & asset tracking",
        "Year-end tax pack"
      ]
    },
    {
      title: "AI Assistance",
      description: "Your personal tax assistant, available 24/7.",
      icon: Bot,
      color: "bg-purple-500",
      items: [
        "Ask any tax question",
        "Explain deductions",
        "Help categorize expenses",
        "Understand ATO rules",
        "Smart recommendations"
      ]
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Everything you need to stay compliant</h2>
          <p className="text-lg text-slate-600">Powerful features wrapped in a simple interface.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center text-white mb-8 shadow-lg group-hover:scale-110 transition-transform`}>
                <feature.icon size={28} />
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 mb-8 font-medium">{feature.description}</p>
              
              <ul className="space-y-4 mb-8">
                {feature.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                    {item}
                  </li>
                ))}
              </ul>

              <button className="text-taxly-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more <ArrowRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
