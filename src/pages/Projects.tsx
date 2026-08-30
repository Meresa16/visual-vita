import { motion } from 'framer-motion';
import { ExternalLink, Github, BarChart3, Layers, Zap } from 'lucide-react';
import { PROJECTS } from '../constants/portfolioData';

const domainColors: Record<string, string> = {
  'GenAI/LLM': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'Time-Series & Finance': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Computer Vision': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'MLOps & Big Data': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
};

export default function Projects() {
  return (
    <div className="container mx-auto px-6 py-16 max-w-6xl">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Enterprise Projects</h1>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Production data science systems delivering measurable business impact at scale.
        </p>
      </motion.div>

      {/* Domain filter tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-2 mb-12"
      >
        {Object.keys(domainColors).map((domain) => (
          <span
            key={domain}
            className={`px-4 py-1.5 rounded-full text-xs font-medium border ${domainColors[domain]}`}
          >
            {domain}
          </span>
        ))}
      </motion.div>

      {/* Project cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="glass-light rounded-2xl p-6 hover:border-primary/30 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border mb-2 ${domainColors[project.domain]}`}>
                  {project.domain}
                </span>
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
              </div>
              <ExternalLink className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6">{project.description}</p>

            {/* Metrics */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Key Metrics</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.metrics.map((m, j) => (
                  <span key={j} className="px-2.5 py-1 rounded-md bg-background/50 text-xs font-mono text-foreground border border-border">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Tech stack */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tech Stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t, j) => (
                  <span key={j} className="px-2 py-0.5 rounded text-xs bg-secondary text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag, j) => (
                <span key={j} className="px-2 py-0.5 rounded-full text-xs bg-primary/5 text-primary border border-primary/10">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
