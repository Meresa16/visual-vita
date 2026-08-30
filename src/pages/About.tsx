import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Brain, Cpu, Database, Network, Target, BarChart3, Award, Clock, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PROFILE } from '../constants/portfolioData';

const skills = [
  { name: 'Deep Learning (PyTorch, TensorFlow)', level: 95 },
  { name: 'LLMOps & RAG Architecture', level: 92 },
  { name: 'Distributed Computing (PySpark, Databricks, Ray)', level: 88 },
  { name: 'Bayesian Inference & Causal ML', level: 85 },
  { name: 'MLOps & Model Monitoring', level: 90 },
  { name: 'Cloud AI (AWS / GCP / Azure)', level: 87 },
];

const timeline = [
  { year: '2025', title: 'Master of Data Science', org: 'Emerald International College', desc: 'Graduated with top honors. Capstone: ML Architecture for Enterprise Decision Systems.' },
  { year: '2022–Present', title: 'Principal AI & Software Architect', org: 'Buna Digital', desc: 'Leading digital platform intelligence, analytics, microservices, and scalable distributed architecture for enterprise AI solutions.' },
  { year: '2019–2022', title: 'Senior Data Scientist / ML Engineer', org: 'Buna Digital', desc: 'Advanced analytics, forecasting, customer intelligence pipelines, and production ML model deployment at scale.' },
  { year: '2016–2019', title: 'Data Scientist', org: 'Digital Solutions Provider', desc: 'Predictive modeling, statistical analysis, and data-driven product development for enterprise clients.' },
];

export default function About() {
  return (
    <div className="container mx-auto px-6 py-16 max-w-6xl">
      {/* Education Spotlight */}
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-20">
        <div className="glass-light rounded-2xl p-8 md:p-12 gradient-emerald border border-primary/20">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            <div>
              <span className="text-xs font-mono text-primary uppercase tracking-wider">Education</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-2">{PROFILE.education.degree}</h2>
              <p className="text-lg text-muted-foreground">{PROFILE.education.institution}</p>
              <div className="flex flex-wrap gap-4 mt-4 text-sm">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">{PROFILE.education.graduation}</span>
                <span className="px-3 py-1 rounded-full bg-accent/10 text-accent font-medium">{PROFILE.education.honors}</span>
              </div>
              <p className="mt-4 text-muted-foreground max-w-2xl">{PROFILE.education.capstone}</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Competencies */}
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="mb-20">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <Brain className="w-6 h-6 text-primary" /> Principal Competencies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="glass-light rounded-xl p-5"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium text-sm">{skill.name}</span>
                <span className="text-xs font-mono text-primary">{skill.level}%</span>
              </div>
              <div className="w-full h-2 bg-background/50 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: 'easeOut' as const }}
                  className="h-full bg-primary rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Career Timeline */}
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="mb-20">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <Clock className="w-6 h-6 text-primary" /> Career Journey
        </h2>
        <div className="space-y-6">
          {timeline.map((entry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="glass-light rounded-xl p-6 flex gap-6 items-start"
            >
              <div className="w-20 text-right flex-shrink-0">
                <span className="text-sm font-mono text-primary">{entry.year}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{entry.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{entry.org}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{entry.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Social Links */}
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <Network className="w-6 h-6 text-primary" /> Connect & Research
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Github, label: 'GitHub', url: PROFILE.links.github },
            { icon: Linkedin, label: 'LinkedIn', url: PROFILE.links.linkedin },
            { icon: BookOpen, label: 'Google Scholar', url: PROFILE.links.scholar },
            { icon: Award, label: 'Kaggle Grandmaster', url: PROFILE.links.kaggle },
          ].map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-light rounded-xl p-4 flex items-center gap-3 hover:border-primary/30 transition-colors group"
            >
              <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-sm font-medium">{link.label}</span>
              <ExternalLink className="w-3 h-3 ml-auto text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>
      </motion.section>
    </div>
  );
}