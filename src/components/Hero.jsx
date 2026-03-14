import React from 'react';
import { motion } from 'framer-motion';
import coverImg from '../assets/cover.png';

const Hero = () => {
  return (
    <section id="hero-section" style={{ position: 'relative', width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>

      {/* Background Image with slow zoom */}
      <motion.img
        src={coverImg}
        alt=""
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: 'easeOut' }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', zIndex: 0 }}
      />

      {/* Overlays */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.85) 100%)', zIndex: 1 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '10rem', background: 'linear-gradient(to top, #1a0f0f, transparent)', zIndex: 2 }} />

      <div style={{ position: 'relative', zIndex: 3 }} className="flex flex-col items-center text-center px-4 w-full max-w-5xl">

        {/* Top line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1.2 }}
          className="flex items-center justify-center gap-4 mb-6 w-full"
        >
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-proyal-lightgold" />
          <div className="w-1.5 h-1.5 bg-proyal-lightgold rotate-45" />
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-proyal-lightgold" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, letterSpacing: '0.5em' }}
          transition={{ delay: 0.5, duration: 1.5 }}
          className="text-proyal-lightgold font-serif text-xs md:text-sm uppercase mb-8 drop-shadow-md"
        >
          Together with their families
        </motion.p>

        {/* Amit */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-[6rem] font-cinzel text-proyal-cream font-bold drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] leading-tight"
          >Madhuri</motion.h1>
        </div>

        {/* weds */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, duration: 0.8, type: 'spring', stiffness: 80 }}
          className="flex items-center gap-3 my-2"
        >
          <div className="h-px w-8 md:w-12 bg-proyal-lightgold/60" />
          <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="text-proyal-red text-base md:text-xl">♥</motion.span>
          <span className="text-proyal-lightgold font-serif italic text-lg sm:text-2xl md:text-3xl tracking-widest">weds</span>
          <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="text-proyal-red text-base md:text-xl">♥</motion.span>
          <div className="h-px w-8 md:w-12 bg-proyal-lightgold/60" />
        </motion.div>

        {/* Madhuri */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-[6rem] font-cinzel text-proyal-cream font-bold drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] leading-tight"
          >Amit</motion.h1>
        </div>

        {/* Date & Venue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-proyal-lightgold/60" />
            <p className="text-proyal-lightgold font-serif italic text-sm md:text-lg tracking-widest">8th May 2026</p>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-proyal-lightgold/60" />
          </div>
          <p className="text-proyal-cream/50 font-serif text-xs tracking-[0.3em] uppercase">Jharkhandi Dham</p>
        </motion.div>

        {/* Bottom line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.8, duration: 1.2 }}
          className="flex items-center justify-center gap-4 mt-8 w-full"
        >
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-proyal-lightgold/40" />
          <div className="w-1 h-1 bg-proyal-lightgold/60 rotate-45" />
          <p className="text-proyal-lightgold/60 font-serif text-xs tracking-[0.4em] uppercase">Wedding Invitation</p>
          <div className="w-1 h-1 bg-proyal-lightgold/60 rotate-45" />
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-proyal-lightgold/40" />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
