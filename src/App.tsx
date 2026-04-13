/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { 
  Play, 
  TrendingUp, 
  Zap, 
  Film, 
  BarChart3, 
  Instagram, 
  Mail, 
  MessageSquare,
  ArrowUpRight,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from './lib/utils';

// Mock data for the growth chart
const chartData = [
  { name: 'Week 1', retention: 45 },
  { name: 'Week 2', retention: 52 },
  { name: 'Week 3', retention: 48 },
  { name: 'Week 4', retention: 65 },
  { name: 'Week 5', retention: 72 },
  { name: 'Week 6', retention: 88 },
  { name: 'Week 7', retention: 94 },
];

const portfolioItems = [
  {
    title: "Viral Hooks",
    category: "Retention Engineering",
    description: "The first 3 seconds that stop the scroll.",
    image: "https://picsum.photos/seed/hook/600/400",
    size: "large",
    metrics: "85% Avg. Retention"
  },
  {
    title: "Hormozi-Style",
    category: "Fast-Paced",
    description: "Clean captions and high-energy icons.",
    image: "https://picsum.photos/seed/hormozi-edit/400/400",
    size: "small",
    metrics: "2.4M+ Views"
  },
  {
    title: "Cinematic Shorts",
    category: "VFX & Grading",
    description: "Premium color grading and smooth transitions.",
    image: "https://picsum.photos/seed/cinema/400/400",
    size: "small",
    metrics: "High CTR"
  },
  {
    title: "Documentary Style",
    category: "Storytelling",
    description: "Deep narrative flow for long-form shorts.",
    image: "https://picsum.photos/seed/doc/600/400",
    size: "medium",
    metrics: "12k+ Shares"
  }
];

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className={cn("relative", className)}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-cyber-black selection:bg-neon-cyan selection:text-black overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-cyber-black/50 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-neon-cyan rounded-lg flex items-center justify-center">
            <Zap className="text-black w-5 h-5 fill-current" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter">ALI.EDIT</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
          <a href="#portfolio" className="relative group transition-colors hover:text-white">
            Portfolio
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-cyan transition-all duration-300 group-hover:w-full shadow-[0_0_10px_#00f3ff]" />
          </a>
          <a href="#metrics" className="relative group transition-colors hover:text-white">
            Metrics
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-pink transition-all duration-300 group-hover:w-full shadow-[0_0_10px_#ff00ff]" />
          </a>
          <a href="#hire" className="relative group transition-colors hover:text-white">
            Process
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full shadow-[0_0_10px_#fff]" />
          </a>
        </div>
        <a 
          href="https://wa.me/918187989995" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-5 py-2 bg-white text-black rounded-full text-sm font-bold hover:bg-neon-cyan transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(0,243,255,0.4)]"
        >
          Hire Me <ArrowUpRight className="w-4 h-4" />
        </a>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-cyan/10 blur-[80px] rounded-full will-change-[filter]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-pink/10 blur-[80px] rounded-full will-change-[filter]" />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Background 3D Floating Graph */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: [0.1, 0.2, 0.1],
                y: [0, -15, 0],
                rotate: [-2, 2, -2]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute -top-10 -left-10 w-full h-full pointer-events-none z-0"
            >
              <svg viewBox="0 0 400 200" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="graphGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="100%" stopColor="#00f3ff" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <motion.path
                  d="M 0 180 Q 50 170 100 140 T 200 100 T 300 40 T 400 10"
                  fill="none"
                  stroke="url(#graphGradient)"
                  strokeWidth="4"
                  filter="url(#glow)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
                <text x="320" y="30" fill="#00f3ff" fontSize="12" fontWeight="bold" className="font-display">WATCH TIME</text>
              </svg>
            </motion.div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-neon-cyan mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
                </span>
                Available for new projects
              </div>
              <motion.h1 
                whileHover="hover"
                className="text-5xl md:text-7xl font-display font-black leading-[0.9] tracking-tighter mb-6 uppercase drop-shadow-[0_0_15px_rgba(0,243,255,0.8)] relative group cursor-default will-change-[filter,transform]"
              >
                <span className="relative z-10">I don’t just edit videos.</span> <br />
                <span className="text-neon-cyan relative z-10">I engineer retention.</span>
                
                {/* Glitch layers */}
                <motion.span 
                  variants={{ hover: { x: 2, y: -2, opacity: 0.5 } }}
                  className="absolute top-0 left-0 -z-10 text-neon-pink opacity-0 transition-all duration-75 select-none pointer-events-none"
                >
                  I don’t just edit videos. <br /> I engineer retention.
                </motion.span>
                <motion.span 
                  variants={{ hover: { x: -2, y: 2, opacity: 0.5 } }}
                  className="absolute top-0 left-0 -z-10 text-neon-cyan opacity-0 transition-all duration-75 select-none pointer-events-none"
                >
                  I don’t just edit videos. <br /> I engineer retention.
                </motion.span>
              </motion.h1>
              <p className="text-lg md:text-xl text-white/60 max-w-xl mb-10 leading-relaxed">
                Specializing in high-retention editing that captured millions of views for top-tier creators. I don't just edit; I engineer attention.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://wa.me/918187989995" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-neon-cyan text-black font-bold rounded-xl hover:shadow-[0_0_30px_rgba(0,243,255,0.4)] transition-all flex items-center gap-2"
                >
                  Book Your Edit Slot <ChevronRight className="w-5 h-5" />
                </a>
                <button className="px-8 py-4 bg-white/5 border border-white/10 font-bold rounded-xl hover:bg-white/10 transition-all">
                  View Portfolio
                </button>
              </div>
            </div>
          </motion.div>

          <div className="relative flex justify-center items-center">
            <TiltCard className="w-full max-w-md aspect-square">
              <motion.div 
                className="w-full h-full glass-card flex items-center justify-center relative group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                {/* 3D Play Button */}
                <div className="relative z-10 w-32 h-32 bg-neon-cyan rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(0,243,255,0.5)] group-hover:scale-110 transition-transform duration-500">
                  <Play className="w-12 h-12 text-black fill-current ml-1" />
                </div>
                
                {/* Decorative Rings */}
                <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_10s_linear_infinite] will-change-transform" />
                <div className="absolute inset-4 border border-neon-cyan/20 rounded-full animate-[spin_15s_linear_infinite_reverse] will-change-transform" />
                <div className="absolute inset-8 border border-white/5 rounded-full animate-[spin_20s_linear_infinite] will-change-transform" />

                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-10 right-10 glass-card p-3 flex items-center gap-2"
                >
                  <TrendingUp className="w-4 h-4 text-neon-cyan" />
                  <span className="text-xs font-bold">+85% Retention</span>
                </motion.div>
                
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-10 left-10 glass-card p-3 flex items-center gap-2"
                >
                  <Zap className="w-4 h-4 text-neon-pink" />
                  <span className="text-xs font-bold">Viral Pacing</span>
                </motion.div>
              </motion.div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section id="portfolio" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">The Work</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A selection of high-impact edits designed for maximum retention and engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {portfolioItems.map((item, i) => (
            <motion.div
              key={i}
              initial="initial"
              whileHover="hover"
              variants={{
                initial: { y: 0 },
                hover: { y: -10 }
              }}
              className={cn(
                "group relative overflow-hidden rounded-3xl glass-card border-white/10",
                item.size === "large" ? "md:col-span-2 md:row-span-2" : "",
                item.size === "medium" ? "md:col-span-2" : ""
              )}
            >
              <motion.img 
                src={item.image} 
                alt={item.title} 
                variants={{
                  initial: { scale: 1, y: 0 },
                  hover: { scale: 1.1, y: 10 }
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity will-change-transform"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 rounded-full bg-neon-cyan/20 text-neon-cyan text-[10px] font-bold uppercase tracking-widest border border-neon-cyan/30">
                    {item.category}
                  </span>
                  <motion.span 
                    variants={{
                      initial: { opacity: 0, x: 20 },
                      hover: { opacity: 1, x: 0 }
                    }}
                    transition={{ duration: 0.4 }}
                    className="text-neon-pink text-[10px] font-black uppercase tracking-tighter"
                  >
                    {item.metrics}
                  </motion.span>
                </div>
                <h3 className="text-2xl font-display font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-white/60 mb-6 max-w-xs">{item.description}</p>
                
                <button className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-neon-cyan transition-colors">
                  View Case Study <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-neon-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Growth Metric Section */}
      <section id="metrics" className="py-32 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
                It's not just editing; it's <span className="text-neon-pink">retention engineering.</span>
              </h2>
              <div className="space-y-6">
                {[
                  "70%+ Average Watch Time",
                  "Custom Sound Design & Foley",
                  "Psychology-based Pacing",
                  "Dynamic VFX & Motion Graphics"
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-neon-pink/20 flex items-center justify-center border border-neon-pink/30">
                      <CheckCircle2 className="w-4 h-4 text-neon-pink" />
                    </div>
                    <span className="text-lg font-medium text-white/80">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan to-neon-pink" />
              <div className="flex justify-between items-center mb-8">
                <div>
                  <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Performance Metric</div>
                  <div className="text-2xl font-display font-bold">Retention Growth</div>
                </div>
                <div className="text-right">
                  <div className="text-neon-cyan font-display font-bold text-2xl">+42%</div>
                  <div className="text-[10px] text-white/40 uppercase">vs Industry Avg</div>
                </div>
              </div>
              
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorRetention" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#ffffff40" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#ffffff40" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#121212', 
                        border: '1px solid #ffffff20',
                        borderRadius: '12px',
                        fontSize: '12px'
                      }}
                      itemStyle={{ color: '#00f3ff' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="retention" 
                      stroke="#00f3ff" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorRetention)" 
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hire Me Section */}
      <section id="hire" className="py-32 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-16 relative overflow-hidden"
        >
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-neon-cyan/20 blur-[60px] rounded-full will-change-[filter]" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-neon-pink/20 blur-[60px] rounded-full will-change-[filter]" />
          
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="text-left">
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
                Ready to scale your <span className="text-neon-cyan">personal brand?</span>
              </h2>
              <p className="text-xl text-white/60 mb-12 leading-relaxed">
                Stop losing viewers to boring edits. Let's build a content engine that actually converts.
              </p>
              
              <div className="space-y-6 mb-12">
                <a href="https://instagram.com/ali.onedit" className="flex items-center gap-4 text-white/60 hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon-cyan group-hover:text-black transition-all">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <span className="font-medium">@ali.onedit</span>
                </a>
                <a href="mailto:hello@ali.edit" className="flex items-center gap-4 text-white/60 hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon-pink group-hover:text-black transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="font-medium">hello@ali.edit</span>
                </a>
                <a href="https://wa.me/918187989995" className="flex items-center gap-4 text-white/60 hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon-cyan group-hover:text-black transition-all">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <span className="font-medium">WhatsApp Me</span>
                </a>
              </div>

              <motion.a
                href="https://wa.me/918187989995"
                target="_blank"
                rel="noopener noreferrer"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-black text-lg rounded-xl hover:bg-neon-cyan transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]"
              >
                Direct WhatsApp <ChevronRight className="w-5 h-5" />
              </motion.a>
            </div>

            <div className="relative">
              <div className="glass-card p-8 border-white/5 bg-white/[0.02] relative overflow-hidden">
                {formStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-neon-cyan/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-neon-cyan/30">
                      <CheckCircle2 className="w-10 h-10 text-neon-cyan" />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-4">Message Sent!</h3>
                    <p className="text-white/60 mb-8">I'll get back to you within 24 hours to discuss your project.</p>
                    <button 
                      onClick={() => setFormStatus('idle')}
                      className="text-neon-cyan font-bold hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors text-white placeholder:text-white/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                      <input 
                        required
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors text-white placeholder:text-white/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Project Details</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Tell me about your video project..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors text-white placeholder:text-white/20 resize-none"
                      />
                    </div>
                    <button 
                      disabled={formStatus === 'submitting'}
                      type="submit"
                      className="w-full py-4 bg-neon-cyan text-black font-bold rounded-xl hover:shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {formStatus === 'submitting' ? (
                        <>
                          <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <ArrowUpRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
              
              {/* Decorative Glow */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-neon-cyan/5 blur-[40px] rounded-full will-change-[filter]" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-neon-cyan rounded flex items-center justify-center">
              <Zap className="text-black w-4 h-4 fill-current" />
            </div>
            <span className="font-display font-bold text-lg tracking-tighter">ALI.EDIT</span>
          </div>
          
          <p className="text-white/40 text-sm">
            © 2026 Ali Freelancer. All rights reserved. Built for retention.
          </p>
          
          <div className="flex gap-6">
            <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:border-neon-cyan transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:border-neon-pink transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Custom Scroll Animation Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
}
