import type { Text } from "../i18n/ui";

export type Film = {
  title: string;
  year: string;
  role: Text;
  url: string;
  description: Text;
};

export const films: Film[] = [
  {
    title: "Two Cups",
    year: "2026",
    role: { en: "Writer / Director / DP / Editor", ja: "企画・監督・撮影・編集" },
    url: "https://example.com",
    description: { en: "Short drama, under 2 minutes.", ja: "2分以内の短編ドラマ。" },
  },
  {
    title: "Best Choice",
    year: "2026",
    role: { en: "Writer / Director / DP / Editor", ja: "企画・監督・撮影・編集" },
    url: "https://example.com",
    description: { en: "Short drama, under 2 minutes.", ja: "2分以内の短編ドラマ。" },
  },
  {
    title: "As I Am",
    year: "2026",
    role: { en: "Writer / Director / DP / Editor", ja: "企画・監督・撮影・編集" },
    url: "https://example.com",
    description: { en: "Short drama, under 2 minutes.", ja: "2分以内の短編ドラマ。" },
  },
];
