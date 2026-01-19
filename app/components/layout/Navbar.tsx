"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "LAB HOME", path: "/" },
  { name: "PROJECT RACK", path: "/projects" },
  { name: "MANUAL (ABOUT)", path: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when menu is open so you can't scroll the background
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <nav className="w-full fixed top-0 z-50 backdrop-blur-md bg-[#0f1014]/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* LOGO - Fixed: Reduced text size and tracking on mobile to prevent cutoff */}
        <Link
          href="/"
          className="text-sm sm:text-xl font-bold tracking-[0.2em] text-white z-50 relative shrink-0"
        >
          SYNTHAX<span className="text-[var(--neon-primary)]">.</span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-4">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={clsx(
                  "relative px-6 py-3 rounded-lg text-xs font-bold tracking-widest transition-all duration-200 overflow-hidden group",
                  !isActive &&
                    "bg-[#15161a] text-gray-600 border-t border-white/10 border-b border-black shadow-[inset_0_1px_4px_rgba(0,0,0,0.8)] hover:text-gray-300",
                  isActive &&
                    "text-white bg-[var(--neon-primary)]/10 border border-[var(--neon-primary)]/50 shadow-[0_0_20px_rgba(168,85,247,0.4)]",
                )}
              >
                <span
                  className={clsx(
                    "absolute left-2 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full mr-2",
                    isActive
                      ? "bg-[var(--neon-primary)] shadow-[0_0_5px_var(--neon-primary)]"
                      : "bg-gray-800",
                  )}
                />
                <span className="pl-2">{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* MOBILE TOGGLE BUTTON */}
        {/* MOBILE TOGGLE PAD - REPLACES THE OLD BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={clsx(
            "md:hidden z-50 w-12 h-12 flex flex-col items-center justify-center gap-1.5 rounded-md active:scale-95 transition-all duration-100",
            // THE "UNPRESSED" STATE (Rubber look)
            !isOpen &&
              "bg-[#15161a] border-t border-white/10 border-b-2 border-black shadow-[inset_0_1px_4px_rgba(0,0,0,0.8)]",
            // THE "PRESSED/OPEN" STATE (Lit up)
            isOpen &&
              "bg-[#1a1c23] border-t border-black/50 border-b border-white/5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.9)]",
          )}
        >
          {/* THE LED LIGHT (Tiny dot in the corner) */}
          <div
            className={clsx(
              "absolute top-1 right-1 w-1.5 h-1.5 rounded-full shadow-[0_0_5px_currentColor] transition-colors",
              isOpen
                ? "bg-green-500 text-green-500"
                : "bg-gray-800 text-gray-800",
            )}
          />

          {/* THE LINES (Printed on the rubber) */}
          <motion.div
            animate={
              isOpen
                ? { rotate: 45, y: 6, backgroundColor: "#ffffff" }
                : { rotate: 0, y: 0, backgroundColor: "#6b7280" }
            }
            className="w-5 h-[2px] origin-center rounded-full"
          />
          <motion.div
            animate={
              isOpen
                ? { opacity: 0 }
                : { opacity: 1, backgroundColor: "#6b7280" }
            }
            className="w-5 h-[2px] rounded-full"
          />
          <motion.div
            animate={
              isOpen
                ? { rotate: -45, y: -6, backgroundColor: "#ffffff" }
                : { rotate: 0, y: 0, backgroundColor: "#6b7280" }
            }
            className="w-5 h-[2px] origin-center rounded-full"
          />
        </button>
        {/* MOBILE DRAWER */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              // Fixed: Added top padding (pt-32) so links don't overlap the logo
              // Fixed: Added bg-black to ensure no transparency
              className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-start pt-32 gap-8 md:hidden h-screen w-screen"
            >
              {/* Noise Texture */}
              <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setIsOpen(false)}
                  className={clsx(
                    "text-xl font-bold tracking-widest px-8 py-4 border-l-4 transition-all w-full max-w-[80%]",
                    pathname === item.path
                      ? "border-[var(--neon-primary)] text-white bg-[var(--neon-primary)]/5"
                      : "border-gray-800 text-gray-500",
                  )}
                >
                  {item.name}
                </Link>
              ))}

              <div className="mt-auto mb-12 text-xs font-mono text-gray-600 border-t border-gray-900 pt-6 w-full text-center">
                SYSTEM STATUS:{" "}
                <span className="text-green-500 animate-pulse">ONLINE</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
