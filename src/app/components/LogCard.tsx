"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { getAiMeta } from "@/lib/ai-meta";
import type { Workflow } from "@/types/workflow";

export default function LogCard({ workflow }: { workflow: Workflow }) {
  const [saved, setSaved] = useState(false);
  const { label, icon: Icon, colorClass } = getAiMeta(workflow.aiUsed);

  return (
    <Link
      href={`/workflow/${workflow.id}`}
      className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl bg-muted ${colorClass}`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {label}
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setSaved((s) => !s);
          }}
          aria-label={saved ? "Hapus dari simpanan" : "Simpan workflow"}
          className="text-muted-foreground transition-colors hover:text-primary"
        >
          <Bookmark
            className={`h-4 w-4 ${saved ? "fill-primary text-primary" : ""}`}
          />
        </button>
      </div>

      <div>
        <h3 className="text-base font-semibold text-primary group-hover:underline">
          {workflow.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {workflow.snippet}
        </p>
      </div>

      <div className="mt-auto flex flex-wrap gap-2">
        {workflow.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
          >
            #{tag}
          </span>
        ))}
      </div>
    </Link>
  );
}