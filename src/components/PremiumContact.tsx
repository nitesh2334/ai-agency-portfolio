import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Send, Mail, MessageCircle, CheckCircle2 } from 'lucide-react';
import MagneticButton from './MagneticButton';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const PremiumContact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/95 to-[#0a0a0f]" />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00ff88]/5 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span className="inline-block px-6 py-3 glass-premium rounded-full text-sm mb-6 border border-[#00ff88]/20">
            Get In Touch
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-display">
            Let's Build{' '}
            <span className="gradient-text-premium">Something Epic</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have a project that deserves exceptional? Let's make it happen.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-premium rounded-3xl p-8 md:p-12 border border-white/10"
        >
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <CheckCircle2 className="w-20 h-20 text-[#00ff88] mx-auto mb-6 glow-primary" />
              <h3 className="text-3xl font-bold mb-4 gradient-text-premium">Message Sent!</h3>
              <p className="text-gray-400 text-lg">
                I'll get back to you within 24 hours. Let's create something amazing together.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-3 text-gray-300">
                    Your Name *
                  </label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    type="text"
                    id="name"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#00ff88] transition-all duration-300 text-white placeholder-gray-500"
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-sm mt-2"
                    >
                      {errors.name.message}
                    </motion.p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-3 text-gray-300">
                    Email Address *
                  </label>
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    type="email"
                    id="email"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#00ff88] transition-all duration-300 text-white placeholder-gray-500"
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-sm mt-2"
                    >
                      {errors.email.message}
                    </motion.p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-3 text-gray-300">
                  Project Details *
                </label>
                <textarea
                  {...register('message', { required: 'Message is required' })}
                  id="message"
                  rows={6}
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#00ff88] transition-all duration-300 resize-none text-white placeholder-gray-500"
                  placeholder="Tell me about your project, goals, and vision..."
                />
                {errors.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-2"
                  >
                    {errors.message.message}
                  </motion.p>
                )}
              </div>

              {/* Submit Button */}
              <MagneticButton variant="primary" className="w-full">
                <span className="flex items-center justify-center gap-2">
                  Send Message
                  <Send className="w-5 h-5" />
                </span>
              </MagneticButton>
            </form>
          )}
        </motion.div>

        {/* Quick Contact Options */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 mt-12"
        >
          <motion.a
            href="mailto:hello@aetherlabs.io"
            whileHover={{ y: -5, scale: 1.02 }}
            className="glass-premium p-6 rounded-2xl border border-white/10 flex items-center gap-4 cursor-pointer group"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-[#00ff88]/20 to-[#00d4ff]/20 rounded-xl flex items-center justify-center border border-[#00ff88]/30 group-hover:border-[#00ff88] transition-all">
              <Mail className="w-7 h-7 text-[#00ff88]" />
            </div>
            <div>
              <div className="font-semibold mb-1">Email Me</div>
              <div className="text-sm text-gray-400">hello@aetherlabs.io</div>
            </div>
          </motion.a>

          <motion.a
            href="#"
            whileHover={{ y: -5, scale: 1.02 }}
            className="glass-premium p-6 rounded-2xl border border-white/10 flex items-center gap-4 cursor-pointer group"
            onClick={(e) => e.preventDefault()}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-[#00d4ff]/20 to-[#ff0080]/20 rounded-xl flex items-center justify-center border border-[#00d4ff]/30 group-hover:border-[#00d4ff] transition-all">
              <MessageCircle className="w-7 h-7 text-[#00d4ff]" />
            </div>
            <div>
              <div className="font-semibold mb-1">Schedule Call</div>
              <div className="text-sm text-gray-400">Book a free consultation</div>
            </div>
          </motion.a>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16 glass-premium p-8 rounded-2xl border border-[#00ff88]/20"
        >
          <p className="text-gray-400 mb-4">
            Join 50+ companies that trusted us with their digital future
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00ff88] to-[#00d4ff] border-2 border-[#0a0a0f]"
                />
              ))}
            </div>
            <span>• Average response time: 6 hours</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PremiumContact;
