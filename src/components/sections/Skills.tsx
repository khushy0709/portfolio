"use client";

import { motion } from "framer-motion";
import { Code2, Megaphone, Briefcase } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SKILLS } from "@/lib/constants";

const categories = [
  {
    icon: Code2,
    title: "Technical Skills",
    skills: SKILLS.technical,
    color: "from-violet-600 to-purple-600",
  },
  {
    icon: Megaphone,
    title: "Marketing Skills",
    skills: SKILLS.marketing,
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Briefcase,
    title: "Business Skills",
    skills: SKILLS.business,
    color: "from-emerald-500 to-teal-600",
  },
];

export function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-max mx-auto">
        <SectionHeader
          label="Skills"
          title="Tools & Expertise"
          description="A diverse skill set spanning technology, marketing, and business development."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.15 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-5 shadow-lg`}>
                <cat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg glass-card hover:bg-violet-500/10 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
