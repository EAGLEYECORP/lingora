"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { getLanguage } from "@/lib/languages";
import { loadLearner, stats } from "@/lib/learner";
import { Home, Stars, Cards, Globe } from "./Icons";

export default function Header() {
  const path = usePathname();
  const [prefs] = usePrefs();
  const [solid, setSolid] = useState(false);
  const [weekPct, setWeekPct] = useState(0);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!prefs) return;
    const l = loadLearner(prefs.target);
    const since = Date.now() - 7 * 86_400_000;
    const secs = Object.entries(l.week).filter(([d]) => new Date(d).getTime() >= since).reduce((a, [, s]) => a + s, 0);
    setWeekPct(Math.min(1, secs / (3 * 15 * 60))); // weekly rhythm: ~3 episodes
    void stats(l);
  }, [prefs, path]);

  if (path?.startsWith("/watch") || path?.startsWith("/onboarding")) return null;
  const lang = prefs ? getLanguage(prefs.target) : null;
  const nav = [
    { href: "/", label: "Home", icon: Home },
    { href: "/review", label: "Scene Replay", icon: Cards },
    { href: "/progress", label: "Fluency Map", icon: Stars },
  ];

  return (
    <>
      <header className={`header ${solid ? "solid" : ""}`}>
        <Link href="/" className="logo" aria-label="Lingora home">
          <span className="logo-mark">L</span>LINGORA
        </Link>
        <nav className="nav">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={path === n.href ? "active" : ""}>{n.label}</Link>
          ))}
        </nav>
        <div className="header-right">
          {lang && (
            <Link href="/onboarding?step=0" className="lang-pill" title="Change the language you're learning">
              <span className="lang-code">{lang.code}</span>
              <span>{lang.native}</span>
            </Link>
          )}
          <Link href="/progress" title="Weekly rhythm">
            <svg className="ring" viewBox="0 0 36 36" aria-label={`Weekly rhythm ${Math.round(weekPct * 100)}%`}>
              <defs>
                <linearGradient id="ringg" x1="0" x2="1"><stop offset="0" stopColor="#2de2c4" /><stop offset="1" stopColor="#8b5cff" /></linearGradient>
              </defs>
              <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="3.5" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="url(#ringg)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${weekPct * 94.2} 94.2`} transform="rotate(-90 18 18)" />
              <circle cx="18" cy="18" r="10" fill="#1d1d28" />
              <text x="18" y="22" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">{lang?.code.slice(0, 2).toUpperCase()}</text>
            </svg>
          </Link>
        </div>
      </header>
      <nav className="tabbar">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className={path === n.href ? "active" : ""}>
            <n.icon />
            {n.label.split(" ")[0]}
          </Link>
        ))}
        <Link href="/onboarding?step=0" className={path === "/onboarding" ? "active" : ""}>
          <Globe />
          Language
        </Link>
      </nav>
    </>
  );
}
