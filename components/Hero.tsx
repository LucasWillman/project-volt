"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import QuickActions from "./QuickActions";

export default function Hero() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    const query = search.toLowerCase().trim();

    if (query.includes("ohm")) {
      router.push("/calculators/ohms-law");
      return;
    }

    if (query.includes("voltage")) {
      router.push("/calculators");
      return;
    }

    if (query.includes("wire")) {
      router.push("/calculators");
      return;
    }

    alert("Coming soon! We're still building that feature.");
  };

  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">

      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-500">
        Built by Electricians
      </p>

      <h1 className="text-5xl font-extrabold text-gray-900 md:text-7xl">
        Electrician Headquarters
      </h1>

      <p className="mt-6 max-w-3xl text-xl text-gray-600">
        The Electrician's Toolbox
      </p>

      <p className="mt-4 max-w-2xl text-lg text-gray-500">
        Calculators, code references, troubleshooting, and AI-powered assistance—all in one place.
      </p>

      <div className="mt-12 w-full max-w-3xl">

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
          placeholder="Ask an electrician..."
          className="w-full rounded-2xl border-2 border-gray-200 bg-white px-6 py-6 text-lg shadow-md transition focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-100"
        />

        <div className="mt-4 flex justify-center">
          <button
            onClick={handleSearch}
            className="rounded-xl bg-yellow-400 px-8 py-3 font-semibold text-gray-900 transition hover:bg-yellow-500"
          >
            Search
          </button>
        </div>

      </div>

      <QuickActions />

    </section>
  );
}