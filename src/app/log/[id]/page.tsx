import logs from "@/data/logs.json";
import { notFound } from "next/navigation";

export default async function LogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const log = logs.find((l) => l.id === Number(id));

  if (!log) {
    notFound();
  }

  const formattedDate = new Date(log.timestamp).toLocaleString("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
  });

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-accent-light mb-2">
        {log.title}
      </h1>
      <p className="text-gray-500 text-sm mb-4">{formattedDate}</p>

      <div className="flex flex-wrap gap-2 mb-8">
        <span className="text-xs bg-accent/10 text-accent-light px-3 py-1 rounded-full">
          {log.aiUsed}
        </span>
        {log.tools.map((tool) => (
          <span
            key={tool}
            className="text-xs bg-gray-700/40 text-gray-300 px-3 py-1 rounded-full"
          >
            {tool}
          </span>
        ))}
      </div>

      <div className="mb-8">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
          Prompt
        </h2>
        <div className="bg-bg-elevated border border-accent/20 rounded-xl p-5">
          <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">
            {log.prompt}
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
          Output / Hasil
        </h2>
        <pre className="bg-black/40 border border-accent/20 rounded-xl p-5 overflow-x-auto">
          <code className="text-sm text-accent-light font-mono">
            {log.output}
          </code>
        </pre>
      </div>
    </div>
  );
}