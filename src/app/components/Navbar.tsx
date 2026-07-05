import Link from "next/link";
import { Network } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <Network className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-foreground tracking-tight">
            AI Workflow Library
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <Link
            href="/dashboard"
            className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-xl hover:bg-muted transition-all"
          >
            Explore
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/dashboard"
            className="hidden md:block px-4 py-2 text-sm text-muted-foreground border border-border rounded-xl hover:bg-muted transition-all"
          >
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 rounded-xl hover:opacity-90 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}