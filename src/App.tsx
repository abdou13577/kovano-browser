import React, { useEffect, useState } from 'react';
import {
  Download,
  ShieldCheck,
  Sparkles,
  Check,
  X,
  ChevronDown,
  Globe,
  Laptop,
  PackageOpen,
  Volume2,
  Smartphone,
  Moon,
  Layers,
  CloudSun,
  ArrowRight,
  Lock
} from 'lucide-react';
import { COPY, type Lang } from './data/i18n';
import { KOVANO_CONFIG } from './data/config';
import { InteractiveBrowserDemo } from './components/InteractiveBrowserDemo';

function detectInitialLang(): Lang {
  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('ar')) return 'ar';
  if (nav.startsWith('de')) return 'de';
  if (nav.startsWith('fr')) return 'fr';
  return 'en';
}

function detectIsMac(): boolean {
  return /macintosh|mac os x/i.test(navigator.userAgent || '');
}

const FEATURE_ICONS = [
  <CloudSun className="w-5 h-5 text-sky-300" />,
  <PackageOpen className="w-5 h-5 text-cyan-300" />,
  <Volume2 className="w-5 h-5 text-indigo-300" />,
  <Smartphone className="w-5 h-5 text-emerald-300" />,
  <Moon className="w-5 h-5 text-violet-300" />,
  <Layers className="w-5 h-5 text-amber-300" />
];

export default function App() {
  const [lang, setLang] = useState<Lang>(detectInitialLang);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [macNotified, setMacNotified] = useState(false);
  const isMac = detectIsMac();
  const c = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = c.dir;
  }, [lang, c.dir]);

  const renderCell = (val: boolean | string, highlight = false) => {
    if (val === true) {
      return (
        <span
          className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
            highlight ? 'bg-emerald-400/20 text-emerald-300' : 'bg-white/10 text-slate-300'
          }`}
        >
          <Check className="w-3.5 h-3.5" />
        </span>
      );
    }
    if (val === false) {
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/[0.03] text-slate-600">
          <X className="w-3.5 h-3.5" />
        </span>
      );
    }
    return <span className="text-xs font-semibold text-amber-300/90">{val}</span>;
  };

  return (
    <div className="min-h-screen bg-[#050814] text-[#F2F6FF] aurora-glow">
      {/* Floating Glass Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#050814]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <img
              src={`${import.meta.env.BASE_URL}kovano-logo.png`}
              alt="Kovano Browser"
              className="w-9 h-9 rounded-full shadow-md shadow-sky-500/25 group-hover:scale-105 transition-transform"
            />
            <div className="leading-tight">
              <div className="font-extrabold text-[15px] tracking-tight text-white">Kovano Browser</div>
              <div className="text-[11px] font-semibold text-sky-300/85">v{KOVANO_CONFIG.version}</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">{c.nav.features}</a>
            <a href="#privacy" className="hover:text-white transition-colors">{c.nav.privacy}</a>
            <a href="#compare" className="hover:text-white transition-colors">{c.nav.compare}</a>
            <a href="#download" className="hover:text-white transition-colors">{c.nav.download}</a>
            <a href="#faq" className="hover:text-white transition-colors">{c.nav.faq}</a>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Language Switcher */}
            <div className="inline-flex items-center gap-1 px-2.5 h-9 rounded-full bg-white/[0.05] border border-white/10">
              <Globe className="w-3.5 h-3.5 text-sky-300" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                aria-label="Language"
                className="bg-transparent text-xs font-bold text-slate-100 focus:outline-none cursor-pointer"
              >
                <option value="en" className="bg-[#090F22]">EN</option>
                <option value="ar" className="bg-[#090F22]">العربية</option>
                <option value="de" className="bg-[#090F22]">DE</option>
                <option value="fr" className="bg-[#090F22]">FR</option>
              </select>
            </div>

            <a
              href="#download"
              className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-600/30 hover:brightness-110 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{c.nav.cta}</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="pt-14 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/30 text-sky-200 text-xs font-bold mb-6">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>{c.hero.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] max-w-4xl mx-auto">
              <span className="text-white">{c.hero.titleLine1} </span>
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                {c.hero.titleAccent}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300/90 max-w-2xl mx-auto leading-relaxed">
              {c.hero.subtitle}
            </p>

            {isMac && (
              <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-200 text-xs sm:text-sm font-semibold">
                <Laptop className="w-4 h-4 shrink-0" />
                <span>{c.hero.macDetectedNote}</span>
              </div>
            )}

            {/* Primary Download CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={KOVANO_CONFIG.windowsDirectUrl}
                className="inline-flex items-center gap-2.5 h-12 px-7 rounded-2xl bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 text-white font-extrabold text-sm sm:text-base shadow-[0_14px_40px_rgba(37,99,235,0.45)] hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <Download className="w-4 h-4" />
                <span>{c.hero.btnDirect}</span>
              </a>

              <a
                href={KOVANO_CONFIG.microsoftStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 h-12 px-6 rounded-2xl glass-panel text-slate-100 font-bold text-sm sm:text-base hover:border-sky-400/50 hover:bg-white/[0.08] transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>{c.hero.btnStore}</span>
              </a>
            </div>

            {/* Trust Strip */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-400">
              {c.hero.trustItems.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            {/* Interactive Browser Showcase */}
            <div className="mt-12 sm:mt-14">
              <p className="text-xs font-semibold text-sky-300/85 mb-3">{c.hero.demoHint}</p>
              <InteractiveBrowserDemo copy={c} />
            </div>
          </div>
        </section>

        {/* BENTO FEATURES GRID */}
        <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl">
              <div className="text-xs font-extrabold tracking-widest uppercase text-sky-400 mb-3">
                {c.features.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {c.features.title}
              </h2>
              <p className="mt-3 text-slate-400 text-base">{c.features.subtitle}</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {c.features.items.map((f, i) => (
                <article key={f.title} className="glass-card rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 grid place-items-center">
                        {FEATURE_ICONS[i]}
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-sky-400/10 text-sky-300 border border-sky-400/20">
                        {f.metric}
                      </span>
                    </div>
                    <div className="text-[11px] font-extrabold tracking-wider uppercase text-slate-400 mb-1.5">
                      {f.tag}
                    </div>
                    <h3 className="text-lg font-extrabold text-white mb-2">{f.title}</h3>
                    <p className="text-sm text-slate-300/85 leading-relaxed">{f.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRIVACY ARCHITECTURE SECTION */}
        <section id="privacy" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <div className="glass-panel rounded-3xl p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="text-xs font-extrabold tracking-widest uppercase text-emerald-400 mb-3">
                    {c.privacy.eyebrow}
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                    {c.privacy.title}
                  </h2>
                  <p className="mt-4 text-slate-300/90 leading-relaxed">{c.privacy.subtitle}</p>

                  <div className="mt-7 space-y-4">
                    {c.privacy.pillars.map((p) => (
                      <div key={p.title} className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-lg bg-emerald-400/15 border border-emerald-400/30 grid place-items-center shrink-0 mt-0.5">
                          <Lock className="w-3.5 h-3.5 text-emerald-300" />
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm">{p.title}</div>
                          <div className="text-xs sm:text-sm text-slate-400 mt-0.5">{p.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Visual URL Cleaner Comparison */}
                <div className="space-y-4" dir="ltr">
                  <div className="rounded-2xl bg-[#070B19] border border-rose-400/25 p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-rose-300 mb-2">
                      {c.privacy.urlBeforeLabel}
                    </div>
                    <code className="block text-xs text-slate-300 break-all font-mono leading-relaxed">
                      https://shop.example.com/product?id=42
                      <span className="text-rose-400 line-through bg-rose-500/15 px-1 rounded">
                        &amp;fbclid=IwAR3x9K...&amp;gclid=Cj0KC...&amp;utm_source=ads&amp;utm_campaign=retarget&amp;igshid=MzRl
                      </span>
                    </code>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-400/40 grid place-items-center text-emerald-300">
                      <ArrowRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#070B19] border border-emerald-400/35 p-4 shadow-[0_0_40px_rgba(16,185,129,0.12)]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 mb-2 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{c.privacy.urlAfterLabel}</span>
                    </div>
                    <code className="block text-xs sm:text-sm text-emerald-200 font-mono font-semibold">
                      https://shop.example.com/product?id=42
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMPARISON TABLE */}
        <section id="compare" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="text-xs font-extrabold tracking-widest uppercase text-sky-400 mb-3">
                {c.compare.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {c.compare.title}
              </h2>
              <p className="mt-3 text-slate-400">{c.compare.subtitle}</p>
            </div>

            <div className="glass-panel rounded-2xl overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-4 px-5 text-start font-bold text-slate-300">{c.compare.cols[0]}</th>
                    <th className="py-4 px-4 text-center font-extrabold text-sky-300 bg-sky-400/[0.07]">
                      {c.compare.cols[1]}
                    </th>
                    <th className="py-4 px-4 text-center font-bold text-slate-400">{c.compare.cols[2]}</th>
                    <th className="py-4 px-4 text-center font-bold text-slate-400">{c.compare.cols[3]}</th>
                    <th className="py-4 px-4 text-center font-bold text-slate-400">{c.compare.cols[4]}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.compare.rows.map((r) => (
                    <tr key={r.feature} className="border-b border-white/[0.06] last:border-b-0">
                      <td className="py-3.5 px-5 font-semibold text-slate-200">{r.feature}</td>
                      <td className="py-3.5 px-4 text-center bg-sky-400/[0.05]">{renderCell(r.kovano, true)}</td>
                      <td className="py-3.5 px-4 text-center">{renderCell(r.chrome)}</td>
                      <td className="py-3.5 px-4 text-center">{renderCell(r.edge)}</td>
                      <td className="py-3.5 px-4 text-center">{renderCell(r.brave)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* DOWNLOAD HUB */}
        <section id="download" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="text-xs font-extrabold tracking-widest uppercase text-cyan-400 mb-3">
                {c.download.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {c.download.title}
              </h2>
              <p className="mt-3 text-slate-400">{c.download.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Direct Windows .exe */}
              <div className="glass-card rounded-3xl p-7 flex flex-col justify-between border-sky-400/35 relative overflow-hidden">
                <div>
                  <span className="inline-block text-[11px] font-extrabold px-3 py-1 rounded-full bg-sky-400/15 text-sky-200 border border-sky-400/30 mb-4">
                    {c.download.winDirectBadge}
                  </span>
                  <h3 className="text-xl font-extrabold text-white">{c.download.winDirectTitle}</h3>
                  <p className="text-sm text-slate-300/85 mt-2 leading-relaxed">{c.download.winDirectDesc}</p>
                  <ul className="mt-5 space-y-2.5 text-xs text-slate-300">
                    {c.download.winDirectSpecs.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <a
                    href={KOVANO_CONFIG.windowsDirectUrl}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 hover:brightness-110 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>{c.download.winDirectBtn}</span>
                  </a>
                  <p className="mt-3 text-[11px] text-slate-400 leading-relaxed">{c.download.smartScreenTip}</p>
                </div>
              </div>

              {/* Microsoft Store Official */}
              <div className="glass-card rounded-3xl p-7 flex flex-col justify-between border-emerald-400/30">
                <div>
                  <span className="inline-block text-[11px] font-extrabold px-3 py-1 rounded-full bg-emerald-400/15 text-emerald-200 border border-emerald-400/30 mb-4">
                    {c.download.storeBadge}
                  </span>
                  <h3 className="text-xl font-extrabold text-white">{c.download.storeTitle}</h3>
                  <p className="text-sm text-slate-300/85 mt-2 leading-relaxed">{c.download.storeDesc}</p>
                  <ul className="mt-5 space-y-2.5 text-xs text-slate-300">
                    {c.download.storeSpecs.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <a
                    href={KOVANO_CONFIG.microsoftStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/45 text-emerald-100 font-extrabold text-sm inline-flex items-center justify-center gap-2 hover:bg-emerald-500/30 transition-all"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{c.download.storeBtn}</span>
                  </a>
                </div>
              </div>

              {/* macOS Coming Soon */}
              <div className="glass-card rounded-3xl p-7 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-[11px] font-extrabold px-3 py-1 rounded-full bg-indigo-400/15 text-indigo-200 border border-indigo-400/30 mb-4">
                    {c.download.macBadge}
                  </span>
                  <h3 className="text-xl font-extrabold text-white">{c.download.macTitle}</h3>
                  <p className="text-sm text-slate-300/85 mt-2 leading-relaxed">{c.download.macDesc}</p>
                </div>

                <div className="mt-6">
                  {macNotified ? (
                    <div className="p-3.5 rounded-xl bg-indigo-500/15 border border-indigo-400/35 text-xs font-semibold text-indigo-200 text-center">
                      {c.download.macNotifySuccess}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setMacNotified(true)}
                      className="w-full h-12 rounded-xl bg-white/[0.06] border border-white/15 text-slate-100 font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-white/[0.12] transition-all"
                    >
                      <Laptop className="w-4 h-4 text-indigo-300" />
                      <span>{c.download.macBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <div className="text-xs font-extrabold tracking-widest uppercase text-sky-400 mb-3">
                {c.faq.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">{c.faq.title}</h2>
            </div>

            <div className="space-y-3">
              {c.faq.items.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q} className="glass-panel rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      aria-expanded={open}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start font-bold text-sm sm:text-base text-white hover:bg-white/[0.03] transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-sky-300 shrink-0 transition-transform duration-200 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 text-sm text-slate-300/90 leading-relaxed border-t border-white/[0.06] pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        {/* ALSO BY THE CREATOR — AUTOVIBE SPOTLIGHT */}
        <section className="pb-16 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-amber-400/25">
              <div className="flex items-center gap-4 text-center sm:text-start flex-col sm:flex-row">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400/20 to-cyan-500/20 border border-amber-300/35 grid place-items-center shrink-0 overflow-hidden">
                  <img
                    src="https://www.google.com/s2/favicons?sz=128&domain=autovibe-app.com"
                    alt="AutoVibe"
                    className="w-9 h-9 rounded-lg object-contain"
                  />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                    {lang === 'ar'
                      ? 'من نفس المطوّر · شريك رسمي'
                      : lang === 'de'
                        ? 'VOM SELBEN ENTWICKLER'
                        : lang === 'fr'
                          ? 'PAR LE MÊME CRÉATEUR'
                          : 'ALSO BY THE CREATOR'}
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                    {lang === 'ar'
                      ? 'AutoVibe — سوق السيارات وقطع الغيار و Reels'
                      : lang === 'de'
                        ? 'AutoVibe — Marktplatz für Autos, Ersatzteile & Reels'
                        : lang === 'fr'
                          ? 'AutoVibe — Voitures, Pièces Auto & Reels'
                          : 'AutoVibe — Cars, Spare Parts & Automotive Reels'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300/85 mt-1">
                    {lang === 'ar'
                      ? 'اكتشف السيارات المستعملة وقطع الغيار ومقاطع الفيديو القصيرة — مدمج بضغطة واحدة داخل Kovano Browser.'
                      : lang === 'de'
                        ? 'Entdecke Gebrauchtwagen, Ersatzteile und kurze Auto-Reels — direkt in Kovano Browser integriert.'
                        : lang === 'fr'
                          ? 'Découvrez voitures d’occasion, pièces détachées et Reels auto — intégré dans Kovano Browser.'
                          : 'Discover used cars, spare parts, and short automotive Reels — featured inside Kovano Browser.'}
                  </p>
                </div>
              </div>
              <a
                href="https://autovibe-app.com/"
                target="_blank"
                rel="noopener"
                className="shrink-0 inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/25 hover:brightness-110 transition-all"
              >
                <span>{lang === 'ar' ? 'زيارة AutoVibe' : lang === 'de' ? 'AutoVibe öffnen' : lang === 'fr' ? 'Ouvrir AutoVibe' : 'Visit AutoVibe'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.07] py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <img src={`${import.meta.env.BASE_URL}kovano-logo.png`} alt="" className="w-7 h-7 rounded-full" />
            <div>
              <div className="font-bold text-slate-200">Kovano Browser 2.0</div>
              <div>{c.footer.tagline}</div>
            </div>
          </div>
          <div className="text-center sm:text-end">
            <div className="text-emerald-300/90 font-semibold">{c.footer.privacyNote}</div>
            <div className="mt-1">{c.footer.rights}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
