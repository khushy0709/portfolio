"use client";

import {
  Globe,
  Layout,
  Search,
  Share2,
  Linkedin,
  Bot,
  Target,
  Users,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Layout,
  Search,
  Share2,
  Linkedin,
  Bot,
  Target,
  Users,
  TrendingUp,
};

export function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="absolute inset-0 ai-grid opacity-50 pointer-events-none" />
      <div className="container-max mx-auto relative">
        <SectionHeader
          label="Services"
          title="Everything You Need to Grow"
          description="Comprehensive digital solutions tailored to help your business attract, convert, and retain more customers."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <GlassCard key={service.title} delay={i * 0.08} className="group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600/10 to-cyan-500/10 flex items-center justify-center mb-4 group-hover:from-violet-600/20 group-hover:to-cyan-500/20 transition-colors">
                  {Icon && <Icon className="w-6 h-6 text-violet-500" />}
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{service.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
