import React from 'react';
import { motion } from 'framer-motion';
import heroimg from '../images/heroimg.png';
import { HERO_CONTENT } from '../constants/index';

const textVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const imageVariants = {
  hidden: {
    clipPath: 'circle(0% at 50% 50%)',
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    clipPath: 'circle(75% at 50% 50%)',
    opacity: 1,
    scale: 1,
    transition: { duration: 1.4, ease: 'easeInOut' },
  },
};

const Hero = () => {
  return (
    <section>
      <div className="relative z-10 min-h-screen flex flex-wrap flex-col md:flex-row items-center justify-center text-white gap-40">
        <motion.div className="w-full md:w-1/2 p-8" initial="hidden" animate="visible" variants={containerVariants}>
          <motion.h1 className="text-4xl md:text-5xl lg:text-5xl my-5 mt-10" variants={textVariants}>
            {HERO_CONTENT.greeting}
          </motion.h1>

          <motion.p className="text-xl md:text-2xl lg:text-3xl mb-8" variants={textVariants}>
            <span className="bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text tracking-tight text-transparent">
              {HERO_CONTENT.introduction}
            </span>
          </motion.p>

          <motion.p className="text-lg md:text-xl" variants={textVariants}>
            {HERO_CONTENT.description}
          </motion.p>

          <motion.a
            className="bg-stone-50 text-stone-900 p-3 lg:p-4 mt-8 inline-block rounded-2xl"
            href={HERO_CONTENT.resumeLink}
            download
            rel="noopener noreferrer"
            target="_blank"
            variants={textVariants}
          >
            {HERO_CONTENT.resumeLinkText}
          </motion.a>
        </motion.div>

        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full overflow-hidden shadow-[0_0_60px_rgba(255,255,255,0.3)] border-4 border-white transition-transform hover:scale-105 duration-500 relative group"
        >
          <motion.img
            src={heroimg}
            alt="My Profile"
            initial={{ y: -8, scale: 1.1 }}
            animate={{ y: -8, scale: 1.1 }}
            className="w-full h-full object-contain object-center"
            whileHover={{ rotate: [0, 2, -2, 1, 0] }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          />

          <div className="absolute inset-0 rounded-full border-[2px] border-white/30 group-hover:border-white/60 transition-all duration-500 animate-pulse pointer-events-none"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
