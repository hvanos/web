"use client";
import React from "react";
import Image from "next/image";
import { Banner } from "./Banner";
import { Logo, Menu } from "@/src/assets";
import Link from "next/link";
import { headerData } from "@/src/lib/constants";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    {...props}
  >
    <path d="M20 0H4C1.79086 0 0 1.79086 0 4V20C0 22.2091 1.79086 24 4 24H20C22.2091 24 24 22.2091 24 20V4C24 1.79086 22.2091 0 20 0ZM16.7505 17.3383C16.7505 17.3383 16.3897 16.9121 16.0996 16.5562C17.8149 16.0759 18.5 15.1101 18.5 15.1101C17.9647 15.4672 17.4523 15.7042 17.0005 15.8759C16.4109 16.1248 15.8488 16.2892 15.3355 16.3976C14.1075 16.6369 13.0051 16.5562 12.0812 16.3515C11.4429 16.2107 10.9304 16.0357 10.5427 15.8759C10.2999 15.7809 10.0067 15.6476 9.67754 15.4759C9.6448 15.4562 9.61206 15.4436 9.57932 15.424C9.56534 15.416 9.55372 15.4079 9.53974 15.3999C9.45257 15.3523 9.38778 15.314 9.38778 15.314C9.38778 15.314 10.0416 16.2599 11.7031 16.5562C11.411 16.9121 11.0468 17.3383 11.0468 17.3383C7.66501 17.2333 6.48092 15.0775 6.48092 15.0775C6.48092 10.4182 8.5618 7.00845 8.5618 7.00845C10.6427 5.45105 12.6336 5.49249 12.6336 5.49249L12.7697 5.65472C9.90076 6.47821 8.74626 7.77287 8.74626 7.77287C8.74626 7.77287 9.11215 7.58092 9.7418 7.3072C11.4342 6.57279 12.8473 6.4921 13.4783 6.46699C13.6216 6.4544 13.7648 6.44924 13.9055 6.44924C15.5124 6.43249 16.9721 6.73338 18.2626 7.3072C18.2626 7.3072 17.1391 6.07801 14.4001 5.25452L14.5869 5.02916C14.5869 5.02916 16.5778 4.98772 18.6587 6.54512C18.6587 6.54512 20.7396 9.95486 20.7396 14.6141C20.7396 14.6141 19.5389 16.7862 16.7505 17.3383Z" />
  </svg>
);

const MediumIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 1043.63 592.71"
    fill="currentColor"
    aria-hidden
    {...props}
  >
    <path d="M588.67 296.36c0 163.67-131.34 296.35-293.34 296.35C133.33 592.71 2 460.03 2 296.36 2 132.69 133.33 0 295.33 0c162 0 293.34 132.69 293.34 296.36Zm267.8 0c0 154.3-65.6 279.45-146.53 279.45-80.93 0-146.53-125.15-146.53-279.45s65.6-279.45 146.53-279.45c80.93 0 146.53 125.15 146.53 279.45Zm187.16 0c0 139.23-24.1 252.14-53.84 252.14-29.75 0-53.86-112.91-53.86-252.14 0-139.22 24.11-252.12 53.86-252.12 29.74 0 53.84 112.9 53.84 252.12Z" />
  </svg>
);

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className="sticky top-0 z-20">
      <Banner />
      <div className="py-5">
        <div className="container">
          <div className="flex justify-between items-center rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-gray-200 shadow-[0_10px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <Image src={Logo} alt="Prodway SaaS logo" width={40} height={40} />
            <button
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation"
              className="md:hidden relative w-10 h-10 flex items-center justify-center text-gray-200"
            >
              <span className="sr-only">Toggle navigation</span>
              <span
                className={`absolute block h-0.5 w-6 bg-white transition-transform duration-300 ${
                  isMenuOpen ? "rotate-45 translate-y-1.5" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute block h-0.5 w-6 bg-white transition-opacity duration-300 ${
                  isMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute block h-0.5 w-6 bg-white transition-transform duration-300 ${
                  isMenuOpen ? "-rotate-45 -translate-y-1.5" : "translate-y-1.5"
                }`}
              />
            </button>
            <nav className="hidden md:flex gap-6 items-center rounded-xl border border-white/10 bg-white/10 px-5 py-2 text-gray-300 backdrop-blur-xl shadow-[inset_0_1px_0px_rgba(255,255,255,0.35)]">
              {headerData.headerLinks.map((link) => (
                <div key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                  {link.children && (
                    <div className="absolute left-0 mt-2 hidden min-w-[180px] rounded-xl border border-white/15 bg-white/15 p-3 text-gray-200 shadow-lg ring-1 ring-white/10 backdrop-blur-xl group-hover:block">
                      {link.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block rounded-lg px-3 py-2 text-sm text-gray-300 hover:bg-white/15 hover:text-white"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex items-center gap-3 text-gray-300">
                <Link href="#x" className="hover:text-white" aria-label="X">
                  <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                    <Menu className="hidden" />
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M18.244 3.515h3.308l-7.227 8.26 8.506 11.21H17.06l-5.3-6.94-6.07 6.94H1.38l7.73-8.85L1 3.515h6.957l4.785 6.35 5.502-6.35Z" />
                    </svg>
                  </motion.span>
                </Link>
                <Link href="#discord" className="hover:text-white" aria-label="Discord">
                  <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                    <DiscordIcon className="h-5 w-5" />
                  </motion.span>
                </Link>
                <Link href="#medium" className="hover:text-white" aria-label="Medium">
                  <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                    <MediumIcon className="h-5 w-5" />
                  </motion.span>
                </Link>
              </div>
              <button type="button" className="btn btn-primary">
                {headerData.cta}
              </button>
            </nav>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0, y: -20 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-white/15 bg-white/10 text-gray-200 shadow-[0_10px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl"
          >
            <div className="container py-4 space-y-4">
              {headerData.headerLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-xl border border-white/15 bg-white/10 p-3 shadow-[inset_0_1px_0px_rgba(255,255,255,0.35)] backdrop-blur-xl"
                >
                  <Link
                    href={link.href}
                    className="block text-lg font-semibold text-gray-100"
                  >
                    {link.name}
                  </Link>
                  {link.children && (
                    <div className="mt-2 space-y-2 border-l border-white/20 pl-3">
                      {link.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block text-sm text-gray-300 hover:text-white"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <div className="flex items-center gap-4 text-gray-200">
                <Link href="#x" aria-label="X" className="hover:text-white">
                  <DiscordIcon className="hidden" />
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M18.244 3.515h3.308l-7.227 8.26 8.506 11.21H17.06l-5.3-6.94-6.07 6.94H1.38l7.73-8.85L1 3.515h6.957l4.785 6.35 5.502-6.35Z" />
                  </svg>
                </Link>
                <Link href="#discord" aria-label="Discord" className="hover:text-white">
                  <DiscordIcon className="h-5 w-5" />
                </Link>
                <Link href="#medium" aria-label="Medium" className="hover:text-white">
                  <MediumIcon className="h-5 w-5" />
                </Link>
              </div>
              <button type="button" className="btn btn-primary w-full">
                {headerData.cta}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
