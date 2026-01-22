import React, { useState } from 'react';
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0, y: 10 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.12, delayChildren: 0.12 * i },
  }),
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function About() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  const entries = [
    {
      title: 'Full-Stack Course',
      subtitle:
        'Web Design & Development (WDD) — Web D School, Chennai (2025)',
      details:
        'Intensive full-stack program covering React, Node, MongoDB, UI/UX, responsive design, API integration, and deployment workflows.',
    },
    {
      title: 'College',
      subtitle:
        'Bachelors in Business Administration (BBA) — Guru Nanak College (2021–2024)',
      details:
        'Built strong analytical and communication skills. Started learning web development and worked on multiple self-driven projects.',
    },
    {
      title: 'School',
      subtitle:
        'Higher Secondary — Ramakrishna Mission (2021)',
      details:
        'Consistent academic performance and early interest in computers, logic building, and problem-solving.',
    },
  ];

  return (
    <section id="about" className="py-20 px-6 text-white">
      {/* 🔥 GLASS BACKGROUND WRAPPER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="
          max-w-6xl mx-auto 
          p-10 md:p-14 
          rounded-3xl 
          bg-white/5 backdrop-blur-2xl 
          border border-white/10 
          shadow-[0_0_40px_rgba(255,255,255,0.08)]
        "
      >
        {/* Header */}
        <motion.div initial="hidden" whileInView="visible" variants={container}>
          <motion.h2
            variants={item}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            About
          </motion.h2>

          <motion.p
            variants={item}
            className="text-gray-300 max-w-3xl leading-relaxed mb-10"
          >
            I'm a full-stack developer who enjoys building clean, responsive,
            user-friendly experiences. Here's a quick overview of my education
            journey and the full-stack training I've completed.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          variants={container}
          viewport={{ once: true, amount: 0.2 }}
        >
          {entries.map((e, i) => (
            <motion.article
              key={e.title}
              variants={item}
              className={`relative rounded-xl p-6 border transition-all duration-300 ${
                openIndex === i
                  ? 'bg-white/10 border-yellow-400 shadow-[0_0_20px_rgba(255,255,0,0.1)]'
                  : 'bg-white/5 border-white/10'
              }`}
            >
              {/* Title + toggle */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold">{e.title}</h3>
                  <p className="text-sm text-gray-300 mt-1">{e.subtitle}</p>
                </div>

                <button
                  onClick={() => toggle(i)}
                  className="w-9 h-9 flex items-center justify-center
                             rounded-full bg-white/10 border border-white/20 
                             hover:bg-white/20 transition"
                >
                  <motion.span
                    animate={{
                      rotate: openIndex === i ? 45 : 0,
                    }}
                    className="text-xl font-bold text-yellow-400"
                  >
                    +
                  </motion.span>
                </button>
              </div>

              {/* Details */}
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={
                  openIndex === i
                    ? { height: 'auto', opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.35 }}
                className="mt-4 overflow-hidden"
              >
                <p className="text-sm text-gray-300 leading-relaxed">
                  {e.details}
                </p>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
