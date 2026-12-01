
"use client";

import { useState } from "react";

const modes = [
  "Overall",
  "Crystal PvP",
  "UHC",
  "Netherite OP",
  "SMP",
  "Sword",
  "Axe",
  "Mace",
];

const demoPlayers = [
  { name: "BelgianPro", scores: [950, 900, 850, 900, 800, 920, 850, 870] },
  { name: "PvPKingBE", scores: [910, 950, 780, 870, 760, 900, 900, 850] },
  { name: "ShadowBE", scores: [875, 800, 920, 800, 850, 850, 830, 900] },
  { name: "EnderBelgium", scores: [820, 850, 810, 920, 880, 800, 850, 820] },
  { name: "CrystalBE", scores: [790, 980, 700, 780, 760, 820, 750, 780] },
];

export default function Home() {
  const [mode, setMode] = useState(0);
  const [search, setSearch] = useState("");

  const players = demoPlayers
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.scores[mode] - a.scores[mode]);

  return (
    <main className="min-h-screen bg-[#09090d] text-white">
      <header className="border-b border-red-900/40 bg-[#111116] p-5">
        <div className="mx-auto max-w-6xl">
          <div className="text-sm font-bold tracking-[0.3em] text-red-400">
            🇧🇪 BELGIUM MINECRAFT PVP
          </div>
          <h1 className="mt-3 text-4xl font-black">
            BELGIAN <span className="text-yellow-500">PVP</span>
          </h1>
          <p className="mt-2 text-gray-400">
            The home of Belgian Minecraft PvP rankings.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl p-5">
        <div className="grid grid-cols-3 gap-3">
          {[
            ["🏆", "8", "Gamemodes"],
            ["🇧🇪", "BE", "Belgium"],
            ["⚔️", "PVP", "Rankings"],
          ].map(([icon, value, label]) => (
            <div key={label} className="rounded-xl border border-white/10 bg-[#15151d] p-4">
              <div>{icon}</div>
              <div className="mt-2 text-2xl font-black text-yellow-500">{value}</div>
              <div className="text-xs text-gray-400">{label}</div>
            </div>
          ))}
        </div>

        <h2 className="mb-4 mt-10 text-2xl font-black">
          PLAYER <span className="text-red-500">RANKINGS</span>
        </h2>

        <div className="mb-4 flex flex-wrap gap-2">
          {modes.map((item, index) => (
            <button
              key={item}
              onClick={() => setMode(index)}
              className={`rounded-lg border px-4 py-2 text-sm ${
                mode === index
                  ? "border-red-500 bg-red-700 text-white"
                  : "border-white/10 bg-[#15151d] text-gray-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search a Minecraft player..."
          className="mb-5 w-full rounded-xl border border-white/10 bg-[#15151d] p-4 outline-none focus:border-red-500"
        />

        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#15151d]">
          <div className="grid grid-cols-[45px_1fr_auto] border-b border-white/10 p-4 text-xs font-bold uppercase text-gray-500">
            <span>Rank</span>
            <span>Player</span>
            <span>Points</span>
          </div>

          {players.map((player, index) => (
            <div
              key={player.name}
              className="grid grid-cols-[45px_1fr_auto] items-center border-b border-white/5 p-4"
            >
              <span className={index === 0 ? "text-yellow-400 font-black" : "text-gray-400"}>
                #{index + 1}
              </span>
              <span className="font-bold">{player.name}</span>
              <span className="font-black text-yellow-500">
                {player.scores[mode]} pts
              </span>
            </div>
          ))}
        </div>

        <footer className="mt-12 border-t border-white/10 py-6 text-center text-xs text-gray-500">
          BELGIAN PVP © 2026 — Community rankings 🇧🇪
        </footer>
      </section>
    </main>
  );
}
