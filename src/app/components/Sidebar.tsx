const dummyLogs = [
  { id: 1, title: "Setup Auth dengan NextAuth" },
  { id: 2, title: "Debugging CORS Error di API" },
  { id: 3, title: "Optimasi Query PostgreSQL" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-bg-elevated border-r border-accent/20 p-4 fixed left-0 top-0">
      <h2 className="text-accent-light font-bold text-lg mb-4">
        Dokumentasi
      </h2>
      <ul className="space-y-2">
        {dummyLogs.map((log) => (
          <li
            key={log.id}
            className="text-sm text-gray-300 hover:text-accent-light cursor-pointer transition-colors"
          >
            {log.title}
          </li>
        ))}
      </ul>
    </aside>
  );
}