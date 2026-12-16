import type { Text } from "../i18n/ui";

export type Project = {
  slug: string;
  title: string;
  status: "done" | "wip";
  summary: Text;
  stack: string[];
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "inbox-triage",
    title: "Inbox Triage",
    status: "wip",
    summary: {
      en: "A personal system that summarizes and sorts messages from multiple Gmail accounts, flagging only what needs a reply.",
      ja: "複数のGmailアカウントのメッセージを要約・仕分けし、返信が必要なものだけを通知する個人用システム。",
    },
    stack: ["Python", "Gmail API", "OpenAI API"],
  },
  {
    slug: "horror-auth-game",
    title: "2D Horror Game",
    status: "wip",
    summary: {
      en: "A 2D Unity horror game set in a five-floor building, with randomized conditions and authentication-themed mini-games.",
      ja: "5階建ての建物を舞台にした2Dホラーゲーム。ランダムに発生する状態異常と、認証をテーマにしたミニゲームを実装。",
    },
    stack: ["Unity", "C#"],
  },
  {
    slug: "ctf-toolkit",
    title: "CTF Toolkit",
    status: "done",
    summary: {
      en: "Scripts I use for forensics challenges.",
      ja: "フォレンジック問題で使っている自作スクリプト集。",
    },
    stack: ["Python", "Bash"],
    repo: "https://github.com/str4yKat/ctf-toolkit",
  },
];
