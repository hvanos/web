"use client";
import Image from "next/image";
import {
  AcmeLogo,
  ApexLogo,
  CelestialLogo,
  EchoLogo,
  PulseLogo,
  QuantumLogo,
} from "@/src/assets";
import { motion } from "framer-motion";
import Tag from "@/src/components/Tag";

const logos = [
  { src: AcmeLogo, alt: "Acme Logo" },
  { src: QuantumLogo, alt: "Quantum Logo" },
  { src: EchoLogo, alt: "Echo Logo" },
  { src: CelestialLogo, alt: "Celestial Logo" },
  { src: PulseLogo, alt: "Pulse Logo" },
  { src: ApexLogo, alt: "Apex Logo" },
];

export const LogoTicker = () => {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-slate-50 to-white snap-start">
      <div className="container space-y-6">
        <div className="flex flex-col items-center gap-3">
          <Tag content="Build with the best" className="bg-orange-100 text-orange-800" />
          <p className="text-center text-lg text-slate-600 max-w-2xl">
            Trusted by innovators powering real-time finance, streaming payroll, and next-generation DeFi infrastructure.
          </p>
        </div>
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,transparent)]">
          <motion.div
            className="flex gap-14 flex-none pr-14"
            animate={{
              translateX: "-50%",
            }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            }}
          >
            {logos.concat(logos).map((logo, index) => (
              <Image
                key={index}
                src={logo.src}
                alt={logo.alt}
                className="h-8 w-auto"
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
