"use client";

import {
  Cpu,
  BarChart3,
  MessageCircle,
  LineChart,
  Sparkles,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { WHY_WORK } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Cpu,
  BarChart3,
  MessageCircle,
  LineChart,
  Sparkles,
  Rocket,
};

export function WhyWorkWithMe() {
  return (
    <section id="why-me" className="section-padding">
      <div className="container-max mx-auto">
        <SectionHeader
          label="Why Work With Me"
          title="The Khushbu Advantage"
          description="What sets me apart from other marketers and developers."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_WORK.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <GlassCard key={item.title} delay={i * 0.08}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shrink-0 shadow-lg shadow-violet-500/20">
                    {Icon && <Icon className="w-5 h-5 text-white" />}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
