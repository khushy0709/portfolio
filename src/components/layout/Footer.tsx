import { Linkedin, Mail, MessageCircle, Github } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02]">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
                <span className="text-sm font-bold text-white">K</span>
              </div>
              <span className="font-bold text-lg">{SITE.name}</span>
            </a>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Helping businesses grow with AI, automation, and performance marketing.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>Website Development</li>
              <li>Digital Marketing</li>
              <li>AI Automation</li>
              <li>Lead Generation</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Connect</h4>
            <div className="flex gap-3">
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl glass-card hover:bg-violet-500/10 hover:text-violet-500 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl glass-card hover:bg-violet-500/10 hover:text-violet-500 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2.5 rounded-xl glass-card hover:bg-green-500/10 hover:text-green-500 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="p-2.5 rounded-xl glass-card hover:bg-violet-500/10 hover:text-violet-500 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">{SITE.email}</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            &copy; {currentYear} {SITE.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted">
            Built with Next.js, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
