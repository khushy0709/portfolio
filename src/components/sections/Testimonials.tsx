"use client";

import { Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-cyan-500/10 -bottom-32 -left-32 pointer-events-none" />
      <div className="container-max mx-auto relative">
        <SectionHeader
          label="Testimonials"
          title="What Clients Say"
          description="Real feedback from businesses I've helped grow."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {TESTIMONIALS.map((testimonial, i) => (
            <GlassCard key={testimonial.name} delay={i * 0.1} className="relative">
              <Quote className="w-8 h-8 text-violet-500/20 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6 text-muted">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted">{testimonial.role}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
