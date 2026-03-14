import React from 'react';
import { motion } from 'framer-motion';

const ThankYou = () => {
  return (
    <section id="thankyou-section" className="relative w-full py-32 flex flex-col items-center justify-center overflow-hidden min-h-[80vh]">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[15s] ease-in-out hover:scale-110"
        style={{ backgroundImage: "url('/assets/thank_you.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/80"></div>
        {/* Top fade from Details */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent z-10"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1.5 }}
        className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-3xl"
      >
        <div className="w-24 h-24 mb-8">
           {/* Simple CSS Lotus/Mandala placeholder representation */}
           <div className="relative w-full h-full flex items-center justify-center">
             <div className="absolute w-full h-full border-4 border-proyal-lightgold rounded-full opacity-30 animate-[spin_10s_linear_infinite]"></div>
             <div className="absolute w-16 h-16 border-4 border-proyal-red rounded-sm rotate-45 opacity-50 animate-[spin_8s_linear_infinite_reverse]"></div>
             <div className="absolute w-16 h-16 border-4 border-proyal-red rounded-sm opacity-50 animate-[spin_8s_linear_infinite]"></div>
             <div className="w-8 h-8 rounded-full bg-proyal-lightgold shadow-[0_0_20px_#D4AF37]"></div>
           </div>
        </div>

        <h2 className="text-5xl md:text-7xl font-cinzel text-proyal-lightgold mb-8 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          Thank You
        </h2>
        
        <p className="text-xl md:text-2xl text-proyal-cream font-serif italic mb-12 leading-relaxed">
          For being a part of our lives and making our special day even more beautiful with your presence.
        </p>

        <div className="flex items-center justify-center space-x-6 w-full mb-12">
           <div className="h-px w-full max-w-[100px] bg-gradient-to-r from-transparent to-proyal-lightgold"></div>
           <div className="text-proyal-red font-cinzel text-2xl drop-shadow-md">With Love</div>
           <div className="h-px w-full max-w-[100px] bg-gradient-to-l from-transparent to-proyal-lightgold"></div>
        </div>

        <div className="text-proyal-lightgold text-lg md:text-xl font-sans tracking-widest uppercase">
          <p className="mb-2">The Goswami Families</p>
        </div>
      </motion.div>
    </section>
  );
};

export default ThankYou;
