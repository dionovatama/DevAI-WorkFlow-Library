const aiEcosystem = [
  "ChatGPT",
  "Claude",
  "Gemini",
  "DeepSeek",
  "GitHub Copilot",
  "Grok",
];

export default function Footer() {
  return (
    <footer className="border-t border-accent/20 mt-16 py-10 px-8">
      <p className="text-center text-gray-500 text-xs uppercase tracking-wider mb-5">
        Terintegrasi dengan ekosistem AI
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {aiEcosystem.map((ai) => (
          <span
            key={ai}
            className="text-sm text-gray-300 bg-bg-elevated border border-accent/20 px-4 py-2 rounded-full hover:border-accent/50 hover:text-accent-light transition-colors"
          >
            {ai}
          </span>
        ))}
      </div>
    </footer>
  );
}