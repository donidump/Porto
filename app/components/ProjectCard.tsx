// components/ProjectCard.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  studentNames: string;
  description: string;
  imageUrl: string;
}

export default function ProjectCard({ title, studentNames, description, imageUrl }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100"
    >
      {/* Large Image Area */}
      <div className="relative w-full h-64 bg-slate-200 overflow-hidden">
        <Image 
          src={imageUrl} 
          alt={`Screenshot of ${title}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </div>
      
      {/* Content Area */}
      <div className="p-8 flex flex-col flex-grow">
        <div className="uppercase tracking-widest text-xs font-bold text-teal-500 mb-2">
          Student Project • {studentNames}
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-3">{title}</h3>
        <p className="text-slate-600 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}