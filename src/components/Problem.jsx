import React from 'react';
import { XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Problem = () => {
  const painPoints = [
    "Tax is complicated for everyday Australians",
    "Xero & MYOB are too complex for individuals",
    "People lose receipts & deductions",
    "BAS, GST, and income tracking is a mess",
    "Doing taxes once a year leads to mistakes",
    "Accountants are expensive"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            Tax doesn’t have to be confusing.<br />
            <span className="text-taxly-600">Taxly makes it simple.</span>
          </h2>
          <p className="text-lg text-slate-600">
            Stop struggling with spreadsheets, shoeboxes of receipts, and complex software designed for accountants.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-red-50/50 border border-red-100 hover:border-red-200 transition-colors flex items-start gap-4"
            >
              <XCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
              <p className="font-medium text-slate-700">{point}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;
