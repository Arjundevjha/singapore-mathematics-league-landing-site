/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Users, 
  Calendar, 
  ShieldCheck, 
  Trophy, 
  BookOpen, 
  ChevronRight, 
  Menu, 
  X,
  Instagram,
  Mail,
  ExternalLink,
  Lock,
  ArrowRight,
  Terminal,
  Cpu,
  Zap,
  Target
} from 'lucide-react';

const CornerDecor = () => (
  <>
    <div className="technical-corner corner-tl" />
    <div className="technical-corner corner-tr" />
    <div className="technical-corner corner-bl" />
    <div className="technical-corner corner-br" />
  </>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Rules', href: '#rules' },
    { name: 'Dates', href: '#dates' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-smal-dark/90 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group">
          <div className="bg-smal-primary text-white p-2 rounded-lg">
            <Calculator size={20} />
          </div>
          <span className="font-bold text-2xl tracking-tight text-white">
            SMaL<span className="text-smal-primary">2027</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="px-4 py-2 text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-smal-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </a>
          ))}
          <div className="w-px h-4 bg-white/10 mx-4" />
          <button className="bg-smal-primary/10 text-smal-primary border border-smal-primary/20 px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-smal-primary hover:text-white transition-all active:scale-95">
            Register Unit
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed inset-0 top-[60px] bg-smal-dark z-40 p-8 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-black tracking-tight text-white hover:text-smal-primary transition-colors italic"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/5 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-4 text-left group"
      >
        <span className="text-lg font-bold text-white group-hover:text-smal-primary transition-colors">{question}</span>
        <ChevronRight className={`text-smal-primary transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} size={20} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="text-slate-400 pb-6 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SectionHeader = ({ label, title, center = false }: { label: string, title: string, center?: boolean }) => (
  <div className={`mb-16 ${center ? 'text-center' : ''}`}>
    <div className={`mono-label mb-2 ${center ? 'justify-center' : ''} flex items-center gap-2`}>
      <span className="w-8 h-px bg-smal-primary" />
      {label}
    </div>
    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white italic">
      {title}
    </h2>
  </div>
);

const FeatureBox = ({ icon: Icon, title, description, delay = 0 }: { icon: any, title: string, description: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="math-card glass-panel p-8 relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 p-4 text-white/5 group-hover:text-smal-primary/10 transition-colors">
      <Icon size={120} strokeWidth={1} />
    </div>
    <div className="relative z-10">
      <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-smal-primary transition-colors">
        <Icon size={24} className="text-smal-primary" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
    </div>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-smal-dark text-gray-300 selection:bg-smal-red selection:text-white overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden hero-gradient math-grid math-overlay">
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-center">
          <div className="mb-12 relative">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-20 opacity-10 blur-[1px] select-none pointer-events-none">
              <span className="text-6xl font-serif">∫</span>
              <span className="text-6xl font-serif">∑</span>
              <span className="text-6xl font-serif">π</span>
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black tracking-tighter text-white italic leading-none uppercase z-10 relative"
            >
              Singapore<br/>
              Mathematics League
            </motion.h1>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="w-16 h-1 bg-smal-primary mx-auto mb-12"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-6 justify-center"
          >
            <button className="bg-smal-primary text-white px-10 py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:translate-y-[-2px] transition-all glow-primary flex items-center gap-3 group">
              Register Your Unit
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="#about" className="glass-panel text-white px-10 py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-all flex items-center gap-3">
              Learn More
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-smal-dark relative overflow-hidden">
        <div className="absolute left-0 top-0 text-[300px] font-black text-white/[0.02] select-none pointer-events-none -translate-x-1/2 translate-y-20">∑</div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <SectionHeader label="League Objective" title="Defining Academic Excellence" />
              <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                The Singapore Mathematics League (SMaL) is a non-profit initiative designed to foster high-level collaborative problem-solving. We move away from traditional competitive formats, prioritizing intuition, mental agility, and collective intellectual strength.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8">
                 {[
                   { icon: Target, title: "Pure Logic", text: "Problems crafted to test deep understanding rather than algorithmic memorization." },
                   { icon: Users, title: "Synergy", text: "Designed for units of 3 to 5 students. Collaboration is the key to victory." },
                 ].map((point, i) => (
                   <div key={i} className="space-y-4">
                     <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center rounded-lg">
                        <point.icon size={24} className="text-smal-primary" />
                     </div>
                     <h4 className="text-lg font-bold text-white italic tracking-tight">{point.title}</h4>
                     <p className="text-sm text-slate-500 leading-relaxed">{point.text}</p>
                   </div>
                 ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] glass-panel p-8 rounded-2xl flex flex-col justify-center text-center relative overflow-hidden">
                 <div className="absolute inset-0 math-overlay opacity-10" />
                 <BookOpen size={64} className="mx-auto mb-6 text-smal-primary opacity-50" />
                 <h3 className="text-2xl font-black text-white mb-4 italic uppercase">The Crucible</h3>
                 <p className="text-slate-500 text-sm italic">
                   "Mathematics is the music of reason. At SMaL, we play at the highest tempo."
                 </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rules Section */}
      <section id="rules" className="py-32 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="Official Protocol" title="Rules and Regulations" center />
          
          <div className="grid lg:grid-cols-1 gap-12">
            {/* TL;DR Section */}
            <div className="glass-panel p-10 rounded-2xl border-smal-primary/20 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Zap size={100} />
              </div>
              <h3 className="text-2xl font-black text-white mb-8 italic uppercase flex items-center gap-3">
                <Zap className="text-smal-primary" />
                1. The TL;DR
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-4">
                  <li className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-smal-primary mt-2 shrink-0" />
                    <p className="text-sm font-medium text-slate-300"><span className="text-white font-bold">Team Format:</span> You will compete in teams of 3 to 5 students.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-smal-primary mt-2 shrink-0" />
                    <p className="text-sm font-medium text-slate-300"><span className="text-white font-bold">Single Stage:</span> SMaL is entirely online. There are no Grand Finals for this edition.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-smal-primary mt-2 shrink-0" />
                    <p className="text-sm font-medium text-slate-300"><span className="text-white font-bold">Task Unlocking:</span> Your team can only view up to 4 problems at once. Solve or skip to unlock new ones.</p>
                  </li>
                </ul>
                <ul className="space-y-4">
                  <li className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-smal-primary mt-2 shrink-0" />
                    <p className="text-sm font-medium text-slate-300"><span className="text-white font-bold">Answers & Workings:</span> All answers are integers. Full workings must be submitted after the contest ends.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-smal-primary mt-2 shrink-0" />
                    <p className="text-sm font-medium text-slate-300"><span className="text-white font-bold">Integrity:</span> No computational software or GenAI. Internet allowed only for concepts/notes.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-smal-primary mt-2 shrink-0" />
                    <p className="text-sm font-medium text-slate-300"><span className="text-white font-bold">Screen Recording:</span> Every participant must record their screens for the entire duration.</p>
                  </li>
                </ul>
              </div>
            </div>

            {/* Detailed Rules */}
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="glass-panel p-8 rounded-xl border-white/5">
                  <h4 className="text-white font-bold uppercase italic mb-4 flex items-center gap-2">
                    <Calendar className="text-smal-primary" size={18} />
                    2. Schedule
                  </h4>
                  <p className="text-sm text-slate-400 mb-4">First edition held entirely online:</p>
                  <div className="bg-white/5 p-4 rounded-lg font-mono text-xs">
                    <div className="text-smal-primary mb-1">SMaL 2027 Contest</div>
                    <div className="text-white">Date TBD // 2027</div>
                    <div className="text-slate-500">9:00 AM – 1:00 PM (GMT+8)</div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-4 italic">Note: Rankings are determined by this single event.</p>
                </div>

                <div className="glass-panel p-8 rounded-xl border-white/5">
                  <h4 className="text-white font-bold uppercase italic mb-4 flex items-center gap-2">
                    <Users className="text-smal-primary" size={18} />
                    3. Eligibility
                  </h4>
                  <ul className="space-y-3 text-sm text-slate-400">
                    <li>• Current students in Singapore secondary or pre-university institutions.</li>
                    <li>• Teams of 3, 4, or 5 members.</li>
                    <li>• Single unified division for all participants.</li>
                    <li>• Cross-institution teams are permitted.</li>
                  </ul>
                </div>
              </div>

              <div className="glass-panel p-10 rounded-2xl border-white/5">
                <h4 className="text-xl font-bold text-white uppercase italic mb-8 flex items-center gap-3">
                  <Target className="text-smal-primary" size={24} />
                  4. Contest Format
                </h4>
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div>
                      <h5 className="text-white font-bold text-sm mb-2 uppercase">4.1 The Problems</h5>
                      <p className="text-xs text-slate-500 leading-relaxed">Logic, algebra, geometry, combinatorics, and number theory. All answers are integers formatted exactly as specified.</p>
                    </div>
                    <div>
                      <h5 className="text-white font-bold text-sm mb-2 uppercase">4.2 Unlocking Problems</h5>
                      <p className="text-xs text-slate-500 leading-relaxed">Concurrent access to 4 problems. Solve or skip to unlock new ones from a selection of titles and point values.</p>
                    </div>
                    <div>
                      <h5 className="text-white font-bold text-sm mb-2 uppercase">4.4 Skipping Problems</h5>
                      <p className="text-xs text-slate-500 leading-relaxed">No point penalty for skipping. Skipped problems are permanently locked and cannot be re-attempted.</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                     <div>
                      <h5 className="text-white font-bold text-sm mb-2 uppercase">4.3 Submitting Answers & Scoring</h5>
                      <p className="text-xs text-slate-500 leading-relaxed">Instant validation. Points awarded for correct answers. Incorrect attempts reduce potential reward down to a minimum of 1 point.</p>
                      <div className="mt-3 p-3 bg-black/40 rounded border border-white/5 text-[10px] font-mono">
                        <div className="flex justify-between border-b border-white/10 pb-1 mb-1">
                          <span>Attempts</span>
                          <span>Reward (-1 per)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>0</span>
                          <span className="text-smal-primary">Full Pts</span>
                        </div>
                        <div className="flex justify-between">
                          <span>1+</span>
                          <span>Decremental</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="text-white font-bold text-sm mb-2 uppercase">4.5 Submitting Workings</h5>
                      <p className="text-xs text-slate-500 leading-relaxed">Handwritten workings or digital notes must be submitted post-contest. Level 3 & 4 questions may require immediate submission upon solving.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                 <div className="glass-panel p-8 rounded-xl border-white/5">
                  <h4 className="text-white font-bold uppercase italic mb-4 flex items-center gap-2">
                    <Trophy className="text-smal-primary" size={18} />
                    5. Scoreboard & Awards
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <h5 className="text-slate-300 font-bold text-xs mb-1">5.1 Scoreboard</h5>
                      <p className="text-[11px] text-slate-500 leading-relaxed">Live scoreboard frozen for the final 30 minutes. Final results updated post-freeze.</p>
                    </div>
                    <div>
                      <h5 className="text-slate-300 font-bold text-xs mb-1">5.2 Awards</h5>
                      <ul className="text-[11px] text-slate-500 space-y-1">
                        <li>• <span className="text-smal-primary font-bold italic">Gold:</span> Top 10% of teams.</li>
                        <li>• <span className="text-white font-bold italic">Silver:</span> Next 20% of teams.</li>
                        <li>• <span className="text-gray-400 font-bold italic">Bronze:</span> Next 30% of teams.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="glass-panel p-8 rounded-xl border-white/5 relative overflow-hidden">
                  <ShieldCheck className="absolute -bottom-4 -right-4 text-white/5" size={100} />
                  <h4 className="text-white font-bold uppercase italic mb-4 flex items-center gap-2">
                    <ShieldCheck className="text-smal-primary" size={18} />
                    6. Regulations & Integrity
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <h5 className="text-slate-300 font-bold text-xs mb-1">6.1 Resources</h5>
                      <p className="text-[11px] text-slate-500 leading-relaxed">Computational software and AI tools are strictly prohibited. External communication is forbidden.</p>
                    </div>
                    <div>
                      <h5 className="text-slate-300 font-bold text-xs mb-1">6.2 Screen Recording</h5>
                      <p className="text-[11px] text-slate-500 leading-relaxed">Mandatory recording of all devices for the entire duration. Must be kept for audit purposes.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-xl border-smal-primary/10 text-center">
                <p className="text-xs text-slate-500 italic">
                  "By registering for SMaL, you and your team agree to play by the rules outlined above."
                </p>
                <div className="mt-4 flex justify-center gap-4">
                  <a href="mailto:contactsgmathematicsleague@gmail.com" className="text-[10px] font-mono text-smal-primary hover:underline">
                    Questions? contactsgmathematicsleague@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FAQ Section */}
      <section id="faq" className="py-32 bg-smal-dark relative overflow-hidden">
        <div className="absolute right-0 bottom-0 text-[300px] font-black text-white/[0.01] select-none pointer-events-none translate-x-1/2 translate-y-1/2">∫</div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <SectionHeader label="Questions" title="Frequently Asked Questions" center />
          
          <div className="space-y-2">
            {[
              { 
                q: "What is the team size for SMaL?", 
                a: "A 'Unit' consists of 3 to 5 students. We believe this range allows for diverse strategic delegation without compromising efficiency." 
              },
              { 
                q: "Can I use Python or Desmos for the competition?", 
                a: "No. The SMaL is a test of manual computation and mathematical intuition. The use of any software tool is strictly prohibited and results in immediate disqualification." 
              },
              { 
                q: "What is the level of difficulty?", 
                a: "Problems range from IMO-shortlist level difficulty to creative puzzles that require no advanced theorem knowledge, but deep lateral thinking." 
              },
              { 
                q: "How is the competition conducted?", 
                a: "The competition is hosted on our secure digital platform. Units log in together and work on a synchronized problem set with real-time leaderboard updates." 
              },
              { 
                q: "Is there a registration fee?", 
                a: "As a non-profit initiative for students by students, registration is free of charge for the 2027 season." 
              }
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="dates" className="py-32 bg-slate-900 relative">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader label="Event Schedule" title="Timeline of Competition" center />
          
          <div className="space-y-12 relative before:absolute before:left-6 before:top-0 before:bottom-0 before:w-px before:bg-white/10">
             {[
               { date: "Q4 2026", title: "Registration Phase", status: "PENDING", desc: "Digital registration window opens for all eligible teams." },
               { date: "Q1 2027", title: "Final Validation", status: "PENDING", desc: "Final list of participants verified and rosters finalized." },
               { date: "2027 TBD", title: "League Commences", status: "ACTIVE", desc: "The inaugural Singapore Mathematics League session commences for all registered units." }
             ].map((evt, i) => (
                <div key={i} className="relative pl-16 group">
                   <div className={`absolute left-[18px] top-1 w-3 h-3 rounded-full border-2 border-smal-dark z-10 transition-colors ${evt.status === 'ACTIVE' ? 'bg-smal-primary animate-pulse border-smal-primary/40' : 'bg-slate-700'}`} />
                   <div className="glass-panel p-8 group-hover:border-white/10 transition-all rounded-xl">
                      <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                         <div>
                            <div className="text-smal-primary font-mono text-[10px] font-black mb-1">{evt.date}</div>
                            <h4 className="text-xl font-bold text-white italic">{evt.title}</h4>
                         </div>
                         <div className={`text-[10px] font-mono px-2 py-1 border rounded ${evt.status === 'ACTIVE' ? 'border-smal-primary text-smal-primary' : 'border-white/10 text-slate-600'}`}>
                            {evt.status}
                         </div>
                      </div>
                      <p className="text-sm text-slate-500">{evt.desc}</p>
                   </div>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-smal-dark text-slate-500 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-smal-primary text-white p-1.5 rounded">
                  <Calculator size={18} />
                </div>
                <span className="font-bold text-xl tracking-tight text-white">SMaL<span className="text-smal-primary">2027</span></span>
              </div>
              <p className="text-sm leading-relaxed mb-8 opacity-60">
                A non-profit initiative dedicated to the gamification of high-level mathematics for students in Singapore. 
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-8 h-8 flex items-center justify-center bg-white/5 rounded hover:bg-smal-primary hover:text-white transition-all">
                  <Instagram size={16} />
                </a>
                <a href="mailto:contactsgmathematicsleague@gmail.com" className="w-8 h-8 flex items-center justify-center bg-white/5 rounded hover:bg-smal-primary hover:text-white transition-all">
                  <Mail size={16} />
                </a>
              </div>
            </div>
            
            <div>
               <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-8">Navigation</h4>
               <ul className="space-y-4 text-xs">
                  <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                  <li><a href="#rules" className="hover:text-white transition-colors">Rules</a></li>
                  <li><a href="#dates" className="hover:text-white transition-colors">Dates</a></li>
                  <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
               </ul>
            </div>

            <div>
               <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-8">Resources</h4>
               <ul className="space-y-4 text-xs">
                  <li><span className="opacity-30 cursor-not-allowed italic">Archive</span></li>
                  <li><span className="opacity-30 cursor-not-allowed italic">Leaderboard</span></li>
                  <li><a href="#faq" className="hover:text-white transition-colors">Help Center</a></li>
               </ul>
            </div>

            <div>
               <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-8">Contact</h4>
               <a href="mailto:contactsgmathematicsleague@gmail.com" className="text-xs hover:text-white transition-colors break-all">
                  contactsgmathematicsleague@gmail.com
               </a>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-widest opacity-30">
            <p>© 2027 Singapore Mathematics League // Academic Initiative</p>
            <p>Designed for the next generation of mathematical talent</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
