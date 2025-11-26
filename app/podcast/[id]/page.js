import podcasts from "../../../data/podcasts.json";
import Link from "next/link";

export function generateStaticParams() {
  return podcasts.map((p) => ({ id: String(p.id) }));
}

export const dynamicParams = false;

export const metadata = {
  title: "Podcast ? Maximalist",
};

export default function PodcastDetail({ params }) {
  const pod = podcasts.find((p) => String(p.id) === params.id);
  if (!pod) return (
    <main className="px-6 md:px-10 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-extrabold">Not found</h1>
        <Link href="/" className="underline">Go back</Link>
      </div>
    </main>
  );
  return (
    <main className="relative px-6 md:px-10 py-16">
      <div className="absolute inset-0 -z-10 bg-[conic-gradient(from_90deg_at_50%_50%,#ff00a8_0deg,#ffd400_120deg,#00fff0_240deg,#ff00a8_360deg)] opacity-20" />
      <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <div className="h-64 rounded-3xl bg-[radial-gradient(circle_at_20%_20%,rgba(255,0,153,.4),transparent_60%),radial-gradient(circle_at_80%_30%,rgba(255,204,0,.35),transparent_55%),radial-gradient(circle_at_30%_80%,rgba(0,255,255,.35),transparent_55%)]" />
        </div>
        <div className="md:col-span-2">
          <h1 className="text-5xl font-extrabold">{pod.title}</h1>
          <p className="mt-4 text-white/80">{pod.description}</p>
          <div className="mt-6 text-white/60 text-sm flex gap-4">
            <span>? {pod.rating.toFixed(1)}</span>
            <span>{pod.episodes} episodes</span>
            <span>by {pod.author}</span>
            <span>Category: {pod.category}</span>
          </div>
          <Link href="/" className="mt-8 inline-block underline">? Back to catalog</Link>
        </div>
      </div>
    </main>
  );
}
