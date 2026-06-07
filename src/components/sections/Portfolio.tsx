"use client";

import { ExternalLink, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { PORTFOLIO } from "@/lib/constants";

export function Portfolio() {
  return (
    <section id="portfolio" className="section-padding relative">
      <div className="glow-orb w-[400px] h-[400px] bg-violet-600/10 top-0 right-0 pointer-events-none" />
      <div className="container-max mx-auto relative">
        <SectionHeader
          label="Portfolio"
          title="Projects That Drive Results"
          description="A selection of marketing campaigns, websites, and growth projects across diverse industries."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO.map((project, i) => (
            <GlassCard key={project.title} delay={i * 0.1} className="group overflow-hidden !p-0">
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 ai-grid opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <ExternalLink className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-black/20 backdrop-blur-sm text-white">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold group-hover:text-violet-500 transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-violet-500 transition-colors shrink-0" />
                </div>
                <p className="text-sm text-muted mt-2 leading-relaxed">{project.description}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
