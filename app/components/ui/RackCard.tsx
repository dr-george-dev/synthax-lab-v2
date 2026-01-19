import { clsx } from "clsx";

interface RackCardProps {
  children: React.ReactNode;
  className?: string;
  label?: string; // e.g. "LOG_ENTRY_001"
}

export default function RackCard({ children, className, label }: RackCardProps) {
  return (
    <div 
      className={clsx(
        "relative group",
        "bg-[#15161a]", // Base metal color
        "border-t border-white/10 border-b border-black", // 3D Lighting top/bottom
        "border-x border-black/50", 
        "rounded-sm shadow-2xl", // Slight rounding, deep shadow
        className
      )}
    >
      {/* 1. THE TEXTURE (Noise overlay to look like metal) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* 2. THE SCREWS (The industrial look) */}
      <Screw position="top-left" />
      <Screw position="top-right" />
      <Screw position="bottom-left" />
      <Screw position="bottom-right" />

      {/* 3. THE LABEL (Like a silkscreen print on metal) */}
      {label && (
        <div className="absolute top-3 left-4 text-[10px] font-bold text-gray-600 tracking-[0.2em] font-mono uppercase z-10">
          {label}
        </div>
      )}

      {/* 4. THE CONTENT AREA */}
      <div className="p-8 relative z-10">
        {children}
      </div>
    </div>
  );
}

// Helper Component: A reusable screw head
function Screw({ position }: { position: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const positions = {
    "top-left": "top-2 left-2",
    "top-right": "top-2 right-2",
    "bottom-left": "bottom-2 left-2",
    "bottom-right": "bottom-2 right-2",
  };

  return (
    <div className={`absolute ${positions[position]} w-3 h-3 bg-[#0a0a0a] rounded-full flex items-center justify-center border border-gray-700 shadow-inner z-20`}>
      {/* The screw slot (rotated randomly for realism) */}
      <div className="w-full h-[1px] bg-gray-600 rotate-45" />
      <div className="absolute w-full h-[1px] bg-gray-600 -rotate-45" />
    </div>
  );
}