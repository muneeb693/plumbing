import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Real Deal Plumbing | 24/7 Emergency Plumber in Stockton, CA",
  description: "Call Robert at (209) 622-7601 for residential plumbing in Stockton, California. Get a free estimate for drain cleaning, leaks, pipe repairs and water heater service.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
