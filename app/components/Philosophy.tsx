// components/Philosophy.tsx
"use client";

import { motion } from "framer-motion";

export default function Philosophy() {
  return (
    <section className="py-32 px-6 bg-yellow-300 flex items-center justify-center text-center overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="max-w-4xl"
      >
        <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight tracking-tighter">
          "I believe the best way to learn software is by <span className="text-white underline decoration-wavy decoration-orange-400 underline-offset-8">breaking things</span> and building them back together."
        </h2>
        
        <div className="mt-8 inline-block px-6 py-2 bg-slate-900 text-yellow-300 rounded-full font-bold text-lg rotate-2">
          My Teaching Philosophy
        </div>
      </motion.div>
    </section>
  );
}