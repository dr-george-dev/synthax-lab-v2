export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 pb-12 px-4 sm:p-24 flex flex-col items-center">
      
      {/* HEADER */}
      <div className="w-full max-w-3xl mb-12 border-b border-white/10 pb-4">
        <h1 className="text-4xl font-bold tracking-tighter">
          OPERATING <span className="text-[var(--neon-primary)]">MANUAL</span>
        </h1>
        <div className="text-xs font-mono text-gray-500 mt-2">
          MODEL: DEV_UNIT_01 // SERIAL: NG-MKD-2026
        </div>
      </div>

      {/* THE SPEC SHEET */}
      <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* LEFT COLUMN: The Narrative */}
        <div className="space-y-6 text-gray-300 leading-relaxed">
          <p>
            <strong className="text-white block mb-2">/// FUNCTION</strong>
            SYNTHAX is the digital laboratory of a Systems Architect based in Makurdi. 
            Specializing in the intersection of <span className="text-[var(--neon-secondary)]">High-Fidelity Audio</span> and <span className="text-[var(--neon-secondary)]">Decentralized Web (Web3)</span>.
          </p>
          <p>
            <strong className="text-white block mb-2">/// MISSION</strong>
            The Metaverse failed because it was corporate. The future is "Spatial Web"—open, loud, and built on reliable code. I build the infrastructure that makes that future sound good.
          </p>
          <p>
            <strong className="text-white block mb-2">/// HARDWARE PREFERENCE</strong>
            - Honda Accord (8th Gen) Chassis
            - Manley Voxbox Preamps
            - Solid State Logic (SSL) Consoles
          </p>
        </div>

        {/* RIGHT COLUMN: The Stats (Technical Skills) */}
        <div className="bg-[#15161a] p-6 border border-gray-800 rounded-sm shadow-xl">
          <h3 className="text-xs font-bold text-gray-500 tracking-widest mb-6 border-b border-gray-800 pb-2">
            TECHNICAL SPECIFICATIONS
          </h3>
          
          <SkillBar label="Next.js / React" level="90%" color="bg-purple-500" />
          <SkillBar label="TypeScript" level="85%" color="bg-blue-500" />
          <SkillBar label="Solidity / Web3" level="75%" color="bg-gray-400" />
          <SkillBar label="Audio Engineering" level="95%" color="bg-green-500" />
          <SkillBar label="Tailwind CSS" level="92%" color="bg-cyan-500" />

        </div>
      </div>

    </main>
  );
}

// Helper Component for the "Loading Bars"
function SkillBar({ label, level, color }: { label: string, level: string, color: string }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
        <span>{label}</span>
        <span>{level}</span>
      </div>
      <div className="w-full h-2 bg-black rounded-full overflow-hidden border border-white/5">
        <div className={`h-full ${color} shadow-[0_0_10px_currentColor]`} style={{ width: level }} />
      </div>
    </div>
  );
}