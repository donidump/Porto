// app/page.tsx
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import Mentorship from "@/components/Mentorship";
import Philosophy from "@/components/Philosophy";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans selection:bg-teal-200 selection:text-teal-900">
      <Hero />
      <BentoGrid />
      <Philosophy />
      <Mentorship />
      
      {/* Simple Footer */}
      <footer className="py-8 text-center text-slate-500 font-medium bg-slate-50 border-t border-slate-200">
        <p>© {new Date().getFullYear()} Doni Kusuma. Built with Next.js, Tailwind, and a lot of coffee.</p>
      </footer>
    </main>
  );
}