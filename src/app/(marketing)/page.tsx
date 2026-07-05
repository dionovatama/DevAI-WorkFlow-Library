import Link from "next/link";
import { Compass, Plus, ArrowRight, Search } from "lucide-react";
import logs from "@/data/logs.json";
import LogCard from "../components/LogCard";

export default function LandingPage() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-20 w-[700px] h-[700px] bg-blue-400/8 dark:bg-blue-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-violet-400/8 dark:bg-violet-600/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/60 text-blue-600 dark:text-blue-400 text-sm font-medium mb-8">
          Over 24,800 production-ready workflows
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.04]">
          Discover, Build &{" "}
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
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Platform terbuka untuk workflow AI, prompt, dan otomasi. Jelajahi
          ribuan solusi buatan komunitas untuk ChatGPT, Claude, n8n, Zapier,
          LangChain, dan lainnya.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2 justify-center"
          >
            <Compass className="w-4 h-4" />
            Explore Library
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-3.5 border border-border bg-background text-foreground font-semibold rounded-2xl hover:bg-muted transition-all flex items-center gap-2 justify-center"
          >
            <Plus className="w-4 h-4" />
            Create Workflow
          </Link>
        </div>

        <div className="relative max-w-xl mx-auto">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search workflows, tools, or categories..."
              className="w-full pl-12 pr-28 py-3.5 bg-card border border-border rounded-2xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-400 transition-all"
            />
            <button className="absolute right-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-all">
              Search
            </button>
          </div>
        </div>
      </div>
      
    </div>
  );
}