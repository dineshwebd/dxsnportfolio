import React from 'react'
import { motion } from 'framer-motion'
import { studies } from '../constants/index'

const Education = () => {

    const childVariation = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                opacity: 0.6, 
                ease: "easeOut",
            }
        }
    }

    return (
        <section className='px-6 py-10' id="education">
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-10">
                Education
            </h2>
            <div className="h-1 w-20 mb-8 bg-white"></div>

            <motion.div
                className='space-y-10'
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}>
                {studies.map((study, index) => (
        <motion.div
            key={index}
            variants={childVariation}
        >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">
                
                <img 
                    src={study.image} 
                    alt="education" 
                    className="w-[300px] md:w-[400px] rounded-2xl object-cover" 
                />

                <div className="md:w-3/4 flex justify-between">
                    <div className="backdrop-blur-3xl bg-stone-600/10 p-6 rounded-lg">
                        <h3 className="text-lg md:text-2xl mb-4">
                             {study.course}
                        </h3>
                        <h3 className="text-lg md:text-2xl mb-4">
                             {study.college}
                        </h3>
                        <h3 className="text-lg md:text-2xl">
                             {study.school}
                        </h3>
                    </div>
                </div>

            </div>

                    </motion.div>
                ))}
            </motion.div>
        </section>
    )
}

export default Education



