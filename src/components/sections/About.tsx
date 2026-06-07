"use client";

import { motion } from "framer-motion";
import { GraduationCap, Brain, Users, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";

const highlights = [
  {
    icon: Brain,
    title: "Analytical Engineering Mindset",
    description: "Problem-solving approach from mechanical engineering applied to marketing challenges.",
  },
  {
    icon: Zap,
    title: "Marketing Expertise",
    description: "Hands-on experience with Google Ads, Meta Ads, LinkedIn Ads, and influencer marketing.",
  },
  {
    icon: Users,
    title: "Client Management",
    description: "1+ year of building strong client relationships and delivering exceptional results.",
  },
  {
    icon: GraduationCap,
    title: "Passion for Innovation",
    description: "Constantly learning and implementing AI automation solutions for modern businesses.",
  },
];

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-max mx-auto">
        <SectionHeader
          label="About Me"
          title="From Engineering to Growth Marketing"
          description="A unique blend of analytical thinking and creative marketing strategy."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600/20 to-cyan-500/20 animate-pulse-glow" />
              <div className="relative glass-card rounded-3xl p-8 h-full flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center mb-6 shadow-2xl shadow-violet-500/30">
                  <span className="text-5xl font-bold text-white">K</span>
                </div>
                <h3 className="text-2xl font-bold mb-1">Khushbu</h3>
                <p className="text-muted text-sm mb-4">Growth Marketer & AI Automation Specialist</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1 text-xs rounded-full glass-card">B.Tech Mechanical</span>
                  <span className="px-3 py-1 text-xs rounded-full glass-card">Class of 2025</span>
                  <span className="px-3 py-1 text-xs rounded-full glass-card">1+ Yrs Experience</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4 text-muted leading-relaxed mb-8">
              <p>
                I&apos;m Khushbu — a B.Tech Mechanical Engineering graduate (2021–2025) who discovered
                my true passion at the intersection of technology, marketing, and business growth.
              </p>
              <p>
                While my engineering background gave me a strong analytical foundation and
                problem-solving mindset, I found myself drawn to the dynamic world of digital
                marketing, client relationship building, and AI automation.
              </p>
              <p>
                Today, I help businesses — from local shops to startups and fashion brands —
                grow their online presence, generate qualified leads, and automate their operations
                using cutting-edge AI tools and performance marketing strategies.
              </p>
              <p>
                My approach combines the precision of engineering with the creativity of marketing
                to deliver measurable, data-driven results for every client I work with.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <GlassCard key={item.title} delay={i * 0.1} className="!p-4">
                  <item.icon className="w-5 h-5 text-violet-500 mb-2" />
                  <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-muted leading-relaxed">{item.description}</p>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
