import { useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Brain, Play, RefreshCw, Settings2, BarChart3, Zap } from 'lucide-react';
import { PLAYGROUND_MODELS } from '../constants/portfolioData';

/* ── helpers ─────────────────────────────────────────────── */
const randn = () => {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

const generateLinearData = (slope: number, intercept: number, noise: number, n: number) =>
  Array.from({ length: n }, (_, i) => {
    const x = (i / n) * 20 - 10;
    const y = slope * x + intercept + randn() * noise;
    return { x, y };
  });

const generateKMeansData = (clusters: number, spread: number, n: number) => {
  const centroids = Array.from({ length: clusters }, () => ({
    cx: randn() * spread,
    cy: randn() * spread,
  }));
  return Array.from({ length: n }, () => {
    const c = centroids[Math.floor(Math.random() * clusters)];
    return { x: c.cx + randn() * 2, y: c.cy + randn() * 2, cluster: Math.floor(Math.random() * clusters) };
  });
};

const computeKMeans = (data: Array<{ x: number; y: number }>, k: number, maxIter: number) => {
  if (data.length < k) return { centroids: [], assignments: [] };
  let centroids = data.slice(0, k).map((d) => ({ x: d.x, y: d.y }));
  let assignments = new Array(data.length).fill(0);

  for (let iter = 0; iter < maxIter; iter++) {
    // Assign
    for (let i = 0; i < data.length; i++) {
      let minDist = Infinity, minIdx = 0;
      for (let j = 0; j < k; j++) {
        const dx = data[i].x - centroids[j].x, dy = data[i].y - centroids[j].y;
        const dist = dx * dx + dy * dy;
        if (dist < minDist) { minDist = dist; minIdx = j; }
      }
      assignments[i] = minIdx;
    }
    // Update
    const sums = Array.from({ length: k }, () => ({ sx: 0, sy: 0, count: 0 }));
    for (let i = 0; i < data.length; i++) {
      sums[assignments[i]].sx += data[i].x;
      sums[assignments[i]].sy += data[i].y;
      sums[assignments[i]].count++;
    }
    centroids = sums.map((s) => s.count > 0 ? { x: s.sx / s.count, y: s.sy / s.count } : centroids[0]);
  }
  return { centroids, assignments };
};

type kMeansData = { x: number; y: number; cluster: number };

const COLORS = ['#34d399', '#60a5fa', '#f59e0b', '#ef4444', '#a78bfa', '#f472b6', '#2dd4bf', '#fb923c'];

/* ── SVG chart renderer ──────────────────────────────────── */
const ChartCanvas = ({ children, viewBox }: { children: React.ReactNode; viewBox: string }) => (
  <svg viewBox={viewBox} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    {children}
  </svg>
);

/* ── Linear Regression Playground ────────────────────────── */
const LinearRegressionPlayground = () => {
  const [slope, setSlope] = useState(1);
  const [intercept, setIntercept] = useState(0);
  const [noise, setNoise] = useState(1);
  const [points, setPoints] = useState(50);

  const data = useMemo(() => generateLinearData(slope, intercept, noise, points), [slope, intercept, noise, points]);

  const minX = -10, maxX = 10, minY = -20, maxY = 20;
  const w = 600, h = 400;
  const tx = (x: number) => ((x - minX) / (maxX - minX)) * w;
  const ty = (y: number) => h - ((y - minY) / (maxY - minY)) * h;

  const linePath = `M ${tx(minX)} ${ty(slope * minX + intercept)} L ${tx(maxX)} ${ty(slope * maxX + intercept)}`;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Slope (m)', value: slope, set: setSlope, min: -5, max: 5, step: 0.1 },
          { label: 'Intercept (b)', value: intercept, set: setIntercept, min: -10, max: 10, step: 0.5 },
          { label: 'Noise Level', value: noise, set: setNoise, min: 0, max: 5, step: 0.1 },
          { label: 'Data Points', value: points, set: setPoints, min: 10, max: 200, step: 10 },
        ].map((p, i) => (
          <div key={i}>
            <label className="text-xs text-muted-foreground mb-1 block">{p.label}: {typeof p.value === 'number' ? p.value.toFixed(1) : p.value}</label>
            <input
              type="range"
              min={p.min} max={p.max} step={p.step}
              value={p.value}
              onChange={(e) => p.set(parseFloat(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
        ))}
      </div>

      <div className="glass-light rounded-xl p-4 aspect-video">
        <ChartCanvas viewBox={`0 0 ${w} ${h}`}>
          {/* Grid */}
          {[...Array(11)].map((_, i) => (
            <line key={`vg${i}`} x1={tx(minX + i * 2)} y1={0} x2={tx(minX + i * 2)} y2={h} stroke="oklch(0.2 0.03 160 / 0.3)" strokeWidth="0.5" />
          ))}
          {[...Array(11)].map((_, i) => (
            <line key={`hg${i}`} x1={0} y1={ty(minY + i * 2)} x2={w} y2={ty(minY + i * 2)} stroke="oklch(0.2 0.03 160 / 0.3)" strokeWidth="0.5" />
          ))}
          {/* Line of best fit */}
          <path d={linePath} fill="none" stroke="oklch(0.65 0.18 155)" strokeWidth="2" strokeDasharray="6 3" />
          {/* Data points */}
          {data.map((d, i) => (
            <circle key={i} cx={tx(d.x)} cy={ty(d.y)} r="3" fill="oklch(0.65 0.18 155 / 0.6)" />
          ))}
        </ChartCanvas>
      </div>
    </div>
  );
};

/* ── K-Means Clustering Playground ───────────────────────── */
const KMeansPlayground = () => {
  const [clusters, setClusters] = useState(3);
  const [iterations, setIterations] = useState(30);
  const [spread, setSpread] = useState(8);
  const [points, setPoints] = useState(100);
  const [running, setRunning] = useState(false);

  const data = useMemo(() => generateKMeansData(clusters, spread, points), [clusters, spread, points]);

  const result = useMemo(() => computeKMeans(data, clusters, iterations), [data, clusters, iterations]);

  const handleRun = () => {
    setRunning(true);
    setTimeout(() => setRunning(false), 100);
  };

  const w = 600, h = 400;
  const range = 25;
  const tx = (x: number) => ((x + range) / (range * 2)) * w;
  const ty = (y: number) => h - ((y + range) / (range * 2)) * h;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <button onClick={handleRun} disabled={running} className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-lg hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-50">
          <Play className="w-4 h-4" /> Run Clustering
        </button>
        <span className="text-xs text-muted-foreground">k={clusters} · {iterations} iterations · {points} points</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Cluster Count (k)', value: clusters, set: setClusters, min: 2, max: 8, step: 1 },
          { label: 'Max Iterations', value: iterations, set: setIterations, min: 5, max: 100, step: 5 },
          { label: 'Data Spread', value: spread, set: setSpread, min: 1, max: 20, step: 1 },
          { label: 'Data Points', value: points, set: setPoints, min: 20, max: 300, step: 10 },
        ].map((p, i) => (
          <div key={i}>
            <label className="text-xs text-muted-foreground mb-1 block">{p.label}: {p.value}</label>
            <input
              type="range" min={p.min} max={p.max} step={p.step}
              value={p.value} onChange={(e) => p.set(parseInt(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
        ))}
      </div>

      <div className="glass-light rounded-xl p-4 aspect-video">
        <ChartCanvas viewBox={`0 0 ${w} ${h}`}>
          {/* Centroids */}
          {result.centroids.map((c, i) => (
            <g key={i}>
              <circle cx={tx(c.x)} cy={ty(c.y)} r="8" fill={COLORS[i]} opacity="0.3" />
              <circle cx={tx(c.x)} cy={ty(c.y)} r="4" fill={COLORS[i]} stroke="white" strokeWidth="1.5" />
            </g>
          ))}
          {/* Points */}
          {data.map((d, i) => (
            <circle
              key={i}
              cx={tx(d.x)} cy={ty(d.y)} r="2.5"
              fill={COLORS[result.assignments[i]] || COLORS[0]}
              opacity="0.7"
            />
          ))}
        </ChartCanvas>
      </div>
    </div>
  );
};

/* ── Feature Importance Playground ───────────────────────── */
const FeatureImportancePlayground = () => {
  const [numFeatures, setNumFeatures] = useState(5);
  const [weightSpread, setWeightSpread] = useState(1);
  const [samples, setSamples] = useState(50);

  const features = useMemo(() => {
    const names = ['Feature A', 'Feature B', 'Feature C', 'Feature D', 'Feature E', 'Feature F', 'Feature G', 'Feature H', 'Feature I', 'Feature J'];
    return Array.from({ length: numFeatures }, (_, i) => ({
      name: names[i],
      weight: (Math.random() * 2 - 1) * weightSpread,
      importance: Math.abs(Math.random() * weightSpread),
    }));
  }, [numFeatures, weightSpread]);

  const maxImportance = Math.max(...features.map((f) => f.importance), 0.01);
  const barW = 400, barH = 24, gap = 6;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Number of Features', value: numFeatures, set: setNumFeatures, min: 2, max: 10, step: 1 },
          { label: 'Weight Variance', value: weightSpread, set: setWeightSpread, min: 0.1, max: 5, step: 0.1 },
          { label: 'Sample Size', value: samples, set: setSamples, min: 10, max: 100, step: 10 },
        ].map((p, i) => (
          <div key={i}>
            <label className="text-xs text-muted-foreground mb-1 block">{p.label}: {typeof p.value === 'number' && p.step < 1 ? p.value.toFixed(1) : p.value}</label>
            <input
              type="range" min={p.min} max={p.max} step={p.step}
              value={p.value} onChange={(e) => p.set(parseFloat(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
        ))}
      </div>

      <div className="glass-light rounded-xl p-6">
        <div className="space-y-2">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-xs font-mono text-muted-foreground w-20 text-right truncate">{f.name}</span>
              <div className="flex-1 h-6 bg-background/30 rounded overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(f.importance / maxImportance) * 100}%` }}
                  transition={{ duration: 0.6, delay: i * 0.05, ease: 'easeOut' as const }}
                  className="h-full rounded"
                  style={{ background: `oklch(0.65 0.18 155 / ${0.4 + (f.importance / maxImportance) * 0.6})` }}
                />
              </div>
              <span className="text-xs font-mono text-primary w-12">{f.importance.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── Main Playground Page ────────────────────────────────── */
export default function Playground() {
  const [activeModel, setActiveModel] = useState(PLAYGROUND_MODELS[0].id);

  const current = PLAYGROUND_MODELS.find((m) => m.id === activeModel)!;

  return (
    <div className="container mx-auto px-6 py-16 max-w-5xl">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <Brain className="w-7 h-7 text-primary" />
          <h1 className="text-4xl md:text-5xl font-bold">ML Playground</h1>
        </div>
        <p className="text-muted-foreground max-w-xl mb-10">
          Interactive algorithms — adjust parameters and watch machine learning concepts come alive in real-time.
        </p>
      </motion.div>

      {/* Model selector tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-2 mb-8"
      >
        {PLAYGROUND_MODELS.map((model) => (
          <button
            key={model.id}
            onClick={() => setActiveModel(model.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeModel === model.id
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'glass-light text-muted-foreground hover:text-foreground hover:border-primary/20'
            }`}
          >
            {model.name}
          </button>
        ))}
      </motion.div>

      {/* Active model description */}
      <motion.p
        key={current.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-sm text-muted-foreground mb-6 max-w-2xl"
      >
        {current.description}
      </motion.p>

      {/* Interactive panel */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-light rounded-2xl p-6 md:p-8"
      >
        {activeModel === 'regression' && <LinearRegressionPlayground />}
        {activeModel === 'clustering' && <KMeansPlayground />}
        {activeModel === 'nlp' && <FeatureImportancePlayground />}
      </motion.div>

      {/* Footer note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-xs text-muted-foreground mt-8 text-center"
      >
        Built with vanilla JS math — no external ML libraries. All computations run client-side in your browser.
      </motion.p>
    </div>
  );
}