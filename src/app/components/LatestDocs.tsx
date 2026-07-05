"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import logs from "@/data/logs.json";
import LogCard from "./LogCard";
import type { Workflow } from "@/types/workflow";

const workflows = logs as Workflow[];

const headerVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const gridVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function LatestDocs() {
  const latest = [...workflows]
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
    .slice(0, 6);

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        className="mb-8 flex items-end justify-between"
        variants={headerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Dokumentasi Terbaru
          </h2>
          <p className="mt-2 text-muted-foreground">
            Interaksi AI terbaru yang didokumentasikan.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline sm:flex"
        >
          Lihat semua
          <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {latest.map((workflow) => (
          <motion.div
            key={workflow.id}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <LogCard workflow={workflow} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}