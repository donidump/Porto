// components/Mentorship.tsx
import ProjectCard from "./ProjectCard";

// Mock data - replace with your actual student success stories
const PROJECTS = [
  {
    title: "Neon Drift",
    studentNames: "Sarah J. & Mike T.",
    description: "A fast-paced cyber racing game built in Unity 6. I mentored the team through custom physics and shader graph implementation.",
    imageUrl: "/api/placeholder/800/600" // Replace with actual image path
  },
  {
    title: "TaskMaster Pro",
    studentNames: "Web Dev Cohort '24",
    description: "A full-stack React and Next.js productivity app utilizing Docker for seamless, stress-free deployment.",
    imageUrl: "/api/placeholder/800/600" // Replace with actual image path
  }
];

export default function Mentorship() {
  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 md:text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight mb-4">
            Student Success Stories
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl">
            The best part of teaching is watching students ship real projects. Here are a few recent wins I've had the privilege to guide.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}