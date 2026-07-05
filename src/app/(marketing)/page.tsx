"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { motion } from "motion/react";
import LatestDocs from "../components/LatestDocs";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function LandingPage() {
  return (
    <>
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-20 w-[700px] h-[700px] bg-blue-400/8 dark:bg-blue-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-violet-400/8 dark:bg-violet-600/8 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="max-w-5xl mx-auto px-4 sm:px-6 text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.04]"
        >
          Build, documentation &{" "}
          <span
            style={{
              background:
                "linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #2563eb 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Share AI Workflows
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Platform untuk menyimpan, berbagi, dan menemukan alur kerja AI. Buat alur kerja AI anda sendiri
        </motion.p>

        <motion.div variants={item} className="flex items-center justify-center">
          <Link
            href="/dashboard"
            className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2 justify-center"
          >
            <Plus className="w-4 h-4" />
            Create Workflow
          </Link>
        </motion.div>
      </motion.div>
    </div>

    <LatestDocs />
    </>
  );
}