// components/Hero.tsx
"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-[85vh] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
      {/* Subtle background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        className="z-10 max-w-3xl flex flex-col items-center"
      >
        {/* Playful Game Dev Badge */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 font-bold text-sm mb-8 shadow-sm cursor-default"
        >
          <span className="text-lg">👾</span> Level up your dev skills
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 tracking-tight mb-6">
          Hi, I'm Doni Kusuma. <br /> Let's build something <span className="text-teal-500">fun.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
          I teach Software and Game Development. My mission is to make complex logic approachable, practical, and highly engaging.
        </p>

        {/* Arcade-style Button */}
        <motion.button
          whileHover={{ y: 2 }}
          whileTap={{ y: 8, boxShadow: "0 0px 0 rgb(13, 148, 136)" }}
          className="bg-teal-400 text-slate-900 font-bold text-xl px-10 py-4 rounded-2xl shadow-[0_8px_0_rgb(13,148,136)] transition-all"
        >
          Start Playing ➔
        </motion.button>
      </motion.div>
    </section>
  );
}