"use client";

import { useRouter } from "next/navigation";

export default function QuickActions() {
  const router = useRouter();

  const suggestions = [
    {
      icon: "⚡",
      text: "Calculate voltage drop",
      route: "/calculators",
    },
    {
      icon: "🔌",
      text: "What wire size do I need?",
      route: "/calculators",
    },
    {
      icon: "💡",
      text: "Explain a 3-way switch",
      route: "/learn",
    },
    {
      icon: "📏",
      text: "Size conduit for THHN",
      route: "/calculators",
    },
  ];

  return (
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      {suggestions.map((item) => (
        <button
          key={item.text}
          onClick={() => router.push(item.route)}
          className="rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:-translate-y-0.5 hover:border-yellow-500 hover:bg-yellow-50 hover:text-yellow-700"
        >
          <span className="mr-2">{item.icon}</span>
          {item.text}
        </button>
      ))}
    </div>
  );
}