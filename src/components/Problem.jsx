import React from 'react';
import { AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import complexityIcon from '../assets/complexity.png';
import signIcon from '../assets/sign.png';
import resourceAllocationIcon from '../assets/resource-allocation.png';
import financialIcon from '../assets/financial.png';

const Problem = () => {
  const painPoints = [
    {
      icon: complexityIcon,
      title: "Spreadsheets & Confusion",
      description: "Complex tax software like Xero and MYOB were built for accountants, not everyday Australians trying to do their own taxes.",
      isImage: true
    },
    {
      icon: signIcon,
      title: "Lost Receipts & Deductions",
      description: "Scattered receipts, lost invoices, and forgotten deductions mean you're leaving money on the table every tax season.",
      isImage: true
    },
    {
      icon: resourceAllocationIcon,
      title: "Tax Compliance Headaches",
      description: "Tracking BAS, GST, and income throughout the year is overwhelming, and mistakes cost you time and money.",
      isImage: true
    },
    {
      icon: financialIcon,
      title: "Expensive Accountants",
      description: "Professional help costs thousands annually. Why pay that when a simpler solution could handle it all?",
      isImage: true
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto ">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            Tax doesn’t have to be confusing.<br />
            <span className="text-taxly-600">Taxly makes it simple.</span>
          </h2>
          <p className="text-lg text-slate-600">
            Stop struggling with spreadsheets, shoeboxes of receipts, and complex software designed for accountants. We've identified the real problems Australian businesses face.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {painPoints.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-start text-start"
              >
                <div className="mb-4 rounded-lg">
                  {point.isImage ? (
                    <img src={point.icon} alt={point.title} className="w-8 h-8" />
                  ) : (
                    <point.icon className="w-6 h-6" />
                  )}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 text-start">{point.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed text-start">{point.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Problem;
