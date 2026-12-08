import React, { useEffect, useRef, useState } from 'react';
import { Shield, Lock, Sparkles, Search, CloudRain, CloudLightning, Snowflake, Sun, MoonStar } from 'lucide-react';
import type { CopyBundle } from '../data/i18n';

type WeatherId = 'rain' | 'storm' | 'snow' | 'sunny' | 'night';
type SearchEngine = 'google' | 'ddg' | 'perplexity';

interface Props {
  copy: CopyBundle;
}

const WEATHER_BG: Record<WeatherId, string> = {
  rain: 'linear-gradient(180deg, #0D1B36 0%, #162B4D 60%, #101D38 100%)',
  storm: 'linear-gradient(180deg, #0A1024 0%, #1A1F3C 55%, #0F172A 100%)',
  snow: 'linear-gradient(180deg, #162A4A 0%, #234066 60%, #14243D 100%)',
  sunny: 'linear-gradient(180deg, #0E2954 0%, #1C4D7A 58%, #132C52 100%)',
  night: 'linear-gradient(180deg, #050919 0%, #0D1633 60%, #0A1024 100%)'
};

const WEATHER_ICONS: Record<WeatherId, React.ReactNode> = {
  rain: <CloudRain className="w-3.5 h-3.5" />,
  storm: <CloudLightning className="w-3.5 h-3.5" />,
  snow: <Snowflake className="w-3.5 h-3.5" />,
  sunny: <Sun className="w-3.5 h-3.5" />,
  night: <MoonStar className="w-3.5 h-3.5" />
};

export const InteractiveBrowserDemo: React.FC<Props> = ({ copy }) => {
  const [weather, setWeather] = useState<WeatherId>('night');
  const [engine, setEngine] = useState<SearchEngine>('ddg');
  const [shieldOn, setShieldOn] = useState(true);
  const [query, setQuery] = useState('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let frame = 0;

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * 900,
      y: Math.random() * 110,
      speed: 1.2 + Math.random() * 2.8,
      size: 1 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2
    }));

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      frame++;

      if (weather === 'rain' || weather === 'storm') {
        ctx.strokeStyle = weather === 'storm' ? 'rgba(186, 230, 253, 0.5)' : 'rgba(125, 211, 252, 0.42)';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        for (const p of particles) {
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 4, p.y + 12);
          if (!reduceMotion) {
            p.y += p.speed * 2.5;
            p.x -= 0.8;
            if (p.y > h) {
              p.y = -10;
              p.x = Math.random() * (w + 40);
            }
          }
        }
        ctx.stroke();
        if (weather === 'storm' && !reduceMotion && frame % 130 > 125) {
          ctx.fillStyle = 'rgba(224, 242, 254, 0.16)';
          ctx.fillRect(0, 0, w, h);
        }
      } else if (weather === 'snow') {
        ctx.fillStyle = 'rgba(241, 245, 249, 0.8)';
        for (const p of particles) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          if (!reduceMotion) {
            p.y += p.speed * 0.45;
            p.x += Math.sin(frame * 0.03 + p.phase) * 0.5;
            if (p.y > h) {
              p.y = -5;
              p.x = Math.random() * w;
            }
          }
        }
      } else if (weather === 'sunny') {
        const g = ctx.createRadialGradient(w * 0.84, 18, 4, w * 0.84, 18, 120);
        g.addColorStop(0, 'rgba(253, 224, 71, 0.42)');
        g.addColorStop(0.5, 'rgba(56, 189, 248, 0.14)');
        g.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      } else {
        // Starry night + subtle moon glow
        const moon = ctx.createRadialGradient(w * 0.86, 26, 2, w * 0.86, 26, 60);
        moon.addColorStop(0, 'rgba(224, 242, 254, 0.35)');
        moon.addColorStop(1, 'rgba(224, 242, 254, 0)');
        ctx.fillStyle = moon;
        ctx.fillRect(0, 0, w, h);
        for (const p of particles) {
          const alpha = 0.25 + 0.65 * Math.abs(Math.sin(frame * 0.025 + p.phase));
          ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, [weather]);

  const activeWeather = copy.demo.weathers.find((w) => w.id === weather) || copy.demo.weathers[4];

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Interactive Weather & Shield Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-4" dir="ltr">
        <span className="text-xs font-semibold text-slate-400 mr-1">{copy.demo.weatherLabel}:</span>
        {copy.demo.weathers.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setWeather(w.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              weather === w.id
                ? 'bg-sky-400/20 text-sky-200 border border-sky-400/60 shadow-[0_0_20px_rgba(56,189,248,0.22)]'
                : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:bg-white/[0.08]'
            }`}
          >
            {WEATHER_ICONS[w.id]}
            <span>{w.label}</span>
          </button>
        ))}
      </div>

      {/* Browser Frame */}
      <div
        dir="ltr"
        className="rounded-2xl overflow-hidden border border-sky-300/20 shadow-[0_32px_90px_rgba(0,0,0,0.72)] bg-[#070B19]"
      >
        {/* Living Sky Header (Tab Strip + Toolbar) */}
        <div className="relative overflow-hidden border-b border-white/10" style={{ background: WEATHER_BG[weather] }}>
          <canvas
            ref={canvasRef}
            width={900}
            height={92}
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          />

          {/* Tab Strip + 3D Window Orbs */}
          <div className="relative z-10 flex items-center justify-between px-3.5 pt-2.5 pb-1.5 gap-3">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-t-xl bg-[#0B1228]/85 border border-b-0 border-sky-300/25 text-xs font-semibold text-white">
                <img src={`${import.meta.env.BASE_URL}kovano-logo.png`} alt="" className="w-4 h-4 rounded-full" />
                <span className="truncate">Kovano Start Page</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-t-xl bg-white/[0.05] text-xs text-slate-300">
                <span>YouTube · Ad-Free</span>
              </div>
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-t-xl bg-white/[0.05] text-xs text-slate-300">
                <span>📦 Kovano Unpack</span>
              </div>
            </div>

            {/* Kovano 22px 3D Colored Glass Window Orbs */}
            <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
              <span className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-300/90 to-amber-600/80 border border-amber-200/50 shadow-inner" />
              <span className="w-5 h-5 rounded-full bg-gradient-to-br from-emerald-300/90 to-emerald-600/80 border border-emerald-200/50 shadow-inner" />
              <span className="w-5 h-5 rounded-full bg-gradient-to-br from-rose-400/95 to-red-700/85 border border-rose-200/50 shadow-inner" />
            </div>
          </div>

          {/* Omnibox & Toolbar */}
          <div className="relative z-10 flex items-center gap-2.5 px-3.5 pb-2.5 pt-1">
            <div className="flex-1 flex items-center gap-2 h-9 px-3.5 rounded-full bg-[#090E20]/80 border border-sky-300/20 text-xs text-slate-300">
              <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate text-slate-200">kovano://newtab</span>
              <span className="ml-auto hidden sm:inline-flex items-center gap-1 text-[11px] text-sky-300/90 font-semibold">
                {WEATHER_ICONS[weather]} {activeWeather.temp}
              </span>
            </div>

            {/* Live Kovano Shield Pill */}
            <button
              type="button"
              onClick={() => setShieldOn((s) => !s)}
              className={`h-9 px-3 rounded-full text-xs font-bold inline-flex items-center gap-1.5 border transition-all ${
                shieldOn
                  ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                  : 'bg-rose-500/15 border-rose-400/40 text-rose-200'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{shieldOn ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>

        {/* Simulated Kovano Start Page Content */}
        <div className="relative px-5 sm:px-10 py-8 sm:py-10 bg-[radial-gradient(80%_70%_at_50%_0%,rgba(37,99,235,0.22),transparent_70%),#070B19]">
          <div className="max-w-xl mx-auto text-center">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <img src={`${import.meta.env.BASE_URL}kovano-logo.png`} alt="Kovano Browser" className="w-10 h-10 rounded-full shadow-lg shadow-sky-500/25" />
              <span className="text-xl font-extrabold tracking-tight text-white">Kovano</span>
            </div>

            {/* Search Input */}
            <div className="flex items-center gap-2.5 h-12 px-4 rounded-2xl bg-[#0D152E]/90 border border-sky-300/25 shadow-lg">
              <Search className="w-4 h-4 text-sky-300 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.demo.searchPlaceholder}
                aria-label={copy.demo.searchPlaceholder}
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-200 shrink-0">
                {engine === 'google' ? 'Google' : engine === 'ddg' ? 'DuckDuckGo' : 'Perplexity'}
              </span>
            </div>

            {/* 1-Click Search Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
              {[
                { id: 'google' as const, label: 'G Google' },
                { id: 'ddg' as const, label: '🦆 DuckDuckGo (Private)' },
                { id: 'perplexity' as const, label: '✨ Perplexity AI' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEngine(item.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    engine === item.id
                      ? 'bg-gradient-to-r from-blue-600/70 to-cyan-500/60 text-white border border-sky-300/60'
                      : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Live Privacy Shield Stats Bar */}
            <div className="grid grid-cols-3 gap-2.5 mt-6">
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                <div className="text-lg sm:text-xl font-extrabold tabular-nums text-cyan-300">
                  {shieldOn ? '1,482' : '0'}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{copy.demo.adsBlocked}</div>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                <div className="text-lg sm:text-xl font-extrabold tabular-nums text-emerald-300">
                  {shieldOn ? '319' : '0'}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{copy.demo.trackersCleaned}</div>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                <div className="text-lg sm:text-xl font-extrabold tabular-nums text-indigo-300">
                  {shieldOn ? '47' : '0'}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5 flex items-center justify-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-300" />
                  <span>{copy.demo.sponsorsSkipped}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
