import React from "react";
import { motion } from "framer-motion";
import { SOAPWORK } from "../constants";

const ProjectsAlt = () => {
  return (
    <section id="Projects" className="px-6 py-20">
      <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-16">
        Projects
      </h2>

      <div className="flex flex-col gap-20">
        {SOAPWORK.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            {/* Index */}
            <div className="md:col-span-1 text-4xl font-light text-white/30">
              {String(index + 1).padStart(2, "0")}
            </div>

            {/* Content */}
            <div className="md:col-span-6">
              <h3 className="text-3xl font-medium mb-4">
                {project.name}
              </h3>

              <p className="text-gray-400 mb-6 max-w-xl">
                {project.description}
              </p>

              {/* Tech */}
              <div className="flex flex-wrap gap-3 mb-6">
                {project.tech?.map((tech, i) => (
                  <span
                    key={i}
                    className="text-sm text-white/60 border-b border-white/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-6">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm uppercase tracking-wide hover:opacity-70"
                >
                  View Project →
                </a>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm uppercase tracking-wide hover:opacity-70"
                  >
                    GitHub →
                  </a>
                )}
              </div>
            </div>

            {/* Image */}
            <div className="md:col-span-5">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={project.images}
                  alt={project.name}
                  className="w-full h-[300px] object-cover 
                  transform transition duration-500 
                  group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsAlt;
