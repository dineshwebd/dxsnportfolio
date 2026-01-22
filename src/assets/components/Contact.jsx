import React from "react";
import { motion } from "framer-motion";
import { CONTACT_US } from "../constants";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      delay,
    },
  }),
};

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen px-6 md:px-12 flex flex-col justify-center"
    >
      {/* Section Header */}
      <div className="mb-16">
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
          Contact
        </h2>
        <div className="h-1 w-20 bg-white mt-6"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl">
        <motion.h3
          className="text-3xl md:text-4xl font-medium leading-tight"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.2}
          variants={fadeUp}
        >
          {CONTACT_US.headline}
        </motion.h3>

        <motion.p
          className="text-lg md:text-xl text-gray-400 mt-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.4}
          variants={fadeUp}
        >
          {CONTACT_US.description}
        </motion.p>

        {/* Email CTA */}
        <motion.a
          href={`mailto:${CONTACT_US.email}`}
          className="inline-block mt-10 text-xl md:text-2xl font-medium 
          underline underline-offset-8 hover:opacity-70 transition"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.6}
          variants={fadeUp}
        >
          {CONTACT_US.email}
        </motion.a>

        {/* Social Icons */}
        <div className="flex items-center gap-6 mt-10">
          {CONTACT_US.socialLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.ariaLabel}
                className="hover:scale-110 transition"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0.8 + index * 0.15}
                variants={fadeUp}
              >
                <Icon size={32} />
              </motion.a>
            );
          })}
        </div>

        {/* Footer */}
        <motion.p
          className="text-sm text-stone-400 mt-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1.2}
          variants={fadeUp}
        >
          {CONTACT_US.footerText}
        </motion.p>
      </div>
    </section>
  );
};

export default Contact;
