// components/BentoGrid.tsx
import BentoItem from "./BentoItem";

export default function BentoGrid() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-10 tracking-tight">
        What We Will Build Together
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 auto-rows-[200px]">
        {/* Large item spanning 2 columns */}
        <BentoItem 
          title="Unity 6 & C#" 
          description="Build robust 3D mechanics and learn the fundamentals of modern game architecture."
          className="md:col-span-2"
          accentColor="bg-orange-400"
          icon="🎮"
        />
        {/* Standard items */}
        <BentoItem 
          title="React & Next.js" 
          description="Craft lightning-fast, beautiful web interfaces."
          accentColor="bg-teal-400"
          icon="⚛️"
        />
        <BentoItem 
          title="Docker" 
          description="Containerize your applications so they work flawlessly everywhere."
          accentColor="bg-yellow-400"
          icon="🐳"
        />
        <BentoItem 
          title="UI/UX Design" 
          description="Learn to build software that humans actually love to use."
          className="md:col-span-2"
          accentColor="bg-purple-400"
          icon="✨"
        />
      </div>
    </section>
  );
}