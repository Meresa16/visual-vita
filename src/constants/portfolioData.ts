export const PROFILE = {
  name: 'Meresa Gidey',
  title: 'Principal Data Scientist & AI/Digital Systems Architect',
  subtitle: 'Master of Data Science — Emerald International College (Sep 2025)',
  tagline: 'Leading digital platform intelligence, analytics, and AI-driven solutions at Buna Digital.',
  stats: [
    { value: '8+', label: 'Years in Data Science' },
    { value: '$24M+', label: 'Business Value Delivered' },
    { value: '15+', label: 'Production ML Models' },
    { value: '99.4%', label: 'Pipeline Uptime' },
  ],
  education: {
    degree: 'Master of Data Science',
    institution: 'Emerald International College',
    graduation: 'September 07, 2025',
    honors: 'Top Honors',
    capstone: 'ML Architecture for Enterprise Decision Systems',
  },
  competencies: [
    'Deep Learning (PyTorch, TensorFlow)',
    'LLMOps & RAG Architecture',
    'Distributed Computing (PySpark, Databricks, Ray)',
    'Bayesian Inference & Causal ML',
    'MLOps & Model Monitoring',
    'Cloud AI (AWS / GCP / Azure)',
  ],
  links: {
    github: 'https://github.com/meresagidey',
    linkedin: 'https://linkedin.com/in/meresagidey',
    kaggle: 'https://kaggle.com/meresagidey',
    scholar: 'https://scholar.google.com/meresagidey',
    email: 'meresa.gidey@email.com',
    location: 'Nairobi, Kenya',
  },
};

export const PROJECTS = [
  {
    id: 'buna-intelligence',
    title: 'Buna Digital Intelligence Suite',
    domain: 'GenAI/LLM',
    description: 'Enterprise-grade digital platform AI integrating RAG pipelines, multi-agent reasoning, and semantic search across millions of business documents.',
    metrics: ['AUC-ROC: 0.96', 'Latency: <120ms p99', 'ROI: $8.2M'],
    tech: ['LangChain', 'Pinecone', 'PyTorch', 'FastAPI', 'Kubernetes'],
    tags: ['RAG', 'Semantic Search', 'Multi-Agent'],
  },
  {
    id: 'realtime-analytics',
    title: 'Real-Time Analytics & Customer Intelligence Engine',
    domain: 'Time-Series & Finance',
    description: 'High-throughput streaming analytics pipeline processing customer behavior signals in real time for predictive engagement and churn prevention.',
    metrics: ['Throughput: 50K events/sec', 'MAPE: 1.8%', 'Uptime: 99.9%'],
    tech: ['Apache Kafka', 'Redis', 'PySpark', 'AWS SageMaker', 'Grafana'],
    tags: ['Streaming', 'Customer Intelligence', 'Real-Time'],
  },
  {
    id: 'enterprise-knowledge',
    title: 'LLM Enterprise Knowledge & Semantic Reasoning System',
    domain: 'GenAI/LLM',
    description: 'Knowledge graph powered by LLM embeddings enabling semantic query resolution across enterprise silos with explainable reasoning traces.',
    metrics: ['Query Accuracy: 94%', 'Knowledge Base: 10M+ docs', 'Response Time: <200ms'],
    tech: ['Neo4j', 'LangChain', 'Sentence Transformers', 'FastAPI', 'Docker'],
    tags: ['Knowledge Graph', 'Semantic Reasoning', 'Enterprise AI'],
  },
  {
    id: 'distributed-pipeline',
    title: 'High-Performance Distributed Data & Forecasting Pipeline',
    domain: 'MLOps & Big Data',
    description: 'Scalable distributed data pipeline with automated model retraining, drift detection, and A/B testing for production forecasting models.',
    metrics: ['Scale: 5M txns/day', 'Model Drift Detection: <1hr', 'Retrain Cycle: Automated'],
    tech: ['Ray', 'MLflow', 'Airflow', 'Databricks', 'Prometheus'],
    tags: ['MLOps', 'Forecasting', 'Distributed Systems'],
  },
];

export const PLAYGROUND_MODELS = [
  {
    id: 'regression',
    name: 'Linear Regression Simulator',
    description: 'Adjust slope, intercept, and noise to see how linear fit changes in real-time.',
    params: [
      { key: 'slope', label: 'Slope (m)', min: -5, max: 5, step: 0.1, default: 1 },
      { key: 'intercept', label: 'Intercept (b)', min: -10, max: 10, step: 0.5, default: 0 },
      { key: 'noise', label: 'Noise Level', min: 0, max: 5, step: 0.1, default: 1 },
      { key: 'points', label: 'Data Points', min: 10, max: 200, step: 10, default: 50 },
    ],
  },
  {
    id: 'clustering',
    name: 'K-Means Clustering Visualizer',
    description: 'Set cluster count and watch centroids converge on random data points.',
    params: [
      { key: 'clusters', label: 'Cluster Count (k)', min: 2, max: 8, step: 1, default: 3 },
      { key: 'iterations', label: 'Max Iterations', min: 5, max: 100, step: 5, default: 30 },
      { key: 'spread', label: 'Data Spread', min: 1, max: 20, step: 1, default: 8 },
      { key: 'points', label: 'Data Points', min: 20, max: 300, step: 10, default: 100 },
    ],
  },
  {
    id: 'nlp',
    name: 'Feature Importance Analyzer',
    description: 'Adjust feature weights and see how they affect model predictions.',
    params: [
      { key: 'features', label: 'Number of Features', min: 2, max: 10, step: 1, default: 5 },
      { key: 'weightSpread', label: 'Weight Variance', min: 0.1, max: 5, step: 0.1, default: 1 },
      { key: 'samples', label: 'Sample Size', min: 10, max: 100, step: 10, default: 50 },
    ],
  },
];

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'ML Playground', path: '/playground' },
  { name: 'Contact', path: '/contact' },
];
