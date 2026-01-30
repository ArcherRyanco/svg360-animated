'use client';

import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function HeroHome() {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true });

  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-20">
            <motion.div 
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#bd1e2d]/10 px-4 py-1.5 text-sm text-[#f5f5f5]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="h-2 w-2 rounded-full bg-[#bd1e2d] animate-pulse"></span>
              Now Accepting New Clients
            </motion.div>
            
            <motion.h1
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,#ffffff,#bd1e2d,#f5f5f5,#bd1e2d,#ffffff)] bg-[length:200%_auto] bg-clip-text pb-5 font-nacelle text-4xl font-semibold text-transparent md:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Turn Cold Leads Into Booked Calls — On Autopilot
            </motion.h1>
            
            <div className="mx-auto max-w-3xl">
              <motion.p
                className="mb-8 text-xl text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                SVG360 is a done-for-you cold email system that fills your calendar with qualified prospects. No more chasing leads — let them come to you.
              </motion.p>
              
              <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <a
                    className="btn group mb-4 w-full bg-linear-to-t from-[#7b141d] to-[#bd1e2d] bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.16)] hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#bd1e2d]/20"
                    href="#pricing"
                  >
                    <span className="relative inline-flex items-center">
                      See How It Works
                      <span className="ml-1 tracking-normal text-white/50 transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </a>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <a
                    className="btn relative w-full bg-linear-to-b from-gray-800 to-gray-800/60 bg-[length:100%_100%] bg-[bottom] text-gray-300 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] hover:bg-[length:100%_150%] sm:ml-4 sm:w-auto transition-all duration-300 hover:scale-105"
                    href="#contact"
                  >
                    Book a Strategy Call
                  </a>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Stats with animated counters */}
          <motion.div 
            ref={statsRef}
            className="grid grid-cols-3 gap-8 border-t border-[#bd1e2d]/30 pt-10 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-3xl font-bold text-[#bd1e2d]">
                {isInView && <CountUp end={500} duration={2.5} suffix="+" />}
              </div>
              <div className="text-sm text-gray-400">Campaigns Launched</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-3xl font-bold text-[#bd1e2d]">
                {isInView && <CountUp end={25} duration={2.5} suffix="K+" />}
              </div>
              <div className="text-sm text-gray-400">Leads Generated</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-3xl font-bold text-[#bd1e2d]">
                {isInView && <CountUp end={3.2} decimals={1} duration={2.5} suffix="X" />}
              </div>
              <div className="text-sm text-gray-400">Avg ROI</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
