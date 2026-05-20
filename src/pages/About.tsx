import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import CVModal from '../components/CVModal';
import { CDN } from '../constants';

const SKILLS = [
  { name: "Multidisciplinary Production Leadership", image: CDN + "media/skills/multi.jpg" },
  { name: "Fiscal Oversight & Budget Management", image: CDN + "media/skills/fisc.jpg" },
  { name: "Visual Communication", image: CDN + "media/skills/visualcom.jpg" },
  { name: "Audience Resonance & Strategic Marketing", image: CDN + "media/skills/marketting.jpg" },
  { name: "Agile Tech Integration", image: CDN + "media/skills/ai4.gif" },
  { name: "Excel (Obviously)", image: CDN + "media/skills/excel.jpg" },
  { name: "All Adobe Creative Suite", image: CDN + "media/skills/adobe.jpg" },
  { name: "DaVinci Resolve", image: CDN + "media/skills/davinci.jpg" },
  { name: "Avid Media Composer", image: CDN + "media/skills/avid.jpg" },
  { name: "Pro Tools", image: CDN + "media/skills/protools.jpg" },
  { name: "Google Veo/Runway", image: CDN + "media/skills/ai.jpg" },
  { name: "Contact to find out more :)", image: CDN + "media/skills/contact.jpg", isLink: true },
];

interface AboutProps {
  onContactClick: () => void;
}

export default function About({ onContactClick }: AboutProps) {
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);
  const [showCV, setShowCV] = useState(false);

  return (
    <div className="pt-48 md:pt-32 pb-5 min-h-screen">
      {/* Hero Image */}
      <div className="max-w-[400px] mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="aspect-[3/4] overflow-hidden bg-gray-200"
        >
          <img
            src={CDN + "media/general_images/my-profile-image.png"}
            alt="Emily Kirby"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>

      {/* Bio Section */}
      <div className="px-6 md:px-12 mb-32">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/4">
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold">BIO</p>
            </div>
            <div className="md:w-3/4 max-w-3xl">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-12 tracking-tighter uppercase leading-[0.9]"
              >
                Emily is a DIRECTOR/PRODUCER:
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-xl md:text-2xl leading-relaxed mb-12 text-black/80"
              >
                Emily is a young director and producer whose work centres on connection, memory, and the emotional inner worlds of her characters. Her filmmaking explores the tension between reality and imagination, using abstraction and bold visual language to create stories that resonate on a subconscious level. With a background in Graphic Design Communication from Central Saint Martins and a Master’s from London Film School, she combines strong visual identity with rigorous narrative craft. Emily has worked as Head Producer on two feature films and across more than 30 short films in multiple departments. She is now focused on integrating new technologies, including AI, to develop more agile creative processes—aiming to build a collaborative, future-facing form of filmmaking that deepens audience connection while expanding what is artistically possible.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-[11px] text-black/40 leading-relaxed"
              >
                ^Emily is currently writing about herself in the third-person to lend a sense of importance to her biography. She suspects everyone actually knows this anyhow, which is why she is happy to confess to as much.
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[1px] w-full bg-black/10 mb-32" />

      {/* Skills Section */}
      <div className="px-6 md:px-12 relative mb-32">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-end">
            <div className="md:w-1/4 flex flex-col justify-between self-stretch">
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold mb-12">SKILLS</p>
              
              {/* Stationary Image Container at the bottom of the left column */}
              <div className="hidden md:block w-full aspect-square mt-auto overflow-hidden rounded-sm">
  <AnimatePresence mode="sync">
    <motion.div
      key={hoveredSkill ?? 'empty'}
      initial={{ opacity: 0 }}
      animate={{ opacity: hoveredSkill !== null ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      className="w-full h-full"
    >
      <img
        src={hoveredSkill !== null ? SKILLS[hoveredSkill].image : SKILLS[0].image}
        alt={hoveredSkill !== null ? SKILLS[hoveredSkill].name : ''}
        className="w-full h-full object-cover shadow-2xl"
      />
    </motion.div>
  </AnimatePresence>
</div>
            </div>

            <div className="md:w-3/4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-0.5">
                {SKILLS.map((skill, index) => (
                  <div
                    key={skill.name}
                    className="group relative py-1"
                    onMouseEnter={() => setHoveredSkill(index)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className={`flex items-start gap-1 transition-all duration-500 ${hoveredSkill !== null && hoveredSkill !== index ? 'opacity-20 blur-[1px]' : 'opacity-100'}`}>
                      <span className="text-[10px] font-medium tabular-nums mt-1">
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                      {skill.isLink ? (
                        <button
                          onClick={onContactClick}
                          className="text-lg md:text-xl font-bold uppercase tracking-tight hover:italic transition-all text-left"
                        >
                          {skill.name}
                        </button>
                      ) : (
                        <span className="text-lg md:text-xl font-bold uppercase tracking-tight cursor-default">
                          {skill.name}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[1px] w-full bg-black/10" />

      {/* CV Trigger Section */}
      <section className="py-20 px-6 md:px-12 cursor-pointer group" onClick={() => setShowCV(true)}>
        <div className="max-w-[1800px] mx-auto flex items-center justify-center relative">
          <div className="absolute left-0 text-4xl font-light opacity-20 group-hover:opacity-100 transition-opacity">+</div>
          <div className="text-[7.5vw] md:text-[5vw] font-bold uppercase tracking-tighter flex items-center gap-8 group-hover:scale-105 transition-transform">
            <span className="text-black/20">[</span>
            cv
            <span className="text-black/20">]</span>
          </div>
          <div className="absolute right-0 text-4xl font-light opacity-20 group-hover:opacity-100 transition-opacity">+</div>
        </div>
      </section>

      <CVModal 
        isOpen={showCV} 
        onClose={() => setShowCV(false)} 
      />

      <div className="h-[1px] w-full bg-black/10" />
    </div>
  );
}
