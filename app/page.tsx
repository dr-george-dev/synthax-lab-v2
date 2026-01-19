import { getPosts } from '@/libs/mdx'; // NOTE: If your folder is named 'libs', change this to '@/libs/mdx'
import Link from 'next/link';
import RackCard from './components/ui/RackCard';


export default async function Home() {
  const posts = getPosts();

  return (
    <main className="min-h-screen p-6 sm:p-24 flex flex-col max-w-7xl mx-auto">
      
      {/* 1. HERO SECTION (The Introduction) */}
      <section className="mb-20 pt-12 md:pt-0">
        <div className="flex flex-col gap-2">
          {/* Status Indicator */}
          <div className="flex items-center gap-3 mt-5 text-xs font-mono text-[var(--neon-secondary)] tracking-widest mb-4">
             <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            SYSTEM ONLINE
          </div>
          
          {/* Main Title - Responsive sizing to fix mobile layout */}
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-white">
            SYSTEMS <br/>
            <span className="text-gray-800 text-stroke">ARCHITECT</span>
          </h1>
          
          <p className="mt-8 text-gray-400 max-w-xl text-lg leading-relaxed">
            Building high-fidelity audio engines and decentralized infrastructure for the Spatial Web.
          </p>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-8">
            <Link href="/projects" className="bg-[var(--neon-primary)] text-black px-6 py-3 font-bold text-sm tracking-widest hover:bg-white transition-colors">
              VIEW PROJECTS
            </Link>
            <Link href="/about" className="border border-gray-800 text-gray-400 px-6 py-3 font-bold text-sm tracking-widest hover:text-white hover:border-white transition-colors">
              READ SPECS
            </Link>
          </div>
        </div>
      </section>

      {/* 2. THE DASHBOARD GRID (Logs on Left, Stats on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-gray-900 pt-12">
        
        {/* Left Column: LATEST LOGS */}
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-sm font-mono text-gray-500 tracking-widest mb-8">
            /// RECENT_LOGS
          </h2>
          
          {posts.map((post, index) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
              <RackCard label={`LOG_00${index + 1}`} className="hover:border-[var(--neon-primary)]/50 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-200 group-hover:text-[var(--neon-primary)] transition-colors">
                    {post.frontmatter.title}
                  </h3>
                  <span className="text-xs font-mono text-gray-600 whitespace-nowrap ml-4 pt-2">
                    {post.frontmatter.date}
                  </span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed max-w-prose">
                  {post.frontmatter.description}
                </p>
                <div className="mt-6 flex items-center text-xs font-bold tracking-widest text-gray-600 group-hover:text-[var(--neon-primary)] transition-colors">
                  INITIALIZE SEQUENCE <span className="ml-2">→</span>
                </div>
              </RackCard>
            </Link>
          ))}
        </div>

        {/* Right Column: STATUS & TOOLS (The "Lab" Feel) */}
        <div className="space-y-8">
           <h2 className="text-sm font-mono text-gray-500 tracking-widest mb-8">
            /// ACTIVE_MODULES
          </h2>
          
          <div className="bg-[#15161a] border border-gray-800 p-6 rounded-sm">
            <ul className="space-y-4 font-mono text-xs">
              <li className="flex justify-between text-gray-400">
                <span>NEXT.JS</span>
                <span className="text-[var(--neon-primary)]">v14.1</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>SOLIDITY</span>
                <span className="text-[var(--neon-primary)]">v0.8</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>AUDIO_ENGINE</span>
                <span className="text-green-500">READY</span>
              </li>
            </ul>
          </div>

          <div className="p-6 border border-dashed border-gray-800 text-gray-600 text-xs font-mono leading-relaxed">
            "The Metaverse failed because it was corporate. We are building the open alternative."
          </div>
        </div>

      </div>
    </main>
  );
}