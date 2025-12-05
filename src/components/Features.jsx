// import React from 'react';
// import { motion } from 'framer-motion';
// import { Receipt, Calculator, Bot, ArrowRight } from 'lucide-react';

// const Features = () => {
//   const features = [
//     {
//       title: "Bookkeeping Made Easy",
//       description: "No accountant required to manage your books.",
//       icon: Receipt,
//       color: "bg-blue-500",
//       items: [
//         "Add income & expenses",
//         "Receipt + PDF upload",
//         "Auto-categorization",
//         "Tax-ready transaction history",
//         "Cash flow tracking"
//       ]
//     },
//     {
//       title: "Smart Tax Automation",
//       description: "Know your tax position all year, not just in June.",
//       icon: Calculator,
//       color: "bg-taxly-500",
//       items: [
//         "Real-time tax estimate",
//         "Automatic deductions",
//         "GST & BAS-ready summaries",
//         "Depreciation & asset tracking",
//         "Year-end tax pack"
//       ]
//     },
//     {
//       title: "AI Assistance",
//       description: "Your personal tax assistant, available 24/7.",
//       icon: Bot,
//       color: "bg-purple-500",
//       items: [
//         "Ask any tax question",
//         "Explain deductions",
//         "Help categorize expenses",
//         "Understand ATO rules",
//         "Smart recommendations"
//       ]
//     }
//   ];

//   return (
//     <section id="features" className="py-24 bg-slate-50">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Everything you need to stay compliant</h2>
//           <p className="text-lg text-slate-600">Powerful features wrapped in a simple interface.</p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-8">
//           {features.map((feature, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.2 }}
//               className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group"
//             >

//               <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
//               <p className="text-slate-600 mb-8 ">{feature.description}</p>

//               <ul className="space-y-4 mb-8">
//                 {feature.items.map((item, i) => (
//                   <li key={i} className="flex items-center gap-3 text-slate-600">
//                     <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
//                     {item}
//                   </li>
//                 ))}
//               </ul>

//               <button className="text-taxly-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
//                 Learn more <ArrowRight size={18} />
//               </button>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Features;

import React, { useState, useEffect } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { IoReceiptOutline } from "react-icons/io5";


export default function Features() {
  const [activeExpense, setActiveExpense] = useState(0);
  const [taxAmount, setTaxAmount] = useState(2450);
  const [aiResponse, setAiResponse] = useState('');

  const expenses = [
    { name: 'Office Supplies', amount: 156.80, status: 'categorized' },
    { name: 'Client Lunch', amount: 89.50, status: 'processing' },
    { name: 'Software License', amount: 299.00, status: 'categorized' }
  ];

  const aiMessages = [
    "Analyzing your deductions...",
    "You can claim $3,200 in home office expenses",
    "Based on your income, consider maximizing super contributions"
  ];

  useEffect(() => {
    const expenseTimer = setInterval(() => {
      setActiveExpense((prev) => (prev + 1) % expenses.length);
    }, 2500);

    return () => clearInterval(expenseTimer);
  }, []);

  useEffect(() => {
    const taxTimer = setInterval(() => {
      setTaxAmount((prev) => {
        const change = Math.floor(Math.random() * 200) - 100;
        return Math.max(2200, Math.min(2700, prev + change));
      });
    }, 3000);

    return () => clearInterval(taxTimer);
  }, []);

  useEffect(() => {
    let index = 0;
    const aiTimer = setInterval(() => {
      setAiResponse(aiMessages[index]);
      index = (index + 1) % aiMessages.length;
    }, 3000);

    return () => clearInterval(aiTimer);
  }, []);

  return (
    <div className="min-h-screen p-8 bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Everything you need to stay compliant</h2>
          <p className="text-lg text-slate-600">Powerful features wrapped in a simple interface.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">

          {/* Bookkeeping Card */}
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Bookkeeping Made Easy</h2>
              <p className="text-slate-600">
                No accountant required to manage your books.
              </p>
            </div>

            {/* Receipt Upload Mockup */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl p-6 mb-4 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>

              <div className="text-white/60 text-sm mb-4">Recent Upload</div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  {/* <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div> */}
                  <IoReceiptOutline className="w-6 h-6 mr-2 text-white" />
                  <div className="flex-1">
                    <div className="text-white font-medium">Receipt.pdf</div>
                    <div className="text-white/60 text-xs">Auto-categorized</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Expense List */}
            <div className="space-y-2">
              {expenses.map((expense, idx) => (
                <div
                  key={idx}
                  className={`
                    p-4 rounded-xl transition-all duration-500
                    ${activeExpense === idx ? 'bg-blue-50 ring-2 ring-blue-500' : 'bg-slate-50'}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`
                        w-2 h-2 rounded-full transition-all duration-300
                        ${expense.status === 'categorized' ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}
                      `} />
                      <span className="text-slate-700 font-medium text-sm">
                        {expense.name}
                      </span>
                    </div>
                    <span className="text-slate-900 font-bold text-sm">
                      ${expense.amount}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tax Automation Card */}
          <div className="bg-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />

            <div className="relative mb-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold text-slate-800">Smart Tax Automation</h2>
              </div>
              <p className="text-slate-600">
                Know your tax position all year, not just in June.
              </p>
            </div>

            {/* Payment Form Mockup */}
            <div className="relative bg-slate-50 rounded-2xl p-6 mb-4">
              <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src="/src/assets/tax.png"
                    alt="Tax"
                    className="w-10 h-10"
                  />
                  <div className="flex-1">
                    <div className="text-slate-900 font-semibold">Estimated Tax</div>
                    <div className="text-slate-500 text-xs">Updated real-time</div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900">
                    ${taxAmount.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm font-semibold text-slate-700 mb-3">Tax Breakdown</div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">GST Collected</span>
                    <span className="font-semibold text-slate-900">$8,450</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">GST Paid</span>
                    <span className="font-semibold text-slate-900">$3,280</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2 mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-700 font-medium">Net GST</span>
                      <span className="font-bold text-slate-900">$5,170</span>
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full mt-4 bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors">
                View BAS Summary
              </button>
            </div>
          </div>

          {/* AI Assistance Card */}
          <div className="bg-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl" />

            <div className="relative mb-6">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">AI Assistance</h2>
              <p className="text-slate-600">
                Your personal tax assistant, available 24/7.
              </p>
            </div>

            {/* AI Chat Mockup */}
            <div className="relative bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 min-h-[400px] flex flex-col">
              <div className="flex-1 space-y-4">
                {/* User message */}
                <div className="flex justify-end">
                  <div className="bg-slate-900 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
                    <p className="text-sm">How can I maximize my tax deductions?</p>
                  </div>
                </div>

                {/* AI response */}
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] shadow-sm">
                    <p className="text-sm text-slate-700 min-h-[3rem]">
                      {aiResponse || "I'll analyze your expenses..."}
                    </p>
                  </div>
                </div>

                {/* Suggestion chips */}
                <div className="pt-4">
                  <div className="text-xs text-slate-500 mb-2">Suggested questions:</div>
                  <div className="flex flex-wrap gap-2">
                    {['Home office', 'Vehicle expenses', 'Super contributions'].map((topic, idx) => (
                      <button
                        key={idx}
                        className="px-3 py-1.5 bg-white rounded-full text-xs text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Input area */}
              <div className="mt-4 pt-4 border-t border-emerald-100">
                <div className="bg-white rounded-xl px-4 py-3 flex items-center gap-2 shadow-sm">
                  <input
                    type="text"
                    placeholder="Ask about deductions, ATO rules..."
                    className="flex-1 text-sm text-slate-700 placeholder-slate-400 outline-none bg-transparent"
                    readOnly
                  />
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}