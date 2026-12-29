"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import SurahName from "@/components/quran/SurahName";
import QuranScriptSelector, { QuranScript, QURAN_SCRIPTS } from "@/components/quran/QuranScriptSelector";
import WordByWord, { URDU_FONT, type WbwMeanings } from "@/components/quran/WordByWord";
import type { LocalSurah } from "@/lib/quranLocalServer";
import type { WbwLang } from "@/lib/quranTajweed";

interface Edition {
  identifier: string; language: string; name: string;
  englishName: string; format: string; type: string; direction: string;
}
interface Ayah {
  number: number; text: string; numberInSurah: number; juz: number; page?: number;
}

const AUDIO_CDN = "https://cdn.islamic.network/quran/audio/128/ar.alafasy";

// ── Language names ───────────────────────────────────────────────────────────
const LANG_NAMES: Record<string, { name: string; flag: string }> = {
  ar:{name:"Arabic",flag:"🇸🇦"},en:{name:"English",flag:"🇬🇧"},ur:{name:"Urdu",flag:"🇵🇰"},
  hi:{name:"Hindi",flag:"🇮🇳"},bn:{name:"Bengali",flag:"🇧🇩"},tr:{name:"Turkish",flag:"🇹🇷"},
  fr:{name:"French",flag:"🇫🇷"},de:{name:"German",flag:"🇩🇪"},es:{name:"Spanish",flag:"🇪🇸"},
  id:{name:"Indonesian",flag:"🇮🇩"},ms:{name:"Malay",flag:"🇲🇾"},ru:{name:"Russian",flag:"🇷🇺"},
  nl:{name:"Dutch",flag:"🇳🇱"},it:{name:"Italian",flag:"🇮🇹"},fa:{name:"Persian",flag:"🇮🇷"},
  ps:{name:"Pashto",flag:"🇦🇫"},so:{name:"Somali",flag:"🇸🇴"},sw:{name:"Swahili",flag:"🇰🇪"},
  ha:{name:"Hausa",flag:"🇳🇬"},sq:{name:"Albanian",flag:"🇦🇱"},az:{name:"Azerbaijani",flag:"🇦🇿"},
  bs:{name:"Bosnian",flag:"🇧🇦"},bg:{name:"Bulgarian",flag:"🇧🇬"},cs:{name:"Czech",flag:"🇨🇿"},
  fi:{name:"Finnish",flag:"🇫🇮"},gu:{name:"Gujarati",flag:"🇮🇳"},ja:{name:"Japanese",flag:"🇯🇵"},
  ko:{name:"Korean",flag:"🇰🇷"},ml:{name:"Malayalam",flag:"🇮🇳"},mr:{name:"Marathi",flag:"🇮🇳"},
  pl:{name:"Polish",flag:"🇵🇱"},pt:{name:"Portuguese",flag:"🇵🇹"},ro:{name:"Romanian",flag:"🇷🇴"},
  sd:{name:"Sindhi",flag:"🇵🇰"},si:{name:"Sinhala",flag:"🇱🇰"},ta:{name:"Tamil",flag:"🇮🇳"},
  te:{name:"Telugu",flag:"🇮🇳"},th:{name:"Thai",flag:"🇹🇭"},uz:{name:"Uzbek",flag:"🇺🇿"},
  zh:{name:"Chinese",flag:"🇨🇳"},ku:{name:"Kurdish",flag:"🏳️"},dv:{name:"Divehi",flag:"🇲🇻"},
};
const getLang = (code: string) => LANG_NAMES[code] ?? { name: code.toUpperCase(), flag: "🌐" };


export default function QuranReader({ surahId, initialSurah }: { surahId: number; initialSurah: LocalSurah }) {
  // Arabic text is self-hosted (QPC Hafs and QUL Indo-Pak Nastaleeq), loaded at build time.
  const surah = initialSurah;
  const [editions,        setEditions]        = useState<Edition[]>([]);
  const [selectedEd,      setSelectedEd]      = useState<string[]>([]);
  const [translations,    setTranslations]    = useState<Record<string, Ayah[]>>({});
  const [loadingTrans,    setLoadingTrans]    = useState(false);
  const [audioPlaying,    setAudioPlaying]    = useState<number | null>(null);
  const [showEditions,    setShowEditions]    = useState(false);
  const [showScripts,     setShowScripts]     = useState(false);
  const [searchEd,        setSearchEd]        = useState("");
  const [bookmark,        setBookmark]        = useState<number | null>(null);
  const [arabicSize,      setArabicSize]      = useState(28);
  const [transSize,       setTransSize]       = useState(14);
  const [darkMode,        setDarkMode]        = useState(false);
  const [playAll,         setPlayAll]         = useState(false);
  const [scriptStyle,     setScriptStyle]     = useState<QuranScript>("uthmani");
  const [hifzMode,        setHifzMode]        = useState(false);
  const [meanings,        setMeanings]        = useState<WbwMeanings>({ en: null, ur: null });
  const [meaningsFailed,  setMeaningsFailed]  = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Word by word has its own button. "other" only shows the note about more languages.
  const [showWbw,         setShowWbw]         = useState(false);
  const [wbwLang,         setWbwLang]         = useState<WbwLang>("en");
  const [wbwOther,        setWbwOther]        = useState(false);
  const wantEn = showWbw && wbwLang === "en";
  const wantUr = showWbw && wbwLang === "ur";

  // ── Load saved script preference ──────────────────────────────────────────
  useEffect(() => {
    const savedScript = localStorage.getItem("quran-script-style") as QuranScript;
    if (savedScript && ["uthmani", "indopak"].includes(savedScript)) {
      setScriptStyle(savedScript);
    }
    const savedHifz = localStorage.getItem("quran-hifz-mode");
    if (savedHifz === "true") setHifzMode(true);
    if (localStorage.getItem("quran-reader-wbw") === "true") setShowWbw(true);
    // Same language choice as the Tajweed page.
    if (localStorage.getItem("quran-tajweed-wbw-lang") === "ur") setWbwLang("ur");
  }, []);

  const toggleWbw = () => {
    localStorage.setItem("quran-reader-wbw", String(!showWbw));
    setShowWbw(!showWbw);
    setWbwOther(false);
  };

  const chooseWbwLang = (l: WbwLang) => {
    setWbwLang(l);
    setWbwOther(false);
    localStorage.setItem("quran-tajweed-wbw-lang", l);
  };

  const handleSelectScript = (s: QuranScript) => {
    setScriptStyle(s);
    localStorage.setItem("quran-script-style", s);
  };

  const handleToggleHifzMode = (enabled: boolean) => {
    setHifzMode(enabled);
    localStorage.setItem("quran-hifz-mode", String(enabled));
  };

  // ── Load translation list (Arabic text is already local) ────────────────
  useEffect(() => {
    fetch("https://api.alquran.cloud/v1/edition?format=text&type=translation")
      .then(r => r.json())
      .then(e => setEditions(e.data || []))
      .catch(() => setEditions([]));
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(`qb-${surahId}`);
    if (saved) setBookmark(parseInt(saved));
  }, [surahId]);

  // ── Load Translations ──────────────────────────────────────────────────────
  useEffect(() => {
    if (selectedEd.length === 0) { setTranslations({}); return; }
    setLoadingTrans(true);
    fetch(`https://api.alquran.cloud/v1/surah/${surahId}/editions/${selectedEd.join(",")}`)
      .then(r => r.json())
      .then(d => {
        const t: Record<string, Ayah[]> = {};
        (d.data || []).forEach((ed: { edition: Edition; ayahs: Ayah[] }) => {
          t[ed.edition.identifier] = ed.ayahs;
        });
        setTranslations(t); setLoadingTrans(false);
      }).catch(() => setLoadingTrans(false));
  }, [selectedEd, surahId]);

  // ── Load word meanings (only when switched on, one language at a time; large for long surahs) ──
  useEffect(() => {
    const missing = ([["en", wantEn], ["ur", wantUr]] as [WbwLang, boolean][])
      .filter(([l, want]) => want && meanings[l]?.surah !== surahId).map(([l]) => l);
    if (missing.length === 0) return;
    let cancelled = false;
    setMeaningsFailed(false);
    missing.forEach(l => {
      fetch(`/quran/wbw-${l}/${surahId}.json`)
        .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
        .then(d => { if (!cancelled) setMeanings(m => ({ ...m, [l]: d })); })
        .catch(() => { if (!cancelled) setMeaningsFailed(true); });
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantEn, wantUr, surahId]);

  const wbwLangs: WbwLang[] = [];
  if (wantUr && meanings.ur?.surah === surahId) wbwLangs.push("ur");
  if (wantEn && meanings.en?.surah === surahId) wbwLangs.push("en");

  // ── Audio ──────────────────────────────────────────────────────────────────
  const playAudio = (ayahNum: number) => {
    audioRef.current?.pause(); audioRef.current = null;
    if (audioPlaying === ayahNum) { setAudioPlaying(null); return; }
    const audio = new Audio(`${AUDIO_CDN}/${ayahNum}.mp3`);
    audioRef.current = audio; audio.play(); setAudioPlaying(ayahNum);
    audio.onended = () => {
      setAudioPlaying(null);
      if (playAll && surah) {
        const next = ayahNum + 1;
        if (next <= surah.ayahs[surah.ayahs.length - 1].number) {
          setTimeout(() => playAudio(next), 500);
        } else setPlayAll(false);
      }
    };
  };

  const toggleEd = (id: string) => setSelectedEd(p => p.includes(id) ? p.filter(e => e !== id) : [...p, id]);
  const saveBookmark = (n: number) => { setBookmark(n); localStorage.setItem(`qb-${surahId}`, n.toString()); };

  // ── Filter + group editions ────────────────────────────────────────────────
  const filtered = editions.filter(e => {
    const l = getLang(e.language).name.toLowerCase();
    const q = searchEd.toLowerCase();
    return e.englishName.toLowerCase().includes(q) || e.language.includes(q) || l.includes(q);
  });
  const byLang: Record<string, Edition[]> = {};
  filtered.forEach(e => { if (!byLang[e.language]) byLang[e.language] = []; byLang[e.language].push(e); });

  // ── Theme ──────────────────────────────────────────────────────────────────
  const bg      = darkMode ? "bg-gray-950" : "bg-white";
  const bgPage  = darkMode ? "bg-gray-900" : "bg-gray-50";
  const border  = darkMode ? "border-gray-800" : "border-gray-200";
  const text    = darkMode ? "text-gray-100" : "text-gray-900";
  const sub     = darkMode ? "text-gray-400" : "text-gray-500";
  const cardBg  = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200";
  const inputCls = darkMode
    ? "bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500 focus:ring-teal-500"
    : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-teal-500";

  // ── Script Font Styling ────────────────────────────────────────────────────
  const fontClass =
    scriptStyle === "indopak" ? "font-quran-indopak" : "font-quran-qpc-hafs";

  const isUthmani = scriptStyle === "uthmani";

  const scriptLineHeight =
    scriptStyle === "indopak" ? "3.0" : "2.6";


  return (
    <div className={`${bgPage} min-h-screen`}>
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Breadcrumb */}
        <nav className={`flex items-center gap-2 text-sm ${sub} mb-6`}>
          <Link href="/quran" className="hover:text-teal-500">Quran</Link>
          <span>/</span>
          <span className={text}>{surah.englishName}</span>
          <Link href="/quran/search" className="ml-auto hover:text-teal-500">🔍 Search the Quran</Link>
        </nav>

        {/* ── Surah Header ── */}
        <div className="bg-gradient-to-b from-teal-600 to-teal-700 text-white rounded-2xl p-8 text-center mb-5">
          <div className="flex justify-center items-center gap-3 mb-3">
            <span className="bg-white/20 text-white text-sm font-bold px-3 py-1 rounded-full flex-shrink-0">
              {surah.number}
            </span>
            <SurahName surah={surah.number} size={44} white />
          </div>
          <p className="text-2xl font-semibold mb-1">{surah.englishName}</p>
          <p className="text-teal-200 mb-4">{surah.englishNameTranslation}</p>
          <div className="flex justify-center gap-4 text-sm mb-0">
            <span className="bg-white/10 px-3 py-1 rounded-full">{surah.numberOfAyahs} Ayahs</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">{surah.revelationType}</span>
          </div>
          {/* Bismillah — all Surahs except At-Tawbah (9) */}
          {surah.number !== 9 && (
            <p className={`text-3xl mt-5 pt-5 border-t border-white/20 ${fontClass}`} style={{ direction: "rtl" }}>
              {isUthmani ? surah.bismillahQpc : surah.bismillahIndopak}
            </p>
          )}
        </div>

        {/* ── Controls bar ── */}
        <div className={`${cardBg} border rounded-2xl p-4 mb-5 flex flex-wrap gap-3 items-center justify-between`}>
          {/* Prev/Next */}
          <div className="flex gap-2">
            {surah.number > 1 && (
              <Link href={`/quran/${surah.number - 1}`}
                className={`px-3 py-2 rounded-xl border ${border} text-sm font-semibold ${sub} hover:border-teal-400 transition-all`}>
                ← Prev
              </Link>
            )}
            {surah.number < 114 && (
              <Link href={`/quran/${surah.number + 1}`}
                className={`px-3 py-2 rounded-xl border ${border} text-sm font-semibold ${sub} hover:border-teal-400 transition-all`}>
                Next →
              </Link>
            )}
          </div>

          {/* Script selection button */}
          <button
            onClick={() => setShowScripts(v => !v)}
            className={`flex items-center gap-1.5 px-3 py-2 border ${border} rounded-xl text-sm font-semibold transition-all ${
              showScripts ? "bg-teal-600 text-white border-teal-700" : `${sub} hover:border-teal-400`
            }`}
          >
            <span>✒️ Script:</span>
            <span className="font-bold text-teal-600 dark:text-teal-400">
              {QURAN_SCRIPTS.find(s => s.id === scriptStyle)?.name.split(" ")[0]}
            </span>
            {scriptStyle === "indopak" && hifzMode && (
              <span className="bg-emerald-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                15-Line
              </span>
            )}
          </button>

          {/* Arabic font size */}
          <div className="flex items-center gap-1.5">
            <span className={`text-xs ${sub}`}>Arabic:</span>
            <button onClick={() => setArabicSize(s => Math.max(18, s-2))}
              className={`w-7 h-7 rounded-lg border ${border} text-sm font-bold ${sub} hover:border-teal-400`}>−</button>
            <span className={`text-xs font-semibold w-6 text-center ${text}`}>{arabicSize}</span>
            <button onClick={() => setArabicSize(s => Math.min(52, s+2))}
              className={`w-7 h-7 rounded-lg border ${border} text-sm font-bold ${sub} hover:border-teal-400`}>+</button>
          </div>

          {/* Translation font size */}
          <div className="flex items-center gap-1.5">
            <span className={`text-xs ${sub}`}>Trans:</span>
            <button onClick={() => setTransSize(s => Math.max(10, s-1))}
              className={`w-7 h-7 rounded-lg border ${border} text-sm font-bold ${sub} hover:border-teal-400`}>−</button>
            <span className={`text-xs font-semibold w-6 text-center ${text}`}>{transSize}</span>
            <button onClick={() => setTransSize(s => Math.min(22, s+1))}
              className={`w-7 h-7 rounded-lg border ${border} text-sm font-bold ${sub} hover:border-teal-400`}>+</button>
          </div>

          {/* Play all */}
          <button onClick={() => { setPlayAll(true); playAudio(surah.ayahs[0].number); }}
            className="flex items-center gap-1.5 px-3 py-2 bg-teal-600 text-white rounded-xl text-sm font-semibold hover:bg-teal-700">
            🔊 Play
          </button>

          {/* Word by word */}
          <button onClick={toggleWbw} aria-pressed={showWbw}
            className={`px-3 py-2 border rounded-xl text-sm font-semibold transition-all ${
              showWbw ? "bg-teal-600 text-white border-teal-700" : `${border} ${sub} hover:border-teal-400`}`}>
            🔤 Word by Word
          </button>

          {/* Dark mode */}
          <button onClick={() => setDarkMode(v => !v)}
            className={`px-3 py-2 border ${border} rounded-xl text-sm font-semibold ${sub} hover:border-teal-400`}>
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        {/* ── Word by Word language ── */}
        {showWbw && (
          <div className={`${cardBg} border rounded-2xl px-4 py-3 mb-5`}>
            <div role="group" aria-label="Word meaning language" className="flex flex-wrap items-center gap-2">
              <span className={`text-sm font-semibold ${text}`}>Word meanings:</span>
              {(["en", "ur", "other"] as const).map(l => {
                const active = l === "other" ? wbwOther : !wbwOther && wbwLang === l;
                return (
                  <button key={l} aria-pressed={active}
                    onClick={() => l === "other" ? setWbwOther(true) : chooseWbwLang(l)}
                    className={`inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl text-sm font-bold border transition-all ${
                      active ? "bg-teal-600 text-white border-teal-700" : `${border} ${sub} hover:border-teal-400`}`}>
                    {l === "en" ? "English" : l === "other" ? "Other languages"
                      : <span lang="ur" style={{ fontFamily: URDU_FONT, fontSize: "20px", lineHeight: "1.5" }}>اردو</span>}
                  </button>
                );
              })}
              {wbwLangs.length === 0 && !meaningsFailed && <span className={`text-xs ${sub}`}>Loading...</span>}
            </div>
            {wbwOther && (
              <p role="status" className={`mt-3 text-sm rounded-xl border px-4 py-3 ${darkMode ? "bg-amber-900/20 border-amber-800 text-amber-300" : "bg-amber-50 border-amber-200 text-amber-800"}`}>
                Word by word translation is currently available only in English and Urdu. We are working on more languages.
                To request your language, please{" "}
                <Link href="/contact" className="font-bold underline">contact us</Link>.
              </p>
            )}
            {meaningsFailed && wbwLangs.length === 0 && (
              <p role="alert" className="mt-3 text-sm text-red-500">Could not load the word meanings. Please try again.</p>
            )}
          </div>
        )}

        {/* ── Script Selection Panel ── */}
        {showScripts && (
          <div className="mb-5">
            <QuranScriptSelector
              currentScript={scriptStyle}
              onSelectScript={(s) => {
                handleSelectScript(s);
                setShowScripts(false);
              }}
              hifzMode={hifzMode}
              onToggleHifzMode={handleToggleHifzMode}
              darkMode={darkMode}
            />
          </div>
        )}

        {/* ── Quick Language & Script Toolbar ── */}
        <div className={`${cardBg} border ${border} rounded-2xl p-4 mb-5 space-y-4`}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-gray-100 dark:border-gray-800">
            <QuranScriptSelector
              currentScript={scriptStyle}
              onSelectScript={handleSelectScript}
              hifzMode={hifzMode}
              onToggleHifzMode={handleToggleHifzMode}
              darkMode={darkMode}
              compact={true}
            />
          </div>

          <div>
            <p className={`text-xs font-bold ${sub} uppercase tracking-wider mb-2.5`}>🌐 Quick Translation</p>
            <div className="flex flex-wrap gap-2">
              {[
                { id:"en.sahih",      label:"🇬🇧 English",  },
                { id:"ur.jalandhry",  label:"🇵🇰 Urdu",     },
                { id:"hi.hindi",      label:"🇮🇳 Hindi",    },
                { id:"fa.ayati",      label:"🇮🇷 Farsi",    },
              ].map(l => (
                <button key={l.id} onClick={() => toggleEd(l.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all
                    ${selectedEd.includes(l.id)
                      ? "bg-teal-600 text-white border-teal-700"
                      : `${darkMode ? "bg-gray-800 border-gray-700 text-gray-300" : "bg-white border-gray-200 text-gray-600"} hover:border-teal-400`}`}>
                  {l.label}
                </button>
              ))}
              <button onClick={() => setShowEditions(v => !v)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all
                  ${showEditions
                    ? "bg-gray-800 text-white border-gray-900"
                    : `${darkMode ? "bg-gray-800 border-gray-700 text-gray-300" : "bg-white border-gray-200 text-gray-600"} hover:border-teal-400`}`}>
                🌐 More {selectedEd.filter(e => !["en.sahih","ur.jalandhry","hi.hindi","fa.ayati"].includes(e)).length > 0 &&
                  <span className="ml-1 bg-teal-600 text-white text-xs px-1.5 py-0.5 rounded-full">
                    +{selectedEd.filter(e => !["en.sahih","ur.jalandhry","hi.hindi","fa.ayati"].includes(e)).length}
                  </span>}
              </button>
              {selectedEd.length > 0 && (
                <button onClick={() => setSelectedEd([])}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all
                    ${darkMode ? "bg-red-900/30 border-red-800 text-red-400" : "bg-red-50 border-red-200 text-red-600"} hover:opacity-80`}>
                  ✕ Clear All
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Hidden Translations button placeholder - keep for reference */}
        <div className="hidden">
          {/* Translations */}
          <button onClick={() => setShowEditions(v => !v)}
            className={`flex items-center gap-1.5 px-3 py-2 border ${border} rounded-xl text-sm font-semibold ${sub} hover:border-teal-400`}>
            🌐 Translations {selectedEd.length > 0 && <span className="bg-teal-600 text-white text-xs px-1.5 py-0.5 rounded-full">{selectedEd.length}</span>}
          </button>
        </div>

        {/* ── Translations Panel ── */}
        {showEditions && (
          <div className={`${cardBg} border ${border} rounded-2xl p-5 mb-5`}>
            <div className="flex justify-between items-center mb-3">
              <h3 className={`font-bold ${text}`}>Select Translations</h3>
              <button onClick={() => setShowEditions(false)} className={`${sub} hover:${text} text-xl`}>×</button>
            </div>
            <input type="text" value={searchEd} onChange={e => setSearchEd(e.target.value)}
              placeholder="Search by language or translator..."
              className={`w-full border rounded-xl px-4 py-2 text-sm mb-4 focus:outline-none focus:ring-2 ${inputCls}`} />
            <div className="max-h-72 overflow-y-auto space-y-4">
              {Object.entries(byLang).sort(([a],[b]) => getLang(a).name.localeCompare(getLang(b).name)).map(([lang, eds]) => {
                const { name, flag } = getLang(lang);
                return (
                  <div key={lang}>
                    <p className={`text-xs font-bold ${sub} uppercase tracking-wider mb-2 flex items-center gap-1.5`}>
                      <span>{flag}</span><span>{name}</span>
                    </p>
                    <div className="space-y-1">
                      {eds.map(e => (
                        <label key={e.identifier} className={`flex items-center gap-3 cursor-pointer hover:bg-teal-50 ${darkMode?"hover:bg-teal-900/20":""} rounded-lg p-2`}>
                          <input type="checkbox" checked={selectedEd.includes(e.identifier)}
                            onChange={() => toggleEd(e.identifier)} className="w-4 h-4 text-teal-600 rounded" />
                          <div>
                            <p className={`text-sm font-semibold ${text}`}>{e.englishName}</p>
                            <p className={`text-xs ${sub}`}>{e.name}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className={`pt-3 mt-2 border-t ${border} flex justify-between items-center`}>
              <p className={`text-xs ${sub}`}>{selectedEd.length} translation(s) selected</p>
              <button onClick={() => setShowEditions(false)}
                className="px-5 py-2 bg-teal-600 text-white rounded-xl text-sm font-bold hover:bg-teal-700">
                Done ✓
              </button>
            </div>
          </div>
        )}

        {/* ── Bookmark jump ── */}
        {bookmark && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 flex justify-between items-center">
            <span className="text-amber-800 text-sm font-semibold">🔖 Bookmark at Ayah {bookmark}</span>
            <a href={`#ayah-${bookmark}`} className="text-amber-700 text-xs font-bold hover:underline">Jump →</a>
          </div>
        )}

        {/* ── 15-Line Hifz Mode Indicator Banner ── */}
        {scriptStyle === "indopak" && hifzMode && (
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-xl p-3 mb-4 text-center flex items-center justify-between px-4 text-xs sm:text-sm font-medium">
            <span>📖 <strong>15-Line Indo-Pak Hifz Mode Active</strong> (Compact memorization line spacing)</span>
            <button onClick={() => handleToggleHifzMode(false)} className="underline font-semibold hover:opacity-80">
              Switch to Normal
            </button>
          </div>
        )}

        {/* ── Ayahs ── */}
        <div className="space-y-4">
          {surah.ayahs.map(ayah => {
            // Both scripts are shown exactly as published, and both end with their own
            // ayah-end ornament and number, drawn by the font.
            // Uthmani: KFGQPC QPC Hafs text. Indo-Pak: QUL Indo-Pak Nastaleeq text.
            const displayText = isUthmani ? ayah.textQpc : ayah.textIndopak;

            return (
              <div key={ayah.numberInSurah} id={`ayah-${ayah.number}`}
                className={`${cardBg} border ${audioPlaying === ayah.number ? "border-teal-400" : border} rounded-2xl p-5 transition-all ${
                  scriptStyle === "indopak" && hifzMode ? "hifz-compact-container rounded-xl" : ""
                }`}>

                {/* Ayah controls row */}
                <div className="flex justify-between items-center mb-4">
                  {/* The ornament at the end of the ayah already shows its number. */}
                  <span className="sr-only">Ayah {ayah.numberInSurah}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => playAudio(ayah.number)}
                      className={`w-9 h-9 rounded-xl border text-sm flex items-center justify-center transition-all
                        ${audioPlaying === ayah.number ? "bg-teal-600 border-teal-700 text-white" : `border ${border} ${sub} hover:border-teal-400`}`}>
                      {audioPlaying === ayah.number ? "⏸" : "▶"}
                    </button>
                    <button onClick={() => saveBookmark(ayah.number)}
                      className={`w-9 h-9 rounded-xl border text-sm flex items-center justify-center transition-all
                        ${bookmark === ayah.number ? "bg-amber-100 border-amber-300 text-amber-700" : `border ${border} ${sub} hover:border-amber-300`}`}>
                      🔖
                    </button>
                    <span className={`text-xs ${sub}`}>Juz {ayah.juz}</span>
                  </div>
                </div>

                {/* Arabic text */}
                {wbwLangs.length > 0 ? (
                  <WordByWord surah={surahId} ayah={ayah.numberInSurah} text={displayText} counts={ayah.wordCounts}
                    isUthmani={isUthmani} langs={wbwLangs} meanings={meanings} fontClass={fontClass}
                    arabicSize={arabicSize} transSize={transSize} lineHeight={scriptLineHeight} darkMode={darkMode} />
                ) : (
                  <p className={`text-right mb-4 ${fontClass}`}
                    style={{ fontSize:`${arabicSize}px`, direction:"rtl", lineHeight: scriptLineHeight, color: darkMode?"#f0fdf4":"#111827" }}>
                    {displayText}
                  </p>
                )}

                {/* Translations */}
                {selectedEd.length > 0 && (
                  <div className={`border-t ${border} pt-4 space-y-4`}>
                    {loadingTrans ? (
                      <div className={`h-8 ${darkMode?"bg-gray-800":"bg-gray-100"} rounded animate-pulse`} />
                    ) : selectedEd.map(edId => {
                      const trans = translations[edId];
                      const t = trans?.[ayah.numberInSurah - 1];
                      const edInfo = editions.find(e => e.identifier === edId);
                      if (!t) return null;
                      const isRtl = edInfo?.direction === "rtl";
                      return (
                        <div key={edId}>
                          <p className="text-xs font-bold text-teal-600 mb-1.5">
                            {getLang(edInfo?.language || "").flag} {edInfo?.englishName}
                          </p>
                          <p className={`${sub} leading-relaxed ${isRtl ? "text-right" : ""}`}
                            style={{ fontSize:`${transSize}px`, ...(isRtl ? { direction:"rtl", fontFamily:"var(--font-arabic),'Amiri',serif", lineHeight:"2.2" } : {}) }}>
                            {t.text}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Bottom nav ── */}
        <div className="flex justify-between mt-8">
          {surah.number > 1
            ? <Link href={`/quran/${surah.number - 1}`} className={`px-5 py-3 ${bg} border ${border} rounded-xl font-semibold ${sub} hover:border-teal-400`}>← Previous</Link>
            : <div />}
          <Link href="/quran" className="px-5 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700">All Surahs</Link>
          {surah.number < 114
            ? <Link href={`/quran/${surah.number + 1}`} className={`px-5 py-3 ${bg} border ${border} rounded-xl font-semibold ${sub} hover:border-teal-400`}>Next →</Link>
            : <div />}
        </div>

        {/* ── Source credit ── */}
        <p className={`text-xs ${sub} text-center mt-8`}>
          Indo-Pak text: <a href="https://qul.tarteel.ai" target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-600">QUL</a> Indo-Pak Nastaleeq; font: AlQuran IndoPak by <a href="https://quranwbw.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-600">QuranWBW</a>.
          Uthmani text and font: <a href="https://qurancomplex.gov.sa" target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-600">King Fahd Glorious Quran Printing Complex</a> (QPC Hafs), via <a href="https://qul.tarteel.ai" target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-600">QUL</a>.
          Word by word English (Tarteel AI) and Urdu: <a href="https://qul.tarteel.ai" target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-600">QUL</a>.
          Translations and audio: <a href="https://alquran.cloud" target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-600">AlQuran Cloud</a>.
        </p>
      </div>
    </div>
  );
}