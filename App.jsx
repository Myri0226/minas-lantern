import React, { useState, useEffect, useRef } from "react";

const h = React.createElement;

const SB_REF = "cghiqvvypcvkwpihdqza";
const SUPABASE_URL = "https://" + SB_REF + ".supabase.co";

const SUPABASE_KEY = "sb_publishable_4vKhrEabQgAuINc3V5_L7w_hNtYDBj4";

const headers = {
  apikey: SUPABASE_KEY,
  Authorization: "Bearer " + SUPABASE_KEY,
  "Content-Type": "application/json",
  Prefer: "return=representation",
};

const LANGS = [
  { code: "en", label: "English", flag: "🇬🇧", speech: "en-GB" },
  { code: "ro", label: "Română", flag: "🇷🇴", speech: "ro-RO" },
  { code: "ko", label: "한국어", flag: "🇰🇷", speech: "ko-KR" },
  { code: "tr", label: "Türkçe", flag: "🇹🇷", speech: "tr-TR" },
];

const UI = {
  en: {
    subtitle: "A magical lantern world of stories, songs & wonder",
    home: "🏮 Lantern Home",
    world: "🌍 Wonder World",
    piano: "🎹 Play & Sing",
    stage: "🎭 Little Stage",
    stories: "📖 Storybooks",
    stars: "Magic Stars",
    tapSpeak: "Tap any card to hear & learn in 4 languages!",
    pianoHint: "Tap the rainbow keys to play music, or follow a song:",
    stageHint: "Pick a magical role and light up the stage!",
    storyTitle: "Story title...",
    storyBody: "Write a short bedtime story or fairy tale for the lantern...",
    saveStory: "✨ Save Story to Lantern",
    savedStories: "Stories Glowing Inside the Lantern",
    logoped: "🗣️ Sound Games",
  },
  ro: {
    subtitle: "O lume magică cu felinar, povești, cântece și minuni",
    home: "🏮 Acasă la Felinar",
    world: "🌍 Lumea Minunilor",
    piano: "🎹 Cântă la Pian",
    stage: "🎭 Mica Scenă",
    stories: "📖 Cărți de Povești",
    stars: "Stele Magice",
    tapSpeak: "Apasă pe orice cartonaș ca să îl auzi în 4 limbi!",
    pianoHint: "Apasă pe clapele curcubeu sau urmează un cântecel:",
    stageHint: "Alege un rol de poveste și aprinde scena!",
    storyTitle: "Titlul poveștii...",
    storyBody: "Scrie o mică poveste de seară pentru felinar...",
    saveStory: "✨ Salvează Povestea în Felinar",
    savedStories: "Povești care Luminează în Felinar",
    logoped: "🗣️ Jocul cu Sunete",
  },
  ko: {
    subtitle: "이야기와 노래, 마법이 빛나는 등불의 세계",
    home: "🏮 등불 홈",
    world: "🌍 신비한 세상",
    piano: "🎹 피아노 놀이",
    stage: "🎭 작은 무대",
    stories: "📖 동화책",
    stars: "마법의 별",
    tapSpeak: "카드를 눌러 4개 국어로 들어보세요!",
    pianoHint: "무지개 건반을 눌러 연주해 보세요:",
    stageHint: "마법의 역할을 골라 무대를 밝혀보세요!",
    storyTitle: "동화 제목...",
    storyBody: "등불 속에 담을 따뜻한 이야기를 적어보세요...",
    saveStory: "✨ 등불에 이야기 저장",
    savedStories: "등불 속에서 빛나는 이야기들",
    logoped: "🗣️ 소리 놀이",
  },
  tr: {
    subtitle: "Hikayeler, şarkılar ve mucizelerle dolu büyülü fener dünyası",
    home: "🏮 Fener Evi",
    world: "🌍 Harikalar Dünyası",
    piano: "🎹 Çal ve Söyle",
    stage: "🎭 Küçük Sahne",
    stories: "📖 Masal Kitapları",
    stars: "Sihirli Yıldızlar",
    tapSpeak: "4 dilde dinlemek ve öğrenmek için kartlara dokun!",
    pianoHint: "Müzik çalmak için gökkuşağı tuşlarına dokun:",
    stageHint: "Büyülü bir rol seç ve sahneyi aydınlat!",
    storyTitle: "Masal başlığı...",
    storyBody: "Fener için kısa bir uyku masalı yaz...",
    saveStory: "✨ Masalı Fenere Kaydet",
    savedStories: "Fenerin İçinde Parlayan Masallar",
     logoped: "🗣️ Ses Oyunları",

  },
};

const WONDER_CARDS = [
  { emoji: "🦊", en: "Little Fox", ro: "Vulpița", ko: "아기 여우", tr: "Küçük Tilki", color: "#ff9f43" },
  { emoji: "🦉", en: "Wise Owl", ro: "Bufnița Înțeleaptă", ko: "지혜로운 부엉이", tr: "Bilge Baykuş", color: "#a29bfe" },
  { emoji: "🦋", en: "Blue Butterfly", ro: "Fluturele Albastru", ko: "파란 나비", tr: "Mavi Kelebek", color: "#54a0ff" },
  { emoji: "🦄", en: "Star Unicorn", ro: "Unicornul Stelar", ko: "별빛 유니콘", tr: "Yıldız Tekboynuz", color: "#ff6b81" },
  { emoji: "🌙", en: "Silver Moon", ro: "Luna de Argint", ko: "은빛 달", tr: "Gümüş Ay", color: "#feca57" },
  { emoji: "🌈", en: "Magic Rainbow", ro: "Curcubeul Magic", ko: "마법의 무지개", tr: "Sihirli Gökkuşağı", color: "#1dd1a1" },
  { emoji: "🐱", en: "Sleepy Kitten", ro: "Pisicuța Somnoroasă", ko: "졸린 아기 고양이", tr: "Uykulu Kedicik", color: "#ff9ff3" },
  { emoji: "🌸", en: "Spring Blossom", ro: "Floare de Primăvară", ko: "봄꽃", tr: "Bahar Çiçeği", color: "#f368e0" },
];

const NOTES = [
  { note: "Do", freq: 261.63, color: "#ff6b6b" },
  { note: "Re", freq: 293.66, color: "#ff9f43" },
  { note: "Mi", freq: 329.63, color: "#feca57" },
  { note: "Fa", freq: 349.23, color: "#1dd1a1" },
  { note: "Sol", freq: 392.0, color: "#48dbfb" },
  { note: "La", freq: 440.0, color: "#54a0ff" },
  { note: "Si", freq: 493.88, color: "#9b59b6" },
  { note: "Do+", freq: 523.25, color: "#ff9ff3" },
];

const SONGS = [
  { title: "⭐ Twinkle Twinkle", seq: ["Do", "Do", "Sol", "Sol", "La", "La", "Sol", "Fa", "Fa", "Mi", "Mi", "Re", "Re", "Do"] },
  { title: "🎂 Happy Birthday", seq: ["Do", "Do", "Re", "Do", "Fa", "Mi", "Do", "Do", "Re", "Do", "Sol", "Fa"] },
];

const ROLES = [
  {
    icon: "❄️",
    title: { en: "Queen of Ice", ro: "Regina Gheții", ko: "얼음 여왕", tr: "Buz Kraliçesi" },
    line: {
      en: "Wave your crystal wand and turn the room into sparkling snowflakes!",
      ro: "Flutură bagheta de cristal și umple camera de fulgi strălucitori!",
      ko: "수정 지팡이를 흔들어 방 안을 반짝이는 눈송이로 채워보세요!",
      tr: "Kristal asanı salla ve odayı parıldayan kar taneleriyle doldur!",
    },
    bg: "linear-gradient(135deg, #1e3799, #4a69bd)",
  },
  {
    icon: "🧙‍♀️",
    title: { en: "Good Little Witch", ro: "Mica Vrăjitoare Bună", ko: "착한 꼬마 마녀", tr: "İyi Küçük Cadı" },
    line: {
      en: "Stir a pinch of starlight, pepper & giggles in your magic cauldron!",
      ro: "Amestecă un praf de stele, piper și chicoteli în ceaunul magic!",
      ko: "마법의 솥에 별빛 한 꼬집과 웃음소리를 넣고 저어보세요!",
      tr: "Sihirli kazanında bir tutam yıldız ışığı, karabiber ve kıkırtı karıştır!",
    },
    bg: "linear-gradient(135deg, #4b2c5e, #8e44ad)",
  },
  {
    icon: "🧚‍♀️",
    title: { en: "Lantern Fairy", ro: "Zâna Felinarului", ko: "등불 요정", tr: "Fener Perisi" },
    line: {
      en: "Light up the golden lantern so every dream finds its way home!",
      ro: "Aprinde felinarul auriu ca fiecare vis să își găsească drumul spre casă!",
      ko: "황금 등불을 밝혀 모든 꿈이 집을 찾아오게 해주세요!",
      tr: "Altın feneri yak ki her rüya evinin yolunu bulsun!",
    },
    bg: "linear-gradient(135deg, #b33939, #cd6133)",
  },
];

const DEFAULT_STORIES = [
  {
    id: "default-1",
    title: "The Golden Lantern of Dreams",
    lang: "en",
    story_text:
      "Once upon a starry evening, a little lantern woke up on a windowsill. Whenever a child whispered a kind wish in English, Romanian, Korean, or Turkish, the lantern glowed brighter and sent a friendly firefly to guard their dreams.",
  },
  {
    id: "default-2",
    title: "Felinarul Auriu al Viselor",
    lang: "ro",
    story_text:
      "A fost odată un mic felinar auriu care aduna râsete de copii și cântece de seară. De fiecare dată când cineva aprindea o stea în el, camera se umplea de lumină caldă și povești fără sfârșit.",
  },
];
const LOGOPED_GAMES = [
  {
    icon: "🚀",
    sound: "R · Brrr-rrr",
    title: { en: "Rocket Engine", ro: "Motorul Rachetei", ko: "로켓 엔진", tr: "Roket Motoru" },
    prompt: {
      en: "Start the rocket engine: Brrr-rrr-rrr! Now say: Red Rocket!",
      ro: "Pornește motorul rachetei: Brrr-rrr-rrr! Acum spune: Racheta Roșie!",
      ko: "로켓 엔진을 켜요: 부르르르! 이제 따라해 봐요: 빨간 로켓!",
      tr: "Roket motorunu çalıştır: Brrr-rrr-rrr! Şimdi söyle: Kırmızı Roket!",
    },
  },
  {
    icon: "🦁",
    sound: "R · Rrrr",
    title: { en: "Little Lion Cub", ro: "Puiul de Leu", ko: "아기 사자", tr: "Küçük Aslan" },
    prompt: {
      en: "Roar softly like a happy lion cub: Rrrr-raaa! Bear, Star, Rainbow!",
      ro: "Mârâie blând ca un pui de leu vesel: Rrrr-raaa! Urs, Soare, Curcubeu!",
      ko: "아기 사자처럼 으르렁: 어흥-르르르! 별, 무지개!",
      tr: "Mutlu bir aslan yavrusu gibi kükre: Rrrr-raaa! Yıldız, Gökkuşağı!",
    },
  },
  {
    icon: "🦀",
    sound: "R vs L",
    title: { en: "Crab & Lake", ro: "Racul și Lacul", ko: "게와 호수", tr: "Yengeç ve Göl" },
    prompt: {
      en: "Listen carefully to R and L: Red Crab by the Blue Lake! Run and Laugh!",
      ro: "Ascultă atent pe R și L: Racul Roșu stă lângă Lacul Limpede! Râde și Aleargă!",
      ko: "R과 L 소리를 들어봐요: 파란 호수 옆 빨간 게!",
      tr: "R ve L seslerini dinle: Mavi Gölün yanındaki Kırmızı Yengeç!",
    },
  },
  {
    icon: "🐍",
    sound: "S · Z · Ș · J",
    title: { en: "Forest Friends", ro: "Prietenii Pădurii", ko: "숲속 친구들", tr: "Orman Dostları" },
    prompt: {
      en: "Snake says Sss, Bee says Zzz, Wind says Shhh! Sun, Zebra, Shine!",
      ro: "Șarpele face Sss, Albina face Zzz, Vântul face Șșș! Soare, Zebră, Șoricel!",
      ko: "뱀은 스스스, 꿀벌은 즈즈즈, 바람은 쉬이이!",
      tr: "Yılan Sss der, Arı Zzz der, Rüzgar Şşş der!",
    },
  },
];

export default function App() {
  const [lang, setLang] = useState("en");
  const [room, setRoom] = useState("home");
  const [stars, setStars] = useState(5);
  const [activeCard, setActiveCard] = useState(null);
  const [activeNote, setActiveNote] = useState("");
  const [selectedSong, setSelectedSong] = useState(SONGS[0]);
  const [activeRole, setActiveRole] = useState(ROLES[0]);
  const [stories, setStories] = useState(DEFAULT_STORIES);
  const [newTitle, setNewTitle] = useState("");
  const [newText, setNewText] = useState("");
  const [saving, setSaving] = useState(false);
  const audioCtxRef = useRef(null);

  const t = UI[lang] || UI.en;

  useEffect(() => {
    loadStories();
  }, []);

  async function loadStories() {
    try {
      const res = await fetch(
        SUPABASE_URL + "/rest/v1/lantern_stories?select=*&order=created_at.desc&limit=30",
        { headers }
      );
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        setStories([...data, ...DEFAULT_STORIES]);
      }
    } catch {}
  }

  async function handleSaveStory(e) {
    e.preventDefault();
    if (!newTitle.trim() || !newText.trim()) return;
    setSaving(true);
    try {
      const res = await fetch(SUPABASE_URL + "/rest/v1/lantern_stories", {
        method: "POST",
        headers,
        body: JSON.stringify({
          title: newTitle.trim(),
          lang,
          story_text: newText.trim(),
        }),
      });
      const saved = await res.json();
      if (Array.isArray(saved) && saved[0]) {
        setStories((prev) => [saved[0], ...prev]);
      } else {
        setStories((prev) => [
          { id: Date.now(), title: newTitle.trim(), lang, story_text: newText.trim() },
          ...prev,
        ]);
      }
      setNewTitle("");
      setNewText("");
      setStars((s) => s + 3);
    } catch {}
    setSaving(false);
  }

   const voiceAudioRef = useRef(null);
  async function speakText(text, speechCode) {
    if (!text) return;
    try {
           const res = await fetch(SUPABASE_URL + "/functions/v1/lantern-voice", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Authorization: "Bearer " + SUPABASE_KEY,
        },
        body: JSON.stringify({ text: text.slice(0, 700) }),
      });

      if (!res.ok) {
        const err = await res.text();
        alert("Supabase error (" + res.status + "): " + err);
        return;
      }
      const buf = await res.arrayBuffer();
      const blob = new Blob([buf], { type: "audio/mpeg" });
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      await audio.play();
    } catch (e) {
      alert("Audio error: " + e.message);
    }
  }

  function playNote(n) {
    setActiveNote(n.note);
    setStars((s) => s + 1);
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(n.freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.65);
    } catch {}
  }

  const navItems = [
    { id: "home", label: t.home },
    { id: "world", label: t.world },
    { id: "piano", label: t.piano },
    { id: "stage", label: t.stage },
    { id: "stories", label: t.stories },
    { id: "logoped", label: t.logoped },

  ];

const homeCards = [
{ id: "world", icon: "🌍", title: t.world, desc: "EN · RO · KO · TR words & animals with voice", accent: "#48dbfb" },
{ id: "piano", icon: "🎹", title: t.piano, desc: "Rainbow 8-note musical piano & guided songs", accent: "#ff9ff3" },
{ id: "stage", icon: "🎭", title: t.stage, desc: "Ice Queen, Little Witch & Lantern Fairy play", accent: "#feca57" },
{ id: "stories", icon: "📖", title: t.stories, desc: "Bedtime stories & fairy tales in the lantern", accent: "#1dd1a1" },
{ id: "logoped", icon: "🗣️", title: t.logoped, desc: "Playful R vs L & sound games with voice", accent: "#ff6b81" },

];
return h(
"div",
{
style: {
minHeight: "100vh",
background: "radial-gradient(circle at top, #241942 0%, #120c24 55%, #090614 100%)",
color: "#fff7e6",
fontFamily: "system-ui, -apple-system, sans-serif",
padding: "18px 14px 48px",
},
},
h(
"div",
{ style: { maxWidth: 880, margin: "0 auto" } },
h(
"div",
{
style: {
display: "flex",
justifyContent: "space-between",
alignItems: "center",
flexWrap: "wrap",
gap: 12,
marginBottom: 16,
},
},
h(
"div",
null,
h("h1", { style: { margin: 0, fontSize: 26, color: "#ffd875" } }, "🏮 Mina’s Lantern"),
h("p", { style: { margin: "4px 0 0", fontSize: 13, color: "#d8c8f0" } }, t.subtitle)
),
h(
"div",
{ style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } },
h(
"span",
{
style: {
background: "rgba(255,216,117,0.18)",
border: "1px solid #ffd875",
borderRadius: 999,
padding: "5px 12px",
fontSize: 13,
fontWeight: "bold",
color: "#ffd875",
},
},
"⭐ " + stars + " " + t.stars
),
...LANGS.map((l) =>
h(
"button",
{
key: l.code,
onClick: () => setLang(l.code),
style: {
background: lang === l.code ? "#ffd875" : "rgba(255,255,255,0.08)",
color: lang === l.code ? "#1b1233" : "#fff7e6",
border: "none",
borderRadius: 999,
padding: "6px 11px",
fontSize: 12,
fontWeight: "bold",
cursor: "pointer",
},
},
l.flag + " " + l.label
)
)
)
),
h(
"div",
{ style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 } },
...navItems.map((item) =>
h(
"button",
{
key: item.id,
onClick: () => setRoom(item.id),
style: {
background:
room === item.id
? "linear-gradient(135deg, #ffd875, #ff9f43)"
: "rgba(255,255,255,0.08)",
color: room === item.id ? "#1b1233" : "#fff7e6",
border: "1px solid rgba(255,216,117,0.25)",
borderRadius: 16,
padding: "10px 16px",
fontSize: 14,
fontWeight: "bold",
cursor: "pointer",
},
},
item.label
)
)
),
room === "home" &&
h(
"div",
null,
h(
"div",
{ style: { textAlign: "center", marginBottom: 18 } },
h("img", {
src: "/mina.png",
alt: "Mina's Lantern",
onError: (e) => {
e.currentTarget.style.display = "none";
},
style: {
maxWidth: 260,
width: "100%",
borderRadius: 24,
border: "2px solid rgba(255,216,117,0.4)",
},
})
),
h(
"div",
{
style: {
display: "grid",
gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
gap: 16,
},
},
...homeCards.map((card) =>
h(
"div",
{
key: card.id,
onClick: () => setRoom(card.id),
style: {
background: "rgba(255,255,255,0.07)",
border: "1px solid " + card.accent + "55",
borderRadius: 22,
padding: 20,
cursor: "pointer",
},
},
h("div", { style: { fontSize: 40, marginBottom: 8 } }, card.icon),
h("h3", { style: { margin: "0 0 6px", color: card.accent, fontSize: 18 } }, card.title),
h("p", { style: { margin: 0, fontSize: 13, color: "#e6dcfa" } }, card.desc)
)
)
)
),
room === "world" &&
h(
"div",
null,
h("p", { style: { color: "#ffd875", fontWeight: "bold", marginBottom: 14 } }, t.tapSpeak),
h(
"div",
{
style: {
display: "grid",
gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
gap: 14,
},
},
...WONDER_CARDS.map((c, idx) =>
h(
"div",
{
key: idx,
onClick: () => {
setActiveCard(idx);
setStars((s) => s + 1);
const speechCode = LANGS.find((l) => l.code === lang)?.speech || "en-GB";
speakText(c[lang], speechCode);
},
style: {
background: activeCard === idx ? "rgba(255,216,117,0.2)" : "rgba(255,255,255,0.07)",
border: "2px solid " + c.color,
borderRadius: 20,
padding: 16,
cursor: "pointer",
textAlign: "center",
},
},
h("div", { style: { fontSize: 44 } }, c.emoji),
h("div", { style: { fontSize: 17, fontWeight: "bold", color: c.color, margin: "8px 0" } }, c[lang]),
h(
"div",
{ style: { fontSize: 12, color: "#d8c8f0", display: "grid", gap: 3 } },
h("span", null, "🇬🇧 " + c.en),
h("span", null, "🇷🇴 " + c.ro),
h("span", null, "🇰🇷 " + c.ko),
h("span", null, "🇹🇷 " + c.tr)
)
)
)
)
),
room === "piano" &&
h(
"div",
null,
h("p", { style: { color: "#ffd875", fontWeight: "bold", marginBottom: 10 } }, t.pianoHint),
h(
"div",
{ style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 } },
...SONGS.map((s, idx) =>
h(
"button",
{
key: idx,
onClick: () => setSelectedSong(s),
style: {
background: selectedSong.title === s.title ? "#ffd875" : "rgba(255,255,255,0.1)",
color: selectedSong.title === s.title ? "#1b1233" : "#fff",
border: "none",
borderRadius: 12,
padding: "6px 12px",
fontWeight: "bold",
cursor: "pointer",
},
},
s.title
)
)
),
h(
"div",
{
style: {
background: "rgba(0,0,0,0.28)",
borderRadius: 14,
padding: "10px 14px",
marginBottom: 18,
fontSize: 14,
color: "#ffeaa7",
},
},
selectedSong.title + ": " + selectedSong.seq.join(" · ")
),
h(
"div",
{ style: { display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 8 } },
...NOTES.map((n) =>
h(
"button",
{
key: n.note,
onClick: () => playNote(n),
style: {
height: 150,
background: n.color,
border: activeNote === n.note ? "4px solid #fff" : "none",
borderRadius: "12px 12px 20px 20px",
color: "#1b1233",
fontWeight: "bold",
fontSize: 15,
cursor: "pointer",
display: "flex",
flexDirection: "column",
justifyContent: "flex-end",
alignItems: "center",
paddingBottom: 14,
},
},
n.note
)
)
)
),
room === "stage" &&
h(
"div",
null,
h("p", { style: { color: "#ffd875", fontWeight: "bold", marginBottom: 12 } }, t.stageHint),
h(
"div",
{ style: { display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 } },
...ROLES.map((r, idx) =>
h(
"button",
{
key: idx,
onClick: () => {
setActiveRole(r);
setStars((s) => s + 2);
const speechCode = LANGS.find((l) => l.code === lang)?.speech || "en-GB";
speakText(r.line[lang], speechCode);
},
style: {
background: "rgba(255,255,255,0.1)",
color: "#fff",
border: "1px solid #ffd875",
borderRadius: 16,
padding: "10px 16px",
fontSize: 15,
fontWeight: "bold",
cursor: "pointer",
},
},
r.icon + " " + r.title[lang]
)
)
),
h(
"div",
{
style: {
background: activeRole.bg,
borderRadius: 24,
padding: 28,
textAlign: "center",
border: "2px solid rgba(255,255,255,0.35)",
},
},
h("div", { style: { fontSize: 64, marginBottom: 10 } }, activeRole.icon),
h("h2", { style: { margin: "0 0 10px", fontSize: 24 } }, activeRole.title[lang]),
h("p", { style: { margin: 0, fontSize: 17, maxWidth: 520, display: "inline-block" } }, activeRole.line[lang])
)
),
room === "stories" &&
h(
"div",
null,
h(
"form",
{
onSubmit: handleSaveStory,
style: {
background: "rgba(255,255,255,0.07)",
borderRadius: 20,
padding: 18,
border: "1px solid rgba(255,216,117,0.3)",
display: "grid",
gap: 10,
marginBottom: 20,
},
},
h("input", {
value: newTitle,
onChange: (e) => setNewTitle(e.target.value),
placeholder: t.storyTitle,
style: {
padding: "10px 14px",
borderRadius: 12,
border: "1px solid rgba(255,255,255,0.2)",
background: "rgba(0,0,0,0.3)",
color: "#fff",
fontSize: 14,
},
}),
h("textarea", {
rows: 3,
value: newText,
onChange: (e) => setNewText(e.target.value),
placeholder: t.storyBody,
style: {
padding: "10px 14px",
borderRadius: 12,
border: "1px solid rgba(255,255,255,0.2)",
background: "rgba(0,0,0,0.3)",
color: "#fff",
fontSize: 14,
},
}),
h(
"button",
{
type: "submit",
disabled: saving,
style: {
background: "linear-gradient(135deg, #ffd875, #ff9f43)",
color: "#1b1233",
border: "none",
borderRadius: 14,
padding: "10px 18px",
fontWeight: "bold",
fontSize: 14,
cursor: "pointer",
justifySelf: "start",
},
},
saving ? "..." : t.saveStory
)
),
h("h3", { style: { color: "#ffd875", marginBottom: 12 } }, t.savedStories),
h(
"div",
{ style: { display: "grid", gap: 12 } },
...stories.map((st, idx) =>
h(
"div",
{
key: st.id || idx,
style: {
background: "rgba(255,255,255,0.06)",
border: "1px solid rgba(255,216,117,0.2)",
borderRadius: 18,
padding: 16,
},
},
h(
"div",
{
style: {
display: "flex",
justifyContent: "space-between",
alignItems: "center",
gap: 8,
marginBottom: 8,
},
},
h("strong", { style: { color: "#ffd875", fontSize: 16 } }, "📖 " + st.title),
h(
"button",
{
onClick: () => {
const speechCode = LANGS.find((l) => l.code === (st.lang || lang))?.speech || "en-GB";
speakText(st.story_text, speechCode);
},
style: {
background: "rgba(255,255,255,0.12)",
color: "#fff",
border: "none",
borderRadius: 10,
padding: "4px 10px",
fontSize: 12,
cursor: "pointer",
},
},
"🔊 Listen"
)
),
h("p", { style: { margin: 0, fontSize: 14, lineHeight: 1.5, color: "#efe6ff" } }, st.story_text)

)
)
),
        room === "logoped" &&
        h(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 14,
            },
          },
          ...LOGOPED_GAMES.map((g, idx) =>
            h(
              "div",
              {
                key: idx,
                onClick: () => {
                  setStars((s) => s + 2);
                  const speechCode = LANGS.find((l) => l.code === lang)?.speech || "en-GB";
                  speakText(g.prompt[lang], speechCode);
                },
                style: {
                  background: "rgba(255,255,255,0.08)",
                  border: "2px solid #ff6b81",
                  borderRadius: 20,
                  padding: 18,
                  cursor: "pointer",
                  textAlign: "center",
                },
              },
              h("div", { style: { fontSize: 44 } }, g.icon),
              h(
                "div",
                {
                  style: {
                    display: "inline-block",
                    background: "rgba(255,107,129,0.2)",
                    color: "#ff9ff3",
                    borderRadius: 999,
                    padding: "3px 10px",
                    fontSize: 12,
                    fontWeight: "bold",
                    margin: "6px 0",
                  },
                },
                g.sound
              ),
              h("h3", { style: { margin: "6px 0", color: "#ffd875", fontSize: 18 } }, g.title[lang]),
              h("p", { style: { margin: 0, fontSize: 13, color: "#efe6ff", lineHeight: 1.5 } }, g.prompt[lang])
                        )
          )
        )
    )
    ));
}


