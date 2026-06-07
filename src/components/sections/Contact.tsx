"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, Linkedin, Send, Calendar, CheckCircle } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="glow-orb w-[600px] h-[600px] bg-violet-600/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="container-max mx-auto relative">
        <SectionHeader
          label="Contact"
          title="Let's Build Something That Grows Your Business"
          description="Ready to take your business to the next level? Let's talk about your goals."
        />

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 text-sm text-muted hover:text-foreground transition-colors group"
                >
                  <div className="p-2.5 rounded-xl bg-violet-500/10 group-hover:bg-violet-500/20 transition-colors">
                    <Mail className="w-4 h-4 text-violet-500" />
                  </div>
                  {SITE.email}
                </a>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted hover:text-foreground transition-colors group"
                >
                  <div className="p-2.5 rounded-xl bg-green-500/10 group-hover:bg-green-500/20 transition-colors">
                    <MessageCircle className="w-4 h-4 text-green-500" />
                  </div>
                  WhatsApp Me
                </a>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted hover:text-foreground transition-colors group"
                >
                  <div className="p-2.5 rounded-xl bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors">
                    <Linkedin className="w-4 h-4 text-blue-500" />
                  </div>
                  LinkedIn Profile
                </a>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-violet-500/20">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-5 h-5 text-violet-500" />
                <h3 className="font-semibold">Book a Free Consultation</h3>
              </div>
              <p className="text-sm text-muted mb-4">
                Schedule a 30-minute discovery call to discuss your business goals.
              </p>
              <Button
                href={SITE.calendly}
                variant="outline"
                className="w-full"
              >
                <Calendar className="w-4 h-4" />
                Schedule on Calendly
              </Button>
              <p className="text-xs text-muted mt-2 text-center">
                Calendly integration placeholder — replace with your link
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle className="w-12 h-12 text-green-500 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
                  <p className="text-muted text-sm">
                    Thank you for reaching out. I&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl glass-card text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-shadow"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl glass-card text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-shadow"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full px-4 py-3 rounded-xl glass-card text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-shadow appearance-none"
                    >
                      <option value="">Select a service</option>
                      <option value="website">Website Development</option>
                      <option value="landing">Landing Page Design</option>
                      <option value="google-ads">Google Ads Management</option>
                      <option value="meta-ads">Meta Ads Management</option>
                      <option value="linkedin-ads">LinkedIn Ads</option>
                      <option value="ai-automation">AI Automation</option>
                      <option value="lead-gen">Lead Generation</option>
                      <option value="consulting">Business Consulting</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell me about your project and goals..."
                      className="w-full px-4 py-3 rounded-xl glass-card text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-shadow resize-none"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    <Send className="w-4 h-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
