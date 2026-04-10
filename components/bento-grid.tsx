"use client";

import { bentoCards, bio } from "@/lib/data";
import { motion } from "framer-motion";
import { CircleCheck, Code, GraduationCap, MapPin } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "map-pin": MapPin,
  code: Code,
  "graduation-cap": GraduationCap,
  "circle-check": CircleCheck,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export function BentoGrid() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-32">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid auto-rows-min gap-4 md:grid-cols-4"
      >
        {/* Large bio card — spans 2 cols */}
        <motion.div
          variants={cardVariants}
          className="glass rounded-2xl p-8 md:col-span-2 md:row-span-2"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            About
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted">{bio}</p>
        </motion.div>

        {/* Small info cards */}
        {bentoCards.map((card) => {
          const Icon = iconMap[card.icon];
          return (
            <motion.div
              key={card.label}
              variants={cardVariants}
              className="glass group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/20 hover:shadow-[0_0_30px_-5px] hover:shadow-accent/10"
            >
              {Icon && <Icon className="mb-3 h-5 w-5 text-accent" />}
              <p className="text-xs font-medium uppercase tracking-widest text-muted">
                {card.label}
              </p>
              <p className="mt-1 font-medium">{card.value}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
