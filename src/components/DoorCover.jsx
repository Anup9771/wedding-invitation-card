import React, { useState } from 'react';
import { motion } from 'framer-motion';
import coverImg from '../assets/cover.png';

const DoorCover = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(() => onOpen(), 2800);
  };

  const Door = ({ side }) => (
    <motion.div
      className="absolute top-0 h-full overflow-hidden"
      style={{
        width: '50%',
        left: side === 'left' ? 0 : '50%',
        transformOrigin: side === 'left' ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
        background: '#0d0608',
      }}
      animate={isOpening
        ? { rotateY: side === 'left' ? [-5, 5, -8, 15, -20, -90, -125] : [5, -5, 8, -15, 20, 90, 125] }
        : { rotateY: side === 'left' ? [-2, 2, -2] : [2, -2, 2] }
      }
      transition={isOpening
        ? { duration: 2.6, ease: 'easeInOut', times: [0, 0.1, 0.2, 0.4, 0.55, 0.8, 1] }
        : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      <img
        src={coverImg} alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-60"
        style={{ objectPosition: side === 'left' ? 'right center' : 'left center' }}
      />
      <div className={`absolute inset-0 bg-gradient-to-${side === 'left' ? 'r' : 'l'} from-black/70 via-black/30 to-transparent`} />

      {/* Outer border */}
      <div className="absolute inset-0 border-2 border-proyal-lightgold/30" />
      {/* Inner border */}
      <div className="absolute inset-4 border border-proyal-lightgold/20" />


      {/* Top floral diamond */}
      <div className={`absolute top-28 ${side === 'left' ? 'left-6' : 'right-6'} w-6 h-6 border border-proyal-lightgold/40 rotate-45`} />
      {/* Bottom floral diamond */}
      <div className={`absolute bottom-28 ${side === 'left' ? 'left-6' : 'right-6'} w-6 h-6 border border-proyal-lightgold/40 rotate-45`} />

      {/* Vertical line */}
      <div className={`absolute top-36 bottom-36 ${side === 'left' ? 'right-10' : 'left-10'} w-px bg-gradient-to-b from-transparent via-proyal-lightgold/40 to-transparent`} />

      {/* Ornament - stacked diamonds */}
      <div className={`absolute top-1/2 -translate-y-1/2 ${side === 'left' ? 'right-2' : 'left-2'} flex flex-col items-center gap-3`}>
        <div className="w-2 h-2 bg-proyal-lightgold rotate-45 shadow-[0_0_6px_rgba(212,175,55,0.9)]" />
        <div className="w-4 h-4 border-2 border-proyal-lightgold rotate-45 shadow-[0_0_8px_rgba(212,175,55,0.7)]" />
        <div className="w-2 h-2 bg-proyal-lightgold rotate-45 shadow-[0_0_6px_rgba(212,175,55,0.9)]" />
      </div>
    </motion.div>
  );

  return (
    <div className="fixed inset-0 z-[9998]" style={{ perspective: '1400px' }}>
      <div className="absolute inset-0 bg-[#0d0608]" />

      <Door side="left" />
      <Door side="right" />

      {/* Center seam glow */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-proyal-lightgold/60 to-transparent z-10 pointer-events-none" />

      {/* Center Content */}
      {!isOpening && (
        <motion.div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.2 }}
            className="text-center px-6 flex flex-col items-center"
          >


            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="text-proyal-lightgold font-serif tracking-[0.4em] text-xs md:text-sm uppercase mb-3"
            >
              You Are Cordially Invited
            </motion.p>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-cinzel text-proyal-cream font-bold mb-3 drop-shadow-[0_4px_16px_rgba(0,0,0,1)] text-center w-full">
              Madhuri <span className="text-proyal-lightgold italic text-3xl md:text-5xl">Weds</span> Amit
            </h1>

            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-proyal-lightgold" />
              <motion.span
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-proyal-red text-lg"
              >♥</motion.span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-proyal-lightgold" />
            </div>

            <p className="text-proyal-lightgold font-serif italic text-base md:text-lg mb-6">
              8th May 2026
            </p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              onClick={handleOpen}
              style={{ pointerEvents: 'all', background: 'rgba(139,0,0,0.6)' }}
              className="border-2 border-proyal-lightgold text-proyal-cream px-10 py-3 font-cinzel text-sm tracking-[0.3em] uppercase transition-all backdrop-blur-sm"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(212,175,55,0.7)' }}
              whileTap={{ scale: 0.95 }}
            >
              View Invitation
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default DoorCover;
