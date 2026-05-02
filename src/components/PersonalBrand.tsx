import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Brain, Zap, Target, Rocket } from 'lucide-react';

const PersonalBrand = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const principles = [
    {
      icon: Brain,
      title: 'Think Different',
      description: "I don't follow trends. I create them. Every project is a chance to push boundaries.",
      color: '#00ff88',
    },
    {
      icon: Zap,
      title: 'Move Fast',
      description: 'Speed without sacrifice. I ship premium quality at startup velocity.',
      color: '#00d4ff',
    },
    {
      icon: Target,
      title: 'Obsess Over Details',
      description: 'The difference between good and great is in the pixels nobody notices.',
      color: '#ff0080',
    },
    {
      icon: Rocket,
      title: 'Never Settle',
      description: "Good enough isn't in my vocabulary. I build things worth talking about.",
      color: '#ffd700',
    },
  ];

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/98 to-[#0a0a0f]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00ff88]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.span className="inline-block px-6 py-3 glass-premium rounded-full text-sm mb-6 border border-[#00ff88]/20">
            The Human Behind The Code
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black mb-8 text-display">
            Who I Am
          </h2>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Image & Quote */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Quote Card */}
            <div className="glass-premium p-8 rounded-3xl border border-[#00ff88]/20 relative">
              <div className="text-6xl text-[#00ff88] mb-4 opacity-50">"</div>
              <p className="text-2xl md:text-3xl font-bold mb-6 leading-tight">
                I don't just build products.
                <br />
                <span className="gradient-text-premium">
                  I craft experiences that make people stop scrolling.
                </span>
              </p>
              <p className="text-lg text-gray-400 mb-6">
                Most developers are satisfied with "it works." Not me. I obsess over every interaction,
                every animation, every pixel. Because in a world of templates, only the exceptional stands out.
              </p>
              <p className="text-lg text-gray-400">
                I'm not here to blend in. I'm here to create the projects that make others say,{' '}
                <span className="text-[#00ff88] font-semibold">"How did they do that?"</span>
              </p>
            </div>

            {/* Floating Stats */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-6 glass-premium p-6 rounded-2xl border border-[#00d4ff]/20 glow-secondary"
            >
              <div className="text-3xl font-black gradient-text-premium">100%</div>
              <div className="text-sm text-gray-400">Obsession Level</div>
            </motion.div>
          </motion.div>

          {/* Right: Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-black mb-8">My Philosophy</h3>
            <div className="space-y-6">
              <div className="glass-premium p-6 rounded-2xl border-l-4 border-[#00ff88]">
                <h4 className="text-xl font-bold mb-2 text-[#00ff88]">Quality Over Quantity</h4>
                <p className="text-gray-400">
                  I'd rather build one masterpiece than ten mediocre projects. Every line of code,
                  every design decision is intentional.
                </p>
              </div>
              <div className="glass-premium p-6 rounded-2xl border-l-4 border-[#00d4ff]">
                <h4 className="text-xl font-bold mb-2 text-[#00d4ff]">Innovation First</h4>
                <p className="text-gray-400">
                  If it's been done before, I'm not interested. I push technology to its limits
                  and find solutions others didn't know existed.
                </p>
              </div>
              <div className="glass-premium p-6 rounded-2xl border-l-4 border-[#ff0080]">
                <h4 className="text-xl font-bold mb-2 text-[#ff0080]">Client Success = My Success</h4>
                <p className="text-gray-400">
                  Your project isn't just another task. It's my reputation on the line.
                  I don't sleep until it's not good—until it's exceptional.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Principles Grid */}
        <motion.div
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass-premium p-6 rounded-2xl border border-white/10 cursor-pointer group"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${principle.color}20`, border: `2px solid ${principle.color}40` }}
              >
                <principle.icon className="w-7 h-7" style={{ color: principle.color }} />
              </div>
              <h4 className="text-xl font-bold mb-3" style={{ color: principle.color }}>
                {principle.title}
              </h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="glass-premium p-12 rounded-3xl border border-[#00ff88]/20 max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-black mb-4">
              Ready to Build Something{' '}
              <span className="gradient-text-premium">Legendary?</span>
            </h3>
            <p className="text-lg text-gray-400 mb-8">
              If you're tired of ordinary and ready for extraordinary, let's talk.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-gradient-to-r from-[#00ff88] to-[#00d4ff] rounded-full text-black font-bold text-lg glow-primary"
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Let's Create Magic Together
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalBrand;
