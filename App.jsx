import { useState } from "react";

const CONTENT = {
  en: {
    badge: "✨ Follow the Light to Learn, Sing, Dance & Play",
    title: "Mina's Lantern",
    subtitle: "Hold up the golden lantern and step into four bright rooms made for curious kids and their friends to explore, sing, dance, draw, and share stories.",
    enterBtn: "🏮 Open Mina's Lantern",
    backBtn: "← Back to Lantern Cover",
    footer: "© 2026 Edelweiss · Myri — Mina's Lantern™. Made with warmth, light & imagination.",
    rooms: [
      { id: "wonder", icon: "🌍", title: "Mina's Wonder World", desc: "Learn new words, colors, animals, and playful facts through discovery and games.", color: "#fff3cd", border: "#f4a261" },
      { id: "playsing", icon: "🎵", title: "Mina's Play & Sing", desc: "Happy songs, sing-along rhymes, and musical rhythms to learn and communicate together.", color: "#e0fbfc", border: "#457b9d" },
      { id: "stage", icon: "💃", title: "Mina's Little Stage", desc: "A joyful stage for dancing, acting out stories, and putting on shows with best friends.", color: "#fde2e4", border: "#e76f51" },
      { id: "corner", icon: "🪄", title: "Mina's Magic Corner", desc: "A cozy secret corner for bedtime stories, drawing, and gentle riddles.", color: "#e2ece9", border: "#2a9d8f" },
    ],
  },
  ro: {
    badge: "✨ Urmează lumina ca să înveți, să cânți, să dansezi și să te joci",
    title: "Felinarul Minei · Mina's Lantern",
    subtitle: "Ridică felinarul auriu și pășește în patru camere luminoase create pentru copii curioși și prietenii lor — unde descoperim, cântăm, dansăm și spunem povești.",
    enterBtn: "🏮 Deschide Felinarul Minei",
    backBtn: "← Înapoi la Copertă",
    footer: "© 2026 Edelweiss · Myri — Mina's Lantern™. Creat cu drag, lumină și imaginație.",
    rooms: [
      { id: "wonder", icon: "🌍", title: "Lumea Minunilor Minei", desc: "Învață cuvinte noi, culori, animale și curiozități jucăușe prin descoperire.", color: "#fff3cd", border: "#f4a261" },
      { id: "playsing", icon: "🎵", title: "Joacă și Cântec cu Mina", desc: "Cântecele vesele, rime și ritmuri muzicale de cântat și comunicat împreună.", color: "#e0fbfc", border: "#457b9d" },
      { id: "stage", icon: "💃", title: "Mica Scenă a Minei", desc: "O scenă plină de bucurie pentru dansat, jucat roluri și spectacole cu prietenii.", color: "#fde2e4", border: "#e76f51" },
      { id: "corner", icon: "🪄", title: "Colțul Magic al Minei", desc: "Un colț cald și secret pentru povești de seară, desen și ghicitori blânde.", color: "#e2ece9", border: "#2a9d8f" },
    ],
  },
  ko: {
    badge: "✨ 빛을 따라 배우고, 노래하고, 춤추고, 놀아요",
    title: "미나의 등불 · Mina's Lantern",
    subtitle: "황금빛 등불을 들고 호기심 많은 아이들과 친구들을 위한 네 개의 반짝이는 방으로 들어가 보세요.",
    enterBtn: "🏮 미나의 등불 열기",
    backBtn: "← 표지로 돌아가기",
    footer: "© 2026 Edelweiss · Myri — Mina's Lantern™.",
    rooms: [
      { id: "wonder", icon: "🌍", title: "미나의 원더 월드", desc: "놀이와 탐험을 통해 새로운 단어, 색깔, 동물을 배워요.", color: "#fff3cd", border: "#f4a261" },
      { id: "playsing", icon: "🎵", title: "미나의 놀이와 노래", desc: "즐거운 동요와 리듬을 따라 부르며 함께 이야기해요.", color: "#e0fbfc", border: "#457b9d" },
      { id: "stage", icon: "💃", title: "미나의 작은 무대", desc: "신나게 춤추고 동화 속 주인공이 되어 친구들과 공연해요.", color: "#fde2e4", border: "#e76f51" },
      { id: "corner", icon: "🪄", title: "미나의 마법 코너", desc: "포근한 잠자리 동화와 그림 그리기, 재미있는 수수께끼 공간.", color: "#e2ece9", border: "#2a9d8f" },
    ],
  },
  tr: {
    badge: "✨ Öğrenmek, Şarkı Söylemek, Dans Etmek ve Oynamak İçin Işığı Takip Et",
    title: "Mina'nın Feneri · Mina's Lantern",
    subtitle: "Altın feneri kaldır ve meraklı çocuklar ile en iyi arkadaşları için hazırlanan dört ışıl ışıl odaya adım at.",
    enterBtn: "🏮 Mina'nın Fenerini Aç",
    backBtn: "← Kapağa Dön",
    footer: "© 2026 Edelweiss · Myri — Mina's Lantern™. Sevgi, ışık ve hayal gücüyle hazırlandı.",
    rooms: [
      { id: "wonder", icon: "🌍", title: "Mina'nın Harikalar Dünyası", desc: "Oyunlar ve keşiflerle yeni kelimeler, renkler, hayvanlar ve eğlenceli bilgiler öğren.", color: "#fff3cd", border: "#f4a261" },
      { id: "playsing", icon: "🎵", title: "Mina ile Oyna ve Söyle", desc: "Birlikte şarkı söylemek, ritim tutmak ve iletişim kurmak için neşeli melodiler.", color: "#e0fbfc", border: "#457b9d" },
      { id: "stage", icon: "💃", title: "Mina'nın Küçük Sahnesi", desc: "Dans etmek, masalları canlandırmak ve arkadaşlarla gösteri yapmak için neşeli bir sahne.", color: "#fde2e4", border: "#e76f51" },
      { id: "corner", icon: "🪄", title: "Mina'nın Sihirli Köşesi", desc: "Uyku masalları, çizim ve tatlı bilmeceler için sıcacık gizli bir köşe.", color: "#e2ece9", border: "#2a9d8f" },
    ],
  },
};

export default function App() {
  const [lang, setLang] = useState("en");
  const [activeRoom, setActiveRoom] = useState(null);
  const t = CONTENT[lang] || CONTENT.en;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top, #fff9ec 0%, #f7ebd9 55%, #edd9be 100%)",
        color: "#2b2118",
        fontFamily: "'Georgia', 'Trebuchet MS', serif",
        padding: "24px 18px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 28 }}>🏮</span>
            <strong style={{ fontSize: 20, letterSpacing: 0.4, color: "#9e2a2b" }}>{t.title}</strong>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[["en", "EN"], ["ro", "RO"], ["ko", "KO"], ["tr", "TR"]].map(([code, label]) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                style={{
                  background: lang === code ? "#d62828" : "#fff8ee",
                  color: lang === code ? "#fff" : "#5c4033",
                  border: "1px solid #d4a373",
                  borderRadius: 999,
                  padding: "6px 14px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </header>

        {!activeRoom ? (
          <main>
            <section
              style={{
                background: "#fffdf9",
                border: "2px solid #e6ccb2",
                borderRadius: 28,
                padding: "28px 24px",
                boxShadow: "0 14px 36px rgba(92, 64, 51, 0.10)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 28,
                alignItems: "center",
                marginBottom: 28,
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    display: "inline-block",
                    padding: 10,
                    background: "linear-gradient(145deg, #ffd166, #f4a261)",
                    borderRadius: 24,
                    boxShadow: "0 10px 25px rgba(244, 162, 97, 0.35)",
                  }}
                >
                  <img
                    src="/cover-mina.png"
                    alt="Mina's Lantern Cover"
                    style={{
                      width: "100%",
                      maxWidth: 320,
                      borderRadius: 18,
                      display: "block",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </div>

              <div>
                <span
                  style={{
                    display: "inline-block",
                    background: "#fff3cd",
                    color: "#9e2a2b",
                    border: "1px solid #f4a261",
                    borderRadius: 999,
                    padding: "6px 14px",
                    fontSize: 13,
                    fontWeight: "bold",
                    marginBottom: 14,
                  }}
                >
                  {t.badge}
                </span>
                <h1 style={{ fontSize: 38, margin: "0 0 12px", color: "#7f1d1d", lineHeight: 1.15 }}>
                  {t.title}
                </h1>
                <p style={{ fontSize: 17, lineHeight: 1.65, color: "#4a3728", margin: "0 0 22px" }}>
                  {t.subtitle}
                </p>
                <button
                  onClick={() => setActiveRoom(t.rooms[0])}
                  style={{
                    background: "linear-gradient(135deg, #d62828, #f77f00)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 999,
                    padding: "14px 28px",
                    fontSize: 16,
                    fontWeight: "bold",
                    cursor: "pointer",
                    boxShadow: "0 8px 20px rgba(214, 40, 40, 0.28)",
                  }}
                >
                  {t.enterBtn}
                </button>
              </div>
            </section>

            <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(215px, 1fr))", gap: 16 }}>
              {t.rooms.map((room) => (
                <div
                  key={room.id}
                  onClick={() => setActiveRoom(room)}
                  style={{
                    background: room.color,
                    border: `2px solid ${room.border}`,
                    borderRadius: 22,
                    padding: 20,
                    cursor: "pointer",
                    boxShadow: "0 6px 16px rgba(0,0,0,0.05)",
                  }}
                >
                  <div style={{ fontSize: 34, marginBottom: 8 }}>{room.icon}</div>
Use code with caution.
<h3 style={{ margin: "0 0 6px", color: "#2b2118", fontSize: 19 }}>{room.title}
{room.desc}
))}

) : (
<button
onClick={() => setActiveRoom(null)}
style={{
background: "#f7ebd9",
color: "#5c4033",
border: "1px solid #d4a373",
borderRadius: 999,
padding: "8px 16px",
fontWeight: "bold",
cursor: "pointer",
marginBottom: 18,
}}
>
{t.backBtn}

<div style={{ fontSize: 44, marginBottom: 10 }}>{activeRoom.icon}
<h2 style={{ margin: "0 0 10px", color: "#7f1d1d", fontSize: 28 }}>{activeRoom.title}
{activeRoom.desc}
<div style={{ background: activeRoom.color, borderRadius: 18, padding: 20, border: 1px dashed ${activeRoom.border} }}>
🏮 Room ready — next session we fill {activeRoom.title} with interactive games, songs, dance prompts, and stories!

)}
<footer style={{ textAlign: "center", marginTop: 32, fontSize: 13, color: "#7f634d" }}>
{t.footer}



);
}
