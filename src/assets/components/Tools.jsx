import React from "react";
import {
  RiBootstrapFill,
  RiCss3Fill,
  RiFigmaFill,
  RiFirebaseFill,
  RiGithubFill,
  RiHtml5Fill,
  RiJavascriptFill,
  RiNodejsLine,
  RiReactjsLine,
  RiWordpressFill,
} from "@remixicon/react";
import { SiAdobephotoshop, SiMongodb, SiPython } from "react-icons/si";
import { BiLogoJquery } from "react-icons/bi";
import { motion } from "framer-motion";

const float = (duration) => ({
  initial: { y: 0 },
  animate: {
    y: [8, -8],
    transition: {
      duration,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const tools = [
  { icon: RiHtml5Fill, color: "text-orange-500" },
  { icon: RiCss3Fill, color: "text-blue-600" },
  { icon: RiJavascriptFill, color: "text-yellow-400" },
  { icon: RiBootstrapFill, color: "text-[#7952b3]" },
  { icon: RiReactjsLine, color: "text-cyan-400" },
  { icon: RiNodejsLine, color: "text-[#339933]" },
  { icon: RiWordpressFill, color: "text-[#21759b]" },
  { icon: RiFirebaseFill, color: "text-amber-400" },
  { icon: RiGithubFill, color: "text-white" },
  { icon: SiMongodb, color: "text-green-400" },
  { icon: SiPython, color: "text-[#306998]" },
  { icon: BiLogoJquery, color: "text-cyan-400" },
  { icon: RiFigmaFill, color: "text-[#F24E1E]" },
  { icon: SiAdobephotoshop, color: "text-[#31A8FF]" },
];

const Tools = () => {
  return (
    <section
      id="tools"
      className="min-h-screen px-6 md:px-12 flex flex-col justify-center"
    >
      {/* Header */}
      <div className="mb-20">
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-none">
          Tools
        </h2>
        <div className="h-1 w-20 bg-white mt-6"></div>
      </div>

      {/* Icons */}
      <div className="flex flex-wrap justify-center gap-12 max-w-5xl mx-auto">
        {tools.map(({ icon: Icon, color }, index) => (
          <motion.div
            key={index}
            variants={float(2 + index * 0.1)}
            initial="initial"
            animate="animate"
            className="w-20 h-20 rounded-2xl border border-neutral-800 
            flex items-center justify-center 
            hover:border-white/40 transition"
          >
            <Icon className={`text-4xl ${color}`} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Tools;
