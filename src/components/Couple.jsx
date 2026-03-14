import React from 'react';
import { motion } from 'framer-motion';

const Couple = () => {
  return (
    <section id="couple-section" className="relative w-full py-28 bg-proyal-dark text-proyal-cream overflow-hidden">
      {/* Top fade */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent z-10" />
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10" />

      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.4em' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-proyal-lightgold font-serif text-xs uppercase tracking-[0.4em] mb-3"
          >
            — Together Forever —
          </motion.p>
          <h2 className="text-4xl md:text-6xl font-cinzel text-proyal-lightgold mb-5">The Couple</h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-proyal-lightgold/60" />
            <div className="w-2 h-2 bg-proyal-red rotate-45" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-proyal-lightgold/60" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text Content */}
          <div className="order-2 lg:order-1 flex flex-col gap-10">

            {/* Bride */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative pl-6 border-l-2 border-proyal-lightgold/40"
            >
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-proyal-lightgold via-proyal-red to-transparent origin-top"
              />
              <p className="text-proyal-lightgold/60 font-serif text-xs uppercase tracking-[0.3em] mb-1">The Bride</p>
              <h3 className="text-3xl md:text-4xl font-cinzel text-proyal-lightgold mb-1">Madhuri Goswami</h3>
              <p className="text-proyal-cream/50 font-serif text-sm italic mb-3">Daughter of Mrs. Sunita Devi & Mr. Gauri Shankar Goswami</p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-proyal-cream/75 font-sans font-light text-base leading-relaxed"
              >
                Residents of Padarmaniya, Post-Dwarpahari, Dist-Giridih, Jharkhand. Madhuri brings light and joy to everyone she meets. Her grace and beautiful smile captured Amit's heart from the very first moment.
              </motion.p>
            </motion.div>

            {/* Divider */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-4"
            >
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-proyal-lightgold/30" />
              <motion.span
                animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-proyal-red text-3xl font-cinzel"
              >♥</motion.span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-proyal-lightgold/30" />
            </motion.div>

            {/* Groom */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative pl-6 border-l-2 border-proyal-lightgold/40"
            >
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-proyal-lightgold via-proyal-red to-transparent origin-top"
              />
              <p className="text-proyal-lightgold/60 font-serif text-xs uppercase tracking-[0.3em] mb-1">The Groom</p>
              <h3 className="text-3xl md:text-4xl font-cinzel text-proyal-lightgold mb-1">Amit Goswami</h3>
              <p className="text-proyal-cream/50 font-serif text-sm italic mb-3">Son of Mrs.Gori Devi & Mr. Tuna Goswami</p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.6 }}
                className="text-proyal-cream/75 font-sans font-light text-base leading-relaxed"
              >
                Residents of Mackacho, Post-Markacho, Dist-Koderma, Jharkhand. Amit is a kind soul with a contagious laughter. He found his perfect match, his best friend, and his forever love in Madhuri.
              </motion.p>
            </motion.div>

          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="order-1 lg:order-2 relative"
          >
            {/* Glow behind image */}
            <div className="absolute inset-0 bg-proyal-red/10 blur-3xl rounded-full scale-90" />

            <div className="relative rounded-t-[120px] rounded-b-2xl overflow-hidden border-2 border-proyal-lightgold/40 shadow-[0_0_60px_rgba(139,0,0,0.3)]">
              <img
                src="/assets/couple.png"
                alt="Bride and Groom"
                className="w-full h-[500px] md:h-[600px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-proyal-dark via-transparent to-transparent opacity-70" />

              {/* Name overlay on image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute bottom-6 left-0 right-0 text-center"
              >
                <p className="font-cinzel text-proyal-lightgold text-xl md:text-2xl drop-shadow-lg">
                  Amit <span className="text-proyal-red italic text-lg">weds</span> Madhuri
                </p>
              </motion.div>
            </div>

            {/* Corner decorations */}
            <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-proyal-lightgold/50 rounded-tl-lg" />
            <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-proyal-lightgold/50 rounded-br-lg" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Couple;
