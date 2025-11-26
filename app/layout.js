import "./globals.css";
import { Inter } from "next/font/google";

export const metadata = {
  title: "Maximalist Podcasts",
  description: "A maximalist podcast catalog with bold aesthetics.",
  openGraph: {
    title: "Maximalist Podcasts",
    description: "Browse a maximalist catalog of podcasts",
    url: "https://agentic-1ef7e25b.vercel.app",
    siteName: "Maximalist Podcasts",
    type: "website",
  },
  icons: { icon: "/favicon.ico" },
};

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white antialiased`}>{children}</body>
    </html>
  );
}
