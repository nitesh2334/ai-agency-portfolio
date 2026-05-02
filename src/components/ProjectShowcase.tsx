import { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Zap, TrendingUp, Target } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  image: string;
  problem: string;
  solution: string;
  impact: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  color: string;
}

const ProjectShowcase = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const projects: Project[] = [
    {
      title: 'Neural Commerce Platform',
      category: 'E-Commerce AI',
      image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&q=80',
      problem: 'Traditional e-commerce platforms lack personalization, leading to poor conversion rates',
      solution: 'Built AI-powered recommendation engine with real-time behavioral analysis',
      impact: 'Transformed customer experience with hyper-personalized shopping journeys',
      metrics: [
        { label: 'Conversion Increase', value: '247%' },
        { label: 'Revenue Growth', value: '$2.4M' },
        { label: 'User Retention', value: '89%' },
      ],
      tags: ['AI/ML', 'React', 'Node.js', 'TensorFlow'],
      color: '#00ff88',
    },
    {
      title: 'Quantum Analytics Dashboard',
      category: 'Data Visualization',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      problem: 'Complex data sets were incomprehensible for business stakeholders',
      solution: 'Designed real-time interactive dashboard with predictive analytics',
      impact: 'Enabled data-driven decisions at 10x faster rate',
      metrics: [
        { label: 'Decision Speed', value: '10x' },
        { label: 'Data Points', value: '50M+' },
        { label: 'Cost Saved', value: '$1.2M' },
      ],
      tags: ['D3.js', 'Python', 'Real-time', 'ML'],
      color: '#00d4ff',
    },
    {
      title: 'Voice AI Assistant',
      category: 'Conversational AI',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
      problem: 'Customer support was slow, expensive, and inconsistent',
      solution: 'Developed intelligent voice assistant with NLP and sentiment analysis',
      impact: 'Automated 80% of support queries while improving satisfaction',
      metrics: [
        { label: 'Automation Rate', value: '80%' },
        { label: 'Response Time', value: '<2s' },
        { label: 'Satisfaction', value: '96%' },
      ],
      tags: ['NLP', 'Voice AI', 'Python', 'GPT-4'],
      color: '#ff0080',
    },
    {
      title: 'Blockchain DeFi Protocol',
      category: 'Web3 / Finance',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
      problem: 'Traditional finance was slow, centralized, and lacked transparency',
      solution: 'Built decentralized lending protocol with smart contracts',
      impact: 'Enabled trustless financial transactions with 99.9% uptime',
      metrics: [
        { label: 'TVL', value: '$42M' },
        { label: 'Transactions', value: '250K+' },
        { label: 'Uptime', value: '99.9%' },
      ],
      tags: ['Solidity', 'Web3', 'Ethereum', 'DeFi'],
      color: '#ffd700',
    },
    {
      title: 'AR Shopping Experience',
      category: 'Augmented Reality',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
      problem: 'Online shopping lacked physical product interaction',
      solution: 'Created AR app for virtual product try-on and visualization',
      impact: 'Reduced returns by 65% and increased engagement 4x',
      metrics: [
        { label: 'Return Reduction', value: '65%' },
        { label: 'Engagement', value: '4x' },
        { label: 'Downloads', value: '500K+' },
      ],
      tags: ['AR', 'Three.js', 'Mobile', 'React Native'],
      color: '#a855f7',
    },
    {
      title: 'Predictive Maintenance AI',
      category: 'IoT / Industrial',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
      problem: 'Equipment failures caused millions in downtime',
      solution: 'Developed ML model for predictive maintenance using IoT sensors',
      impact: 'Prevented 95% of unexpected failures, saving $8M annually',
      metrics: [
        { label: 'Failure Prevention', value: '95%' },
        { label: 'Cost Saved', value: '$8M' },
        { label: 'Downtime Reduction', value: '87%' },
      ],
      tags: ['IoT', 'ML', 'TensorFlow', 'Python'],
      color: '#06b6d4',
    },
  ];

  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/95 to-[#0a0a0f]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.span
            className="inline-block px-6 py-3 glass-premium rounded-full text-sm mb-6 border border-[#00ff88]/20"
          >
            Portfolio
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-display">
            Projects That{' '}
            <span className="gradient-text-premium">Changed Everything</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real problems. Bold solutions. Measurable impact.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
              isExpanded={expandedProject === index}
              onExpand={() => setExpandedProject(expandedProject === index ? null : index)}
              inView={inView}
            />
          ))}
        </motion.div>
      </div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {expandedProject !== null && (
          <ProjectModal
            project={projects[expandedProject]}
            onClose={() => setExpandedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

// Project Card Component with 3D Tilt
const ProjectCard = ({
  project,
  index,
  onExpand,
  inView,
}: {
  project: Project;
  index: number;
  isExpanded: boolean;
  onExpand: () => void;
  inView: boolean;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / (rect.width / 2));
    y.set((e.clientY - centerY) / (rect.height / 2));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ z: 50 }}
      className="glass-premium rounded-2xl overflow-hidden cursor-pointer group relative"
      onClick={onExpand}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500"
          style={{
            background: `linear-gradient(135deg, ${project.color}, transparent)`,
          }}
        />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 px-4 py-2 glass-premium rounded-full text-sm font-semibold border border-white/10">
          {project.category}
        </div>

        {/* Expand Indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <ExternalLink className="w-5 h-5" style={{ color: project.color }} />
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.solution}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Metrics Preview */}
        <div className="grid grid-cols-3 gap-2">
          {project.metrics.map((metric, i) => (
            <div key={i} className="text-center">
              <div className="text-lg font-bold" style={{ color: project.color }}>
                {metric.value}
              </div>
              <div className="text-xs text-gray-500">{metric.label.split(' ')[0]}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// Full Project Modal
const ProjectModal = ({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 50 }}
        className="glass-premium rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          ✕
        </button>

        {/* Header */}
        <div className="mb-8">
          <span className="text-sm text-gray-400 mb-2 block">{project.category}</span>
          <h2 className="text-4xl font-black mb-4" style={{ color: project.color }}>
            {project.title}
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-white/5 rounded-full text-sm border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="rounded-2xl overflow-hidden mb-8">
          <img src={project.image} alt={project.title} className="w-full h-64 object-cover" />
        </div>

        {/* Problem Solution Impact */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="glass-premium p-6 rounded-2xl border border-red-500/20">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-red-500" />
              <h3 className="font-bold">Problem</h3>
            </div>
            <p className="text-sm text-gray-400">{project.problem}</p>
          </div>
          <div className="glass-premium p-6 rounded-2xl border border-blue-500/20">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-blue-500" />
              <h3 className="font-bold">Solution</h3>
            </div>
            <p className="text-sm text-gray-400">{project.solution}</p>
          </div>
          <div className="glass-premium p-6 rounded-2xl border border-green-500/20">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <h3 className="font-bold">Impact</h3>
            </div>
            <p className="text-sm text-gray-400">{project.impact}</p>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4">
          {project.metrics.map((metric, i) => (
            <div key={i} className="text-center p-6 glass-premium rounded-2xl border border-white/10">
              <div className="text-3xl font-black mb-2" style={{ color: project.color }}>
                {metric.value}
              </div>
              <div className="text-sm text-gray-400">{metric.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectShowcase;
