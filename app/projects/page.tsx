import Link from "next/link";

const projects = [
  {
    id: "01",
    name: "WEB3_AUDIO_STREAMER",
    client: "Personal R&D",
    tech: ["Solidity", "Next.js", "IPFS"],
    status: "online", // Green light
    description:
      "Decentralized Spotify alternative using smart contracts for royalty distribution.",
  },
  {
    id: "02",
    name: "GEMINI_VS_CODE_AGENT",
    client: "Internal Tool",
    tech: ["AI", "TypeScript", "VS Code API"],
    status: "offline", // Red/Yellow light
    description:
      "Custom extension to integrate Gemini 1.5 Pro directly into the IDE context.",
  },
  {
    id: "03",
    name: "HONDA_ACCORD_8_DB",
    client: "Automotive Archive",
    tech: ["PostgreSQL", "React", "Data"],
    status: "online",
    description:
      "A comprehensive database of parts and schematics for the 8th Gen Accord.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-32 pb-12 px-4 sm:p-24 flex flex-col items-center">
      {/* PAGE HEADER */}
      <div className="w-full max-w-4xl mb-8 sm:mb-12 flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-white/10 pb-4 gap-4">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tighter">
          PROJECT <span className="text-[var(--neon-primary)]">RACK</span>
        </h1>
        <div className="text-xs font-mono text-gray-500 mb-2">
          CAPACITY: 85% <br /> TEMP: 42°C
        </div>
      </div>

      {/* THE RACK MOUNT FRAME */}
      <div className="w-full max-w-4xl bg-[#0a0a0a] border-x-4 sm:border-x-8 border-gray-900 p-1 sm:p-2 shadow-2xl relative">
        {/* Screw Holes (Left & Right) - Hidden on very small screens to save space */}
        <div className="absolute left-[-4px] sm:left-[-6px] top-0 bottom-0 w-1 flex flex-col justify-around py-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="w-1 h-1 bg-black rounded-full mb-8" />
          ))}
        </div>
        <div className="absolute right-[-4px] sm:right-[-6px] top-0 bottom-0 w-1 flex flex-col justify-around py-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="w-1 h-1 bg-black rounded-full mb-8" />
          ))}
        </div>

        {/* PROJECT UNITS */}
        <div className="space-y-1">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#15161a] border-t border-white/10 border-b border-black p-4 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-[#1a1c23] transition-colors cursor-pointer gap-4"
            >
              {/* Left: ID & Name */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 w-full">
                {/* UNIT ID Badge */}
                <div className="font-mono text-[10px] sm:text-xs text-gray-600 tracking-widest border border-gray-800 px-2 py-1 rounded w-fit">
                  UNIT_{project.id}
                </div>

                {/* Project Title & Client */}
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-200 group-hover:text-[var(--neon-primary)] transition-colors break-all sm:break-words leading-tight">
                    {project.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-mono mt-1">
                    CLIENT: {project.client}
                  </p>
                </div>
              </div>

              {/* Middle: Tech Stack */}
              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] bg-black/50 px-2 py-1 text-gray-400 border border-gray-800 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Right: Status Light */}
              <div className="flex items-center gap-2 w-full md:w-auto md:justify-end">
                <span className="text-[10px] font-bold text-gray-600 group-hover:text-white">
                  STATUS
                </span>
                <div
                  className={`w-3 h-3 rounded-full shadow-[0_0_8px_currentColor] transition-all ${
                    project.status === "online"
                      ? "bg-green-500 text-green-500"
                      : "bg-yellow-600 text-yellow-600"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CALL TO ACTION */}
      <div className="mt-12 sm:mt-16 text-center w-full px-4">
        <p className="text-gray-400 mb-4 font-mono text-sm">
          NEED A UNIT INSTALLED IN YOUR RACK?
        </p>
        <Link
          href="mailto:labegeorgeedu@gmail.com"
          className="block w-full sm:w-auto sm:inline-block bg-[var(--neon-primary)] text-black font-bold px-8 py-4 rounded-sm hover:bg-white transition-colors shadow-[0_0_20px_rgba(168,85,247,0.4)] text-center"
        >
          INITIATE CONTRACT PROTOCOL
        </Link>
      </div>
    </main>
  );
}
