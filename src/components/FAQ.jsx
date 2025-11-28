import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const faqs = [
    {
      question: "Do I need accounting knowledge?",
      answer: "Not at all! Taxly is designed for everyday Australians. We explain everything in plain English and automate the complex accounting parts."
    },
    {
      question: "Can I use Taxly instead of Xero/MYOB?",
      answer: "Yes! For most individuals, sole traders, and freelancers, Taxly is a perfect, simpler replacement. If you have a complex company structure, we can integrate with Xero."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-grade AES-256 encryption and store your data on secure Australian servers. We are fully compliant with Australian Privacy Principles."
    },
    {
      question: "How do I cancel?",
      answer: "You can cancel your subscription at any time with one click in your dashboard. No lock-in contracts, no hidden fees."
    },
    {
      question: "Will this help with my tax return?",
      answer: "Yes! Taxly generates a complete tax summary that you can give to your accountant or use to lodge your own return via myTax."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-slate-600">Got questions? We've got answers.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-50 transition-colors"
      >
        <span className="font-semibold text-slate-900 text-lg">{faq.question}</span>
        {isOpen ? <ChevronUp className="text-taxly-600" /> : <ChevronDown className="text-slate-400" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-6 text-slate-600">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FAQ;
