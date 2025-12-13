"use client";

// import { LiquidGlass } from "@liquidglass/react";
import { ArrowRight as Icon, KusdCoin } from "@/src/assets";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { heroData } from "@/src/lib/constants";
import Tag from "@/src/components/Tag";

export const Hero = () => {
  const [displayedTitle, setDisplayedTitle] = useState("");
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedTitle(heroData.title.slice(0, index + 1));
      index += 1;
      if (index === heroData.title.length) {
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen snap-start snap-always flex items-center pt-8 pb-20 md:pt-5 md:pb-10 bg-gradient-to-br from-blue-900 to-gray-200 overflow-x-clip"
    >
      {/* Optional: Add overlay for better readability */}
      <div className="absolute top-0 left-0 w-full h-full bg-white/10" />

      {/* Content - positioned above video */}
      <div className="container relative z-10">
        <div className="md:flex items-center">
          <div className="md:w-[478px] space-y-6">
            <Tag content="Real-time DeFi" className="w-fit" />
            <h1 className="text-5xl md:text-7xl font-calSans font-bold tracking-tighter md:leading-tight text-transparent bg-gradient-to-br from-orange-700/50 via-gray-200 to-gray-500 bg-clip-text mt-2 inline-block">
              <motion.span
                className="inline-block bg-gradient-to-r from-orange-800 via-gray-300 to-blue-800 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% 200%" }}
              >
                {displayedTitle}
              </motion.span>
              <motion.span
                className="ml-1 inline-block h-12 w-[2px] bg-gray-200 align-middle"
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
              />
            </h1>
            <p className="text-l font-light font-calSans text-gray-300 tracking-tight mt-6">
              {heroData.description}
            </p>
            <div className="flex items-center gap-1 mt-[30px]">
              <button className="relative inline-flex items-center justify-center select-none px-4 py-2 text-white text-sm font-medium rounded-lg bg-white/2.5 border border-white/50 backdrop-blur-sm shadow-[inset_0_1px_0px_rgba(255,255,255,0.75),0_0_9px_rgba(0,0,0,0.2),0_3px_8px_rgba(0,0,0,0.15)] hover:bg-white/30 transition-all duration-300 before:absolute before:inset-0 before:rounded-lg before:bg-gradient-to-br before:from-white/60 before:via-transparent before:to-transparent before:opacity-70 before:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:bg-gradient-to-tl after:from-white/30 after:via-transparent after:to-transparent after:opacity-50 after:pointer-events-none antialiased">
              <span>{heroData.primaryButton}</span>
              </button>
              <button type="button" className="relative inline-flex items-center justify-center select-none px-4 py-2 text-white text-sm font-medium rounded-lg bg-white/2.5 border border-white/50 backdrop-blur-sm shadow-[inset_0_1px_0px_rgba(255,255,255,0.75),0_0_9px_rgba(0,0,0,0.2),0_3px_8px_rgba(0,0,0,0.15)] hover:bg-white/30 transition-all duration-300 before:absolute before:inset-0 before:rounded-lg before:bg-gradient-to-br before:from-white/60 before:via-transparent before:to-transparent before:opacity-70 before:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:bg-gradient-to-tl after:from-white/30 after:via-transparent after:to-transparent after:opacity-50 after:pointer-events-none antialiased">
                <span>{heroData.secondaryButton}</span>
                <Icon className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="mt-20 md:mt-0 md:h-[648px] md:flex-1 relative">
            <motion.img
              src={KusdCoin.src}
              alt="kUSD"
              className="md:absolute md:h-full md:w-auto md:max-w-none md:-left-6 lg:left-0"
              style={{ translateY }}
              animate={{ translateY: [-30, 30] }}
              transition={{
                repeat: Infinity,
                repeatType: "mirror",
                duration: 2,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};