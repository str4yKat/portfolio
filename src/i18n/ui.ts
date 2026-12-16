export const languages = { en: "EN", ja: "JA" } as const;
export type Lang = keyof typeof languages;
export type Route = "" | "cyber" | "film";

export const ui = {
  en: {
    "nav.home": "About",
    "nav.cyber": "Cyber",
    "nav.film": "Film",
    "home.role": "Film Production × Computer Science",
    "home.tagline": "I tell stories with a camera and take systems apart with code.",
    "home.toCyber": "Cyber / CS projects",
    "home.toFilm": "Film work",
    "home.about": "About",
    "home.timeline": "Timeline",
    "home.skills": "Skills",
    "home.contact": "Contact",
    "cyber.title": "Cyber / CS Projects",
    "cyber.lead": "Security, tooling and game development.",
    "cyber.projects": "projects",
    "cyber.writeups": "writeups",
    "cyber.writeupsEmpty": "Coming soon.",
    "film.title": "Film Work",
    "film.lead": "Short films I wrote, shot and edited.",
    "film.watch": "Watch",
    "footer.built": "Built with Astro",
  },
  ja: {
    "nav.home": "About",
    "nav.cyber": "Cyber",
    "nav.film": "Film",
    "home.role": "映像制作 × コンピュータサイエンス",
    "home.tagline": "カメラで物語を撮り、コードでシステムを分解する。",
    "home.toCyber": "サイバー / CS プロジェクト",
    "home.toFilm": "映像作品",
    "home.about": "自己紹介",
    "home.timeline": "経歴",
    "home.skills": "スキル",
    "home.contact": "連絡先",
    "cyber.title": "サイバー / CS プロジェクト",
    "cyber.lead": "セキュリティ、ツール開発、ゲーム開発。",
    "cyber.projects": "projects",
    "cyber.writeups": "writeups",
    "cyber.writeupsEmpty": "準備中です。",
    "film.title": "映像作品",
    "film.lead": "企画・撮影・編集まで自分で手がけた短編作品。",
    "film.watch": "観る",
    "footer.built": "Built with Astro",
  },
} as const;

export function t(lang: Lang) {
  return (key: keyof (typeof ui)["en"]) => ui[lang][key];
}

/** Route + language → URL ("/cyber", "/ja/cyber", "/", "/ja/") */
export function path(route: Route, lang: Lang) {
  const base = lang === "en" ? "" : `/${lang}`;
  return `${base}/${route}` || "/";
}

/** Pick the right language from a { en, ja } object */
export type Text = { en: string; ja: string };
export const pick = (text: Text, lang: Lang) => text[lang];
