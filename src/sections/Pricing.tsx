"use client";
import { motion } from "framer-motion";
import { CheckIcon } from "@/src/assets";
import { pricingData } from "@/src/lib/constants";
import SectionHeading from "@/src/components/SectionHeading";

export const Pricing = () => {
  return (
    <section className="relative min-h-screen snap-start snap-always flex flex-col justify-center py-24 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.15),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(255,165,0,0.2),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(30,64,175,0.25),transparent_35%)]" />
      <div className="container relative z-10">
        <SectionHeading
          className="relative"
          title={pricingData.title}
          description={pricingData.description}
          descriptionClassName="mt-5 text-gray-200"
          titleClassName="text-center text-white"
          tagClassName="bg-white/10 text-white"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {pricingData.steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -120 }}
              whileInView={{ opacity: 1, x: [ -120, 12, 0 ] }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.9,
                delay: index * 0.15,
                ease: "easeInOut",
              }}
              className="group relative h-full overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-blue-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/20 blur-3xl" />
              <div className="relative z-10 flex h-full flex-col gap-5 text-white">
                <div className="flex items-center justify-between text-sm font-semibold uppercase tracking-wide text-orange-100/80">
                  <span>Step {index + 1}</span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs text-white">Liquid Card</span>
                </div>
                <h3 className="text-2xl font-bold text-white/90">{step.title}</h3>
                <ul className="space-y-3 text-sm text-white/80">
                  {step.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckIcon className="h-5 w-5 flex-shrink-0 text-orange-200" />
                      <span className="leading-6">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
