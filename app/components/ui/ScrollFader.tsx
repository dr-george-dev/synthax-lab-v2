"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollFader() {
  const { scrollYProgress } = useScroll();
  
  // 1. Smooth out the raw scroll data
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // 2. Transform the 0-1 number into a "0% - 100%" string
  // This is the line that fixed the error
  const topPosition = useTransform(smoothProgress, (v) => `${v * 100}%`);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 h-[60vh] w-12 hidden md:flex flex-col items-center justify-center z-40 pointer-events-none">
      
      {/* THE TRACK */}
      <div className="w-2 h-full bg-[#0a0a0a] rounded-full border border-white/5 shadow-[inset_0_0_10px_black] relative">
        <div className="absolute -left-4 top-0 h-full flex flex-col justify-between py-2">
          {[...Array(11)].map((_, i) => (
            <div key={i} className="w-2 h-[1px] bg-gray-700" />
          ))}
        </div>
      </div>

      {/* THE FADER KNOB */}
      <div className="absolute top-0 bottom-0 w-full flex items-start justify-center">
        <motion.div
          style={{ 
            top: topPosition, // Use the transformed variable here
            y: "-50%" 
          }}
          className="absolute w-8 h-12 bg-gradient-to-b from-gray-300 to-gray-500 rounded-sm shadow-[0_4px_10px_black] border-t border-white border-b border-gray-800 flex flex-col items-center justify-center gap-[2px]"
        >
          <div className="w-6 h-[1px] bg-black/30" />
          <div className="w-6 h-[1px] bg-black/30" />
          <div className="w-6 h-[1px] bg-black/30" />
          <div className="absolute w-full h-[2px] bg-red-500 top-1/2 -translate-y-1/2 shadow-[0_0_5px_red]" />
        </motion.div>
      </div>

      {/* Label */}
      <div className="absolute -bottom-8 text-[9px] font-mono text-gray-500 tracking-widest rotate-90 origin-left">
        MASTER_VOL
      </div>
    </div>
  );
}