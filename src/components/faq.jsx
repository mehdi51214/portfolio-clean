import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AnimateSection from "./AnimateSection";
import "./faq.css";

const faqs = [
  {
    q: "What technologies do you use for full stack development?",
    a: "I use React, Node.js, Express, MongoDB and modern tools to build scalable applications.",
  },
  {
    q: "Can I download your resume/CV for information?",
    a: "Yes, you can download my CV from the contact section or request it via email.",
  },
  {
    q: "Are you available for freelance full stack projects?",
    a: "Yes, I am available for freelance and remote full stack development work.",
  },
  {
    q: "What types of projects have you worked on?",
    a: "E-commerce, hostel management, AI projects, inventory systems and OOP systems.",
  },
  {
    q: "How do you ensure code quality and performance?",
    a: "Clean code, reusable components, proper architecture and performance optimization.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="bg-white py-24">
      <div className="section-container">

        {/* HEADER */}
        <AnimateSection className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-gray-500">
            Everything you need to know about my services
          </p>
        </AnimateSection>

        {/* FAQ LIST */}
        <div className="max-w-3xl mx-auto space-y-3">

          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={item.q}
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="border border-gray-100 rounded-xl bg-gray-50 overflow-hidden shadow-sm"
              >

                {/* QUESTION */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left group"
                >
                  <h3 className="text-base font-semibold text-gray-900 group-hover:text-emerald-600 transition">
                    {item.q}
                  </h3>

                  <motion.span
                    animate={{
                      rotate: isOpen ? 45 : 0,
                      color: isOpen ? "#10b981" : "#6b7280",
                    }}
                    transition={{ duration: 0.3 }}
                    className="text-2xl font-light"
                  >
                    +
                  </motion.span>
                </button>

                {/* ANSWER */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-5 pb-5"
                    >
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default FAQ;