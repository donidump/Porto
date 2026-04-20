// components/BentoItem.tsx
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BentoItemProps {
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
  accentColor?: string;
}

export default function BentoItem({ title, description, icon, className, accentColor = "bg-teal-400" }: BentoItemProps) {
  return (
    <motion.div
      // Spring animation for a playful hover pop
      whileHover={{ scale: 1.03, y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={`relative overflow-hidden p-6 rounded-3xl bg-white shadow-sm border border-slate-100 flex flex-col justify-between h-full ${className}`}
    >
      <div className={`absolute top-0 right-0 w-16 h-16 rounded-bl-full ${accentColor} opacity-20`} />
      
      <div>
        {icon && <div className="text-4xl mb-4">{icon}</div>}
        <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
        <p className="text-slate-600 font-medium leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}