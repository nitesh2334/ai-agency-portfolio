import { motion } from 'framer-motion';

const PremiumFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 px-6 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] to-[#05050a]" />
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00ff88] to-[#00d4ff] glow-primary" />
              <span className="text-2xl font-black gradient-text-premium">AETHER</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Engineering the future of digital experiences through AI-powered innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Projects', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-[#00ff88] transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Connect</h3>
            <p className="text-gray-400 mb-4">
              Ready to start your project?
            </p>
            <a
              href="mailto:hello@aetherlabs.io"
              className="text-[#00ff88] hover:text-[#00d4ff] transition-colors font-semibold"
            >
              hello@aetherlabs.io
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Aether Labs. Crafted with precision.
          </p>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-sm text-gray-500"
          >
            Built with React + Three.js + Framer Motion
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default PremiumFooter;
