import type { Text } from "../i18n/ui";

export const profile = {
  name: "Manae Kobatake",
  handle: "MANA",
  about: {
    en: "Born and raised in Maebashi, Gunma, Japan. I moved to Los Angeles to study film, and I'm now in CSUN's Film Production program with a CS minor. Behind the camera I focus on cinematography; at the keyboard I'm drawn to security — red teaming and vulnerability research.",
    ja: "群馬県前橋市出身。映像を学ぶためにロサンゼルスへ渡り、現在はCSUNで映像制作を専攻し、CSを副専攻にしています。カメラの後ろでは撮影（シネマトグラフィー）を、キーボードの前ではセキュリティ（レッドチーム・脆弱性調査）を軸にしています。",
  } satisfies Text,
};

export const timeline: { year: string; title: Text; detail: Text }[] = [
  {
    year: "—2023",
    title: { en: "Maebashi, Japan", ja: "群馬県前橋市" },
    detail: { en: "Grew up in Gunma.", ja: "18歳まで群馬で育つ。" },
  },
  {
    year: "2023—2026",
    title: { en: "El Camino College", ja: "El Camino College" },
    detail: {
      en: "Film and audio production courses.",
      ja: "映像制作・音響制作を学ぶ。",
    },
  },
  {
    year: "2026—",
    title: { en: "California State University, Northridge", ja: "カリフォルニア州立大学ノースリッジ校（CSUN）" },
    detail: {
      en: "Film Production (CTVA) major, Computer Science minor.",
      ja: "映像制作（CTVA）専攻、コンピュータサイエンス副専攻。",
    },
  },
];

export const skills: { group: Text; items: string[] }[] = [
  { group: { en: "Security", ja: "セキュリティ" }, items: ["CTF", "Forensics", "Linux"] },
  { group: { en: "Code", ja: "コード" }, items: ["Python", "C#", "Unity", "Astro"] },
  { group: { en: "Film", ja: "映像" }, items: ["Cinematography", "Premiere Pro", "CapCut"] },
];

export const links = [
  { label: "GitHub", href: "https://github.com/str4yKat" },
  { label: "Email", href: "mailto:you@example.com" },
];
