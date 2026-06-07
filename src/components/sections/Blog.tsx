"use client";

import { Calendar, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { BLOG_POSTS } from "@/lib/constants";

export function Blog() {
  return (
    <section id="blog" className="section-padding">
      <div className="container-max mx-auto">
        <SectionHeader
          label="Blog"
          title="Insights & Resources"
          description="Tips, strategies, and insights on digital marketing, AI automation, and business growth."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, i) => (
            <GlassCard key={post.title} delay={i * 0.1} className="group cursor-pointer">
              <div className="h-40 rounded-xl bg-gradient-to-br from-violet-600/10 to-cyan-500/10 mb-4 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 ai-grid opacity-50" />
                <Calendar className="w-8 h-8 text-violet-500/40" />
                <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium rounded-md glass-card">
                  {post.category}
                </span>
              </div>
              <span className="text-xs text-muted">{post.date}</span>
              <h3 className="font-semibold mt-1 mb-2 group-hover:text-violet-500 transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-4">{post.excerpt}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-violet-500">
                Read More <ArrowRight className="w-4 h-4" />
              </span>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
