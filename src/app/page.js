"use client";

import React, { useState } from "react";
import { 
  Briefcase, 
  GraduationCap, 
  EnvelopeSimple, 
  Phone, 
  LinkedinLogo, 
  Globe, 
  User,
  Users,
  Compass,
  Cpu,
  Monitor,
  PhoneCall,
  CheckCircle
} from "@phosphor-icons/react";

export default function Home() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("yoginder_bisht1963@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("+61421028631");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#0B0F17] overflow-hidden text-gray-100 selection:bg-brand-gold selection:text-dark-bg">
      {/* Glow Orbs */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-brand-gold/10 blur-[120px] pointer-events-none animate-float-slow" />
      <div className="absolute bottom-20 left-10 w-[350px] h-[350px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none animate-float-delayed" />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0B0F17]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-heading text-xl font-bold tracking-tight">
            <span className="text-brand-gold">Y</span>B
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#about" className="hover:text-brand-gold transition-colors">About</a>
            <a href="#experience" className="hover:text-brand-gold transition-colors">Experience</a>
            <a href="#expertise" className="hover:text-brand-gold transition-colors">Expertise</a>
            <a href="#education" className="hover:text-brand-gold transition-colors">Education</a>
            <a href="#contact" className="px-4 py-2 rounded-full bg-brand-gold text-dark-bg font-semibold hover:bg-brand-gold-hover hover:scale-[1.02] active:scale-[0.98] transition-all">
              Get in Touch
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-gold/15 border border-brand-gold/20 text-brand-gold text-xs font-semibold uppercase tracking-wider">
              Executive Leader
            </span>
            <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
              Yoginder S Bisht
            </h1>
            <p className="font-heading text-xl md:text-2xl text-brand-gold font-medium">
              COO | CEO | Director | Managing Director
            </p>
            <p className="text-lg text-gray-300 max-w-2xl">
              Specializing in Business Operations & International Marketing. Over 35 years of global management experience driving success in major industries.
            </p>
            
            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <Globe size={18} className="text-brand-gold" />
                Deanside, Victoria, Australia
              </span>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#contact" className="px-6 py-3 rounded-full bg-brand-gold text-dark-bg font-semibold hover:bg-brand-gold-hover hover:shadow-lg hover:shadow-brand-gold/10 transition-all">
                Contact Me
              </a>
              <a 
                href="https://www.linkedin.com/in/yoginder-s-bisht-0824272/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/5 font-semibold hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <LinkedinLogo size={20} className="text-brand-gold" />
                LinkedIn Profile
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-72 h-72 rounded-3xl border border-brand-gold/20 p-2 bg-gradient-to-br from-brand-gold/10 to-transparent">
              <div className="w-full h-full rounded-2xl bg-dark-card flex flex-col items-center justify-center border border-white/5 p-6 text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-brand-gold font-heading text-3xl font-extrabold shadow-lg shadow-brand-gold/10">
                  YB
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg">Yoginder S Bisht</h3>
                  <p className="text-xs text-brand-gold mt-1">Global Operations</p>
                </div>
                <div className="w-full border-t border-white/5 pt-4 flex justify-around text-xs text-gray-400">
                  <div>
                    <span className="block font-bold text-white text-lg">35+</span>
                    <span>Years Exp</span>
                  </div>
                  <div>
                    <span className="block font-bold text-white text-lg">3</span>
                    <span>Regions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-dark-card/30 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">About Me</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold">Bridging Engineering and Executive Management</h2>
              <p className="text-gray-300 leading-relaxed">
                I am a professional engineer with a Master’s degree in Marketing. This background helps me combine systematic, technical problem-solving with high-level corporate strategies and business operations.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Throughout my 35-year career, I have managed large teams and directed complex projects. My leadership experience covers various industries, including office information systems and telecommunications.
              </p>
              <p className="text-gray-300 leading-relaxed">
                I have a strong international background, having successfully managed business units and expansion programs across **India**, **South Asia**, and **Africa**.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-dark-card border border-white/5 space-y-2">
                <Briefcase size={28} className="text-brand-gold" />
                <h4 className="font-heading font-semibold text-white">35+ Years</h4>
                <p className="text-xs text-gray-400">Leading corporate divisions and business setups globally.</p>
              </div>
              <div className="p-6 rounded-2xl bg-dark-card border border-white/5 space-y-2">
                <Globe size={28} className="text-brand-gold" />
                <h4 className="font-heading font-semibold text-white">Global Exposure</h4>
                <p className="text-xs text-gray-400">Direct operations in India, South Asia, and Africa.</p>
              </div>
              <div className="p-6 rounded-2xl bg-dark-card border border-white/5 space-y-2">
                <Users size={28} className="text-brand-gold" />
                <h4 className="font-heading font-semibold text-white">Team Leadership</h4>
                <p className="text-xs text-gray-400">Managed large, diverse, and cross-functional teams.</p>
              </div>
              <div className="p-6 rounded-2xl bg-dark-card border border-white/5 space-y-2">
                <Compass size={28} className="text-brand-gold" />
                <h4 className="font-heading font-semibold text-white">Strategic Advisor</h4>
                <p className="text-xs text-gray-400">Restructuring, telecom builds, and market entries.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Career Timeline</span>
          <h2 class="font-heading text-3xl md:text-4xl font-bold">Leading Global Brands</h2>
          <p className="text-gray-400">A look back at some of the prominent companies where I have driven business success.</p>
        </div>

        <div className="relative max-w-3xl mx-auto border-l-2 border-brand-gold/20 pl-8 space-y-12">
          {/* Minosha India */}
          <div className="relative group">
            <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-brand-gold border-4 border-[#0B0F17] group-hover:scale-125 transition-transform" />
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 space-y-2 hover:border-brand-gold/30 hover:shadow-lg hover:shadow-brand-gold/5 transition-all">
              <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider">Current Role</span>
              <h3 className="font-heading text-xl font-bold text-white">Director & Business Operations</h3>
              <p className="text-sm font-semibold text-gray-400">Minosha India Ltd</p>
              <p className="text-gray-300 text-sm">
                Managing executive business operations, directing corporate strategy, and driving organizational growth.
              </p>
            </div>
          </div>

          {/* Xerox */}
          <div className="relative group">
            <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-brand-gold border-4 border-[#0B0F17] group-hover:scale-125 transition-transform" />
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 space-y-2 hover:border-brand-gold/30 hover:shadow-lg hover:shadow-brand-gold/5 transition-all">
              <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider">Executive Experience</span>
              <h3 className="font-heading text-xl font-bold text-white">Senior Operations Leadership</h3>
              <p className="text-sm font-semibold text-gray-400">Xerox</p>
              <p className="text-gray-300 text-sm">
                Directed office information systems business, managed operational goals, and scaled team delivery.
              </p>
            </div>
          </div>

          {/* Intel */}
          <div className="relative group">
            <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-brand-gold border-4 border-[#0B0F17] group-hover:scale-125 transition-transform" />
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 space-y-2 hover:border-brand-gold/30 hover:shadow-lg hover:shadow-brand-gold/5 transition-all">
              <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider">Executive Experience</span>
              <h3 className="font-heading text-xl font-bold text-white">Operations and Strategic Initiatives</h3>
              <p className="text-sm font-semibold text-gray-400">Intel</p>
              <p className="text-gray-300 text-sm">
                Coordinated large setups, technological alignment, and localized business operations.
              </p>
            </div>
          </div>

          {/* Vimeo */}
          <div className="relative group">
            <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-brand-gold border-4 border-[#0B0F17] group-hover:scale-125 transition-transform" />
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 space-y-2 hover:border-brand-gold/30 hover:shadow-lg hover:shadow-brand-gold/5 transition-all">
              <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider">Executive Experience</span>
              <h3 className="font-heading text-xl font-bold text-white">Business Leadership</h3>
              <p className="text-sm font-semibold text-gray-400">Vimeo</p>
              <p className="text-gray-300 text-sm">
                Developed operational partnerships and oversaw expansion metrics across regional territories.
              </p>
            </div>
          </div>

          {/* Beco & Beaten */}
          <div className="relative group">
            <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-brand-gold border-4 border-[#0B0F17] group-hover:scale-125 transition-transform" />
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 space-y-2 hover:border-brand-gold/30 hover:shadow-lg hover:shadow-brand-gold/5 transition-all">
              <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider">Executive Experience</span>
              <h3 className="font-heading text-xl font-bold text-white">Operations Consulting & Telecom Projects</h3>
              <p className="text-sm font-semibold text-gray-400">Beco & Beaten</p>
              <p className="text-gray-300 text-sm">
                Managed telecommunications infrastructure deployments, office information workflows, and systems execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 bg-dark-card/30 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Core Skills</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold">Areas of Expertise</h2>
            <p className="text-gray-400">A summary of the core professional skill sets acquired over a 35+ year career.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Skill 1 */}
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 hover:border-brand-gold/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center text-brand-gold mb-4 group-hover:scale-110 transition-transform">
                <Briefcase size={24} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-white mb-2">Business Management</h3>
              <p className="text-sm text-gray-400">
                Strategic planning, financial alignment, and organizational efficiency to drive continuous growth.
              </p>
            </div>

            {/* Skill 2 */}
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 hover:border-brand-gold/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center text-brand-gold mb-4 group-hover:scale-110 transition-transform">
                <Globe size={24} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-white mb-2">International Marketing</h3>
              <p className="text-sm text-gray-400">
                Analyzing markets, deploying brand initiatives, and heading expansions across India, South Asia, and Africa.
              </p>
            </div>

            {/* Skill 3 */}
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 hover:border-brand-gold/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center text-brand-gold mb-4 group-hover:scale-110 transition-transform">
                <Users size={24} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-white mb-2">Leadership & Team Building</h3>
              <p className="text-sm text-gray-400">
                Directing large operations, mentoring senior managers, and aligning diverse functional teams.
              </p>
            </div>

            {/* Skill 4 */}
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 hover:border-brand-gold/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center text-brand-gold mb-4 group-hover:scale-110 transition-transform">
                <Monitor size={24} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-white mb-2">Office Info Systems</h3>
              <p className="text-sm text-gray-400">
                Deploying modern information management workflows to optimize day-to-day corporate communication.
              </p>
            </div>

            {/* Skill 5 */}
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 hover:border-brand-gold/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center text-brand-gold mb-4 group-hover:scale-110 transition-transform">
                <Cpu size={24} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-white mb-2">Telecom Projects</h3>
              <p className="text-sm text-gray-400">
                Planning infrastructure, overseeing installations, and implementing robust telecommunication architectures.
              </p>
            </div>

            {/* Skill 6 */}
            <div className="p-6 rounded-2xl bg-dark-card border border-white/5 hover:border-brand-gold/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center text-brand-gold mb-4 group-hover:scale-110 transition-transform">
                <Compass size={24} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-white mb-2">Geographical Strategy</h3>
              <p className="text-sm text-gray-400">
                Customizing business models to match unique regulations and consumer behavior in South Asia and Africa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Academic Credentials</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold">Education</h2>
          <p className="text-gray-400">The technical and analytical foundations of my executive business career.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* MIT */}
          <div className="p-8 rounded-2xl bg-dark-card border border-white/5 hover:border-brand-gold/30 transition-all text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-gold mx-auto">
              <GraduationCap size={32} />
            </div>
            <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider">Master's Degree</span>
            <h3 className="font-heading text-2xl font-bold text-white">MIT</h3>
            <p className="text-gray-400 text-sm">
              Focus on global marketing strategy, corporate business models, and international trade operations.
            </p>
          </div>

          {/* Deendayal University */}
          <div className="p-8 rounded-2xl bg-dark-card border border-white/5 hover:border-brand-gold/30 transition-all text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-gold mx-auto">
              <GraduationCap size={32} />
            </div>
            <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider">Bachelor of Engineering</span>
            <h3 className="font-heading text-2xl font-bold text-white">Deendayal University</h3>
            <p className="text-gray-400 text-sm">
              Acquired critical analytical problem-solving models and structural engineering methodologies.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-dark-card/30 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Get In Touch</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold">Let's Discuss New Opportunities</h2>
              <p className="text-gray-300 leading-relaxed">
                If you are looking for executive leadership, advisory roles, strategic operational reviews, or telecommunication consultancies, feel free to reach out directly.
              </p>
              
              <div className="space-y-4 pt-4">
                {/* Email link */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-card border border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-brand-gold/15 flex items-center justify-center text-brand-gold">
                    <EnvelopeSimple size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block text-xs text-gray-500 uppercase font-semibold">Email</span>
                    <a href="mailto:yoginder_bisht1963@gmail.com" className="block text-sm font-semibold hover:text-brand-gold truncate">
                      yoginder_bisht1963@gmail.com
                    </a>
                  </div>
                  <button 
                    onClick={handleCopyEmail}
                    className="text-xs text-brand-gold font-semibold hover:text-brand-gold-hover px-3 py-1.5 rounded bg-white/5 active:scale-95 transition-all"
                  >
                    {copiedEmail ? "Copied!" : "Copy"}
                  </button>
                </div>

                {/* Phone link */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-card border border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-brand-gold/15 flex items-center justify-center text-brand-gold">
                    <Phone size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block text-xs text-gray-500 uppercase font-semibold">Phone</span>
                    <a href="tel:+61421028631" className="block text-sm font-semibold hover:text-brand-gold">
                      +61 421 028 631
                    </a>
                  </div>
                  <button 
                    onClick={handleCopyPhone}
                    className="text-xs text-brand-gold font-semibold hover:text-brand-gold-hover px-3 py-1.5 rounded bg-white/5 active:scale-95 transition-all"
                  >
                    {copiedPhone ? "Copied!" : "Copy"}
                  </button>
                </div>

                {/* LinkedIn link */}
                <a 
                  href="https://www.linkedin.com/in/yoginder-s-bisht-0824272/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-4 p-4 rounded-xl bg-dark-card border border-white/5 hover:border-brand-gold/20 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-gold/15 flex items-center justify-center text-brand-gold group-hover:scale-105 transition-transform">
                    <LinkedinLogo size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-gray-500 uppercase font-semibold">LinkedIn</span>
                    <span className="text-sm font-semibold group-hover:text-brand-gold transition-colors">
                      Yoginder S Bisht
                    </span>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-8 rounded-2xl bg-dark-card border border-white/5 space-y-6">
                <h3 className="font-heading font-semibold text-lg text-white">Send Direct Message</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-gray-400">Name</label>
                    <input type="text" placeholder="Your Name" disabled className="w-full bg-[#0B0F17]/50 border border-white/5 rounded-lg px-4 py-2.5 text-sm cursor-not-allowed opacity-50" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-gray-400">Email Address</label>
                    <input type="email" placeholder="you@example.com" disabled className="w-full bg-[#0B0F17]/50 border border-white/5 rounded-lg px-4 py-2.5 text-sm cursor-not-allowed opacity-50" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-gray-400">Message</label>
                    <textarea rows={4} placeholder="Your message details..." disabled className="w-full bg-[#0B0F17]/50 border border-white/5 rounded-lg px-4 py-2.5 text-sm cursor-not-allowed opacity-50" />
                  </div>
                  <a 
                    href="mailto:yoginder_bisht1963@gmail.com?subject=Contact%20from%20Portfolio" 
                    className="block w-full text-center py-3 rounded-xl bg-brand-gold text-dark-bg font-semibold hover:bg-brand-gold-hover hover:scale-[1.01] active:scale-[0.99] transition-all"
                  >
                    Open Email Application
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Yoginder S Bisht. All rights reserved.</p>
          <p>Deanside, Victoria, Australia</p>
        </div>
      </footer>
    </div>
  );
}
