import Link from "next/link";
import { Bot, Calendar } from "lucide-react";

type LogCardProps = {
  id: number;
  title: string;
  snippet: string;
  aiUsed: string;
  timestamp: string;
};

export default function LogCard({ id, title, snippet, aiUsed, timestamp }: LogCardProps) {
  const formattedDate = new Date(timestamp).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Link href={`/log/${id}`}>
      <div className="group bg-card border border-border rounded-2xl p-5 hover:border-blue-200 dark:hover:border-blue-800/60 hover:shadow-xl hover:shadow-blue-500/8 transition-all duration-200 cursor-pointer h-full flex flex-col">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded-full">
            {aiUsed}
          </span>
        </div>

        <h3 className="font-semibold text-foreground text-[15px] leading-snug mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {title}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1 line-clamp-2">
          {snippet}
        </p>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground pt-3 border-t border-border">
          <Calendar className="w-3.5 h-3.5" />
          {formattedDate}
        </div>
      </div>
    </Link>
  );
}