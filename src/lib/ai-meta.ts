import { Sparkles, Bot, Gem, Code2, type LucideIcon } from "lucide-react";

interface AiMeta {
  label: string;
  icon: LucideIcon;
  colorClass: string;
}

// Key harus persis sama dengan string "aiUsed" di logs.json.
// Tambahin entry baru di sini kalau ada AI baru dipakai.
const AI_META: Record<string, AiMeta> = {
  "Claude 3.5 Sonnet": {
    label: "Claude",
    icon: Sparkles,
    colorClass: "text-violet-600 dark:text-violet-400",
  },
  "GPT-4o": {
    label: "ChatGPT",
    icon: Bot,
    colorClass: "text-emerald-600 dark:text-emerald-400",
  },
  "Gemini 1.5 Pro": {
    label: "Gemini",
    icon: Gem,
    colorClass: "text-blue-600 dark:text-blue-400",
  },
  "DeepSeek Coder": {
    label: "DeepSeek",
    icon: Code2,
    colorClass: "text-cyan-600 dark:text-cyan-400",
  },
};

const DEFAULT_META: AiMeta = {
  label: "AI",
  icon: Bot,
  colorClass: "text-muted-foreground",
};

export function getAiMeta(aiUsed: string): AiMeta {
  return AI_META[aiUsed] ?? DEFAULT_META;
}