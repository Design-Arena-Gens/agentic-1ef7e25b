"use client";

import { useEffect, useMemo, useState } from "react";
import podcastsData from "../data/podcasts.json";
import Link from "next/link";

function GradientTitle() {
  return (
    <div className="relative">
      <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500 via-amber-400 to-cyan-400 blur-2xl opacity-30 animate-pulse" />
      <h1 className="relative text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
        Maximalist Podcasts
      </h1>
    </div>
  );
}

function Tag({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full border transition-all text-sm md:text-base ${
        active
          ? "bg-white text-black border-white shadow-[0_0_30px_#fff]"
          : "bg-black/30 text-white border-white/30 hover:border-white/60"
      }`}
    >
      {label}
    </button>
  );
}

function Card({ pod }) {
  return (
    <Link href={`/podcast/${pod.id}`} className="group">
      <div className="relative p-1 rounded-3xl overflow-hidden bg-gradient-to-br from-fuchsia-600 via-amber-500 to-cyan-500">
        <div className="rounded-2xl p-5 h-full bg-black/85 backdrop-blur-sm border border-white/10 group-hover:border-white/30 transition-colors">
          <div className="h-40 rounded-xl mb-4 bg-[radial-gradient(circle_at_20%_20%,rgba(255,0,153,.4),transparent_60%),radial-gradient(circle_at_80%_30%,rgba(255,204,0,.35),transparent_55%),radial-gradient(circle_at_30%_80%,rgba(0,255,255,.35),transparent_55%)]" />
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg md:text-xl font-bold line-clamp-1">{pod.title}</h3>
            <span className="text-xs px-2 py-1 rounded-full bg-white text-black">{pod.category}</span>
          </div>
          <p className="mt-2 text-white/80 text-sm line-clamp-2">{pod.description}</p>
          <div className="mt-4 flex items-center justify-between text-white/60 text-xs">
            <span>? {pod.rating.toFixed(1)}</span>
            <span>{pod.episodes} episodes</span>
            <span>by {pod.author}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("trending");

  const categories = useMemo(() => {
    const all = new Set(["All", ...podcastsData.map((p) => p.category)]);
    return Array.from(all);
  }, []);

  const filtered = useMemo(() => {
    let out = podcastsData;
    if (category !== "All") out = out.filter((p) => p.category === category);
    if (q) {
      const qq = q.toLowerCase();
      out = out.filter(
        (p) =>
          p.title.toLowerCase().includes(qq) ||
          p.description.toLowerCase().includes(qq) ||
          p.author.toLowerCase().includes(qq)
      );
    }
    if (sort === "trending") out = [...out].sort((a, b) => b.rating - a.rating);
    if (sort === "new") out = [...out].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    if (sort === "episodes") out = [...out].sort((a, b) => b.episodes - a.episodes);
    return out;
  }, [q, category, sort]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (q) url.searchParams.set("q", q); else url.searchParams.delete("q");
    if (category && category !== "All") url.searchParams.set("cat", category); else url.searchParams.delete("cat");
    if (sort && sort !== "trending") url.searchParams.set("sort", sort); else url.searchParams.delete("sort");
    history.replaceState(null, "", url.toString());
  }, [q, category, sort]);

  return (
    <main>
      <section className="relative px-6 md:px-10 py-16 md:py-24">
        <div className="absolute inset-0 -z-10 bg-[conic-gradient(from_90deg_at_50%_50%,#ff00a8_0deg,#ffd400_120deg,#00fff0_240deg,#ff00a8_360deg)] opacity-20" />
        <div className="max-w-7xl mx-auto">
          <GradientTitle />
          <p className="mt-4 text-xl text-white/80 max-w-3xl">
            Loud gradients. Punchy type. Infinite discovery. Browse a maximalist collection of podcasts.
          </p>

          <div className="mt-8 grid md:grid-cols-3 gap-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search podcasts, hosts, topics..."
              className="px-5 py-4 rounded-2xl bg-white/10 border border-white/20 focus:border-white/50 outline-none"
            />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-5 py-4 rounded-2xl bg-white/10 border border-white/20">
              <option value="trending">Trending</option>
              <option value="new">Recently Updated</option>
              <option value="episodes">Most Episodes</option>
            </select>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {categories.map((c) => (
                <Tag key={c} label={c} active={category === c} onClick={() => setCategory(c)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 pb-20">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <Card key={p.id} pod={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
