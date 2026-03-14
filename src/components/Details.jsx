import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock } from 'lucide-react';
import decorationImg from '../assets/decoration.png';

const events = [
  {
    title: 'Haldi Ceremony',
    date: 'Wednesday, 06 May 2026',
    time: 'Morning, 10:00 AM Onwards',
    venue: 'Padarmaniya, Giridih',
    color: '#b8860b',
    bg: 'rgba(184,134,11,0.08)',
    border: 'rgba(184,134,11,0.3)',
  },
  {
    title: 'Gidhari & Mehendi',
    date: 'Thursday, 07 May 2026',
    time: 'Evening, 5:00 PM Onwards',
    venue: 'Padarmaniya, Giridih',
    color: '#2d6a4f',
    bg: 'rgba(45,106,79,0.08)',
    border: 'rgba(45,106,79,0.3)',
  },
  {
    title: 'The Wedding Ceremony',
    date: 'Friday, 08 May 2026',
    time: 'Evening, 6:30 PM Onwards',
    venue: 'Jharkhandi Dham',
    color: '#8B0000',
    bg: 'rgba(139,0,0,0.08)',
    border: 'rgba(139,0,0,0.3)',
    mapLink: 'https://maps.app.goo.gl/gUM5vcoq8NsYJU2i9',
  },
];

const Details = () => {
  return (
    <section id="events-section" style={{ position: 'relative', overflow: 'hidden' }} className="w-full py-24 text-proyal-dark">
      <img src={decorationImg} alt="" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', opacity: 1, pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(255,253,208,0.25)', zIndex: 1 }} />
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '8rem', background: 'linear-gradient(to bottom, #1a0f0f, transparent)', zIndex: 2 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '8rem', background: 'linear-gradient(to top, #000000, transparent)', zIndex: 2 }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative" style={{ zIndex: 3 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-14"
        >
          <p className="font-serif italic text-proyal-darkred tracking-widest text-sm uppercase mb-2">— Celebrations —</p>
          <h2 className="text-4xl md:text-6xl font-cinzel text-proyal-red mb-4 drop-shadow-sm">Wedding Details</h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-proyal-gold" />
            <div className="w-2 h-2 bg-proyal-gold rotate-45" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-proyal-gold" />
          </div>
          <p className="mt-5 text-proyal-darkred font-serif italic text-lg">Join us in celebrating our big day</p>
        </motion.div>

        {/* Event Cards */}
        <div className="flex flex-col gap-6">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="relative rounded-2xl overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.85)', border: `1px solid ${event.border}`, backdropFilter: 'blur(8px)' }}
            >
              {/* Left accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl" style={{ background: event.color }} />

              <div className="px-8 py-6 pl-10">
                {/* Title row */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                  <h3 className="text-xl md:text-2xl font-cinzel font-bold" style={{ color: event.color }}>
                    {event.title}
                  </h3>
                  <span className="font-serif text-sm md:text-base font-semibold text-proyal-dark/70 tracking-wide">
                    {event.date}
                  </span>
                </div>

                {/* Divider */}
                <div className="h-px mb-4" style={{ background: `linear-gradient(to right, ${event.border}, transparent)` }} />

                {/* Time & Venue */}
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full" style={{ background: event.bg }}>
                      <Clock size={18} style={{ color: event.color }} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-cinzel mb-0.5" style={{ color: event.color }}>Time</p>
                      <p className="font-sans text-proyal-dark text-sm">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full" style={{ background: event.bg }}>
                      <MapPin size={18} style={{ color: event.color }} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-cinzel mb-0.5" style={{ color: event.color }}>Venue</p>
                      <p className="font-sans text-proyal-dark text-sm">{event.venue}</p>
                    </div>
                  </div>

                  {event.mapLink && (
                    <div className="md:ml-auto flex items-center">
                      <a
                        href={event.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-white text-sm font-serif tracking-wide transition-all hover:-translate-y-0.5 hover:shadow-lg"
                        style={{ background: event.color }}
                      >
                        <MapPin size={14} />
                        Google Maps
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Details;
