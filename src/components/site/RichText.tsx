import { Fragment, type ReactNode } from "react";

import { typo } from "@/components/da-2026/Briques";

const EMOJIS = /(?:[\u{1F000}-\u{1FAFF}\u2600-\u27BF][\uFE0F\u200D]*)+ ?/gu;

/** Gras / italique / sauts de ligne dans un fragment SANS lien. */
function renderInline(text: string, kp: string): ReactNode[] {
  const out: ReactNode[] = [];
  let idx = 0;

  const pushText = (s: string) => {
    const lines = s.split("\n");
    lines.forEach((line, j) => {
      out.push(
        <Fragment key={`${kp}-t${idx++}`}>
          {typo(line)}
          {j < lines.length - 1 && <br />}
        </Fragment>,
      );
    });
  };

  const pushItalic = (s: string) => {
    const italicRe = /\*(.+?)\*/g;
    let l = 0;
    let im: RegExpExecArray | null;
    while ((im = italicRe.exec(s))) {
      if (im.index > l) pushText(s.slice(l, im.index));
      out.push(<em key={`${kp}-i${idx++}`}>{typo(im[1])}</em>);
      l = im.index + im[0].length;
    }
    if (l < s.length) pushText(s.slice(l));
  };

  const boldRe = /\*\*(.+?)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = boldRe.exec(text))) {
    if (m.index > last) pushItalic(text.slice(last, m.index));
    out.push(<strong key={`${kp}-b${idx++}`}>{typo(m[1])}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) pushItalic(text.slice(last));
  return out;
}

/**
 * Rend du texte d'article : liens markdown [texte](url) et URLs brutes en
 * `<a>` cliquables, plus **gras**, *italique* et sauts de ligne.
 */
export function RichText({ text }: { text: string }) {
  // Le scraper a parfois double-encode le gras (****mot****) → on normalise
  // toute suite de 3+ asterisques en un gras propre (**).
  text = text.replace(/\*{3,}/g, "**");
  // Gras ou italique posé AUTOUR d'un lien : on le rentre dans le libellé.
  text = text.replace(/(\*{1,2})\[\**([^\]]+?)\**\](\([^)\s]+\))\1/g, "[$1$2$1]$3");
  // Pas d'emoji sur le site : le texte reste tel quel en base, on ne les affiche pas.
  text = text.replace(EMOJIS, "");
  const out: ReactNode[] = [];
  // Lien markdown [txt](url) OU URL brute http(s)://…
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s)]+)/g;
  let last = 0;
  let idx = 0;
  let m: RegExpExecArray | null;

  while ((m = re.exec(text))) {
    if (m.index > last) {
      out.push(
        <Fragment key={`p${idx++}`}>{renderInline(text.slice(last, m.index), `p${idx}`)}</Fragment>,
      );
    }
    if (m[1] !== undefined) {
      // Lien markdown : le texte peut contenir gras/italique.
      // Un lien INTERNE (/blog/…, /contact…) reste dans le même onglet : ouvrir
      // une page du site dans un nouvel onglet fait perdre le fil au lecteur, et
      // Google ne suit pas le maillage interne de la même façon.
      const isExternal = !m[2].startsWith("/");
      out.push(
        <a
          key={`l${idx++}`}
          href={m[2]}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {renderInline(m[1], `l${idx}`)}
        </a>,
      );
    } else {
      // URL brute : on retire la ponctuation finale (., ) etc.) du lien.
      let url = m[3];
      let trailing = "";
      const tm = url.match(/[.,;:!?)]+$/);
      if (tm) {
        trailing = tm[0];
        url = url.slice(0, -trailing.length);
      }
      // Libellé lisible = le nom de domaine (sans www), pas l'URL complète.
      let label = url;
      try {
        label = new URL(url).hostname.replace(/^www\./, "");
      } catch {
        label = url;
      }
      out.push(
        <a key={`u${idx++}`} href={url} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      );
      if (trailing) out.push(<Fragment key={`ut${idx++}`}>{trailing}</Fragment>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) {
    out.push(<Fragment key={`p${idx++}`}>{renderInline(text.slice(last), `p${idx}`)}</Fragment>);
  }

  return <>{out}</>;
}
