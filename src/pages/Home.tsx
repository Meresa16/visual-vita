import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Cpu, Database, TrendingUp } from 'lucide-react';
import { PROFILE } from '../constants/portfolioData';

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } } };

export default function Home() {
  return (
    <div className="relative min-h-[100dvh] overflow-hidden">
      {/* Aurora background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-24 md:py-32 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.div variants={container} initial="hidden" animate="visible">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 mb-6">
            Principal Data Scientist & AI Systems Architect
          </span>
        </motion.div>

        {/* Hero headline */}
        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-4 max-w-4xl"
        >
          {PROFILE.name}
        </motion.h1>

        <motion.p variants={item} className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-2">
          {PROFILE.title}
        </motion.p>

        <motion.p variants={item} className="text-sm text-primary/80 mb-8 font-mono">
          {PROFILE.subtitle}
        </motion.p>

        <motion.p variants={item} className="text-base text-muted-foreground max-w-[65ch] mb-10 leading-relaxed">
          {PROFILE.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-wrap gap-4 justify-center mb-20">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform"
          >
            Explore Projects <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/playground"
            className="inline-flex items-center gap-2 px-6 py-3 glass-light text-foreground font-semibold rounded-lg hover:bg-white/10 active:scale-[0.98] transition-transform"
          >
            ML Playground <Brain className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-semibold rounded-lg hover:bg-white/5 active:scale-[0.98] transition-transform"
          >
            Get In Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Stats grid */}
        <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
          {PROFILE.stats.map((stat, i) => (
            <motion.div key={i} variants={item} className="glass-light rounded-xl p-5 text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Feature highlights */}
        <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-20">
          {[
            { icon: Brain, title: 'Buna Digital AI Suite', desc: 'Enterprise RAG pipelines, multi-agent reasoning, and semantic search across digital platforms.' },
            { icon: Cpu, title: 'Deep Learning & Computer Vision', desc: 'PyTorch, TensorFlow, transformer architectures, and production-grade model deployment.' },
            { icon: Database, title: 'Real-Time Analytics & Streaming', desc: 'High-throughput event processing, customer intelligence engines, and predictive engagement.' },
          ].map((f, i) => (
            <motion.div key={i} variants={item} className="glass-light rounded-xl p-6 text-left hover:border-primary/30 transition-colors group">
              <f.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}