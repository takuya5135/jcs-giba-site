// slug → 言語 → 本文。新しい号を作ったらここに足す。訳がない言語は省く。
import type { Lang } from './i18n';
import Extra202611, { sources as sourcesExtra202611 } from './issues/2026-11-extra/content';
import Issue202611, { sources as sources202611 } from './issues/2026-11/content';
import Issue202611Zh, { sources as sources202611Zh } from './issues/2026-11/content.zh';
import Issue202611En, { sources as sources202611En } from './issues/2026-11/content.en';
import Issue202612, { sources as sources202612 } from './issues/2026-12/content';
import Issue202612Zh, { sources as sources202612Zh } from './issues/2026-12/content.zh';
import Issue202612En, { sources as sources202612En } from './issues/2026-12/content.en';
import Mini202701, { sources as sourcesMini202701 } from './issues/2027-01-mini/content';
import Mini202701Zh, { sources as sourcesMini202701Zh } from './issues/2027-01-mini/content.zh';
import Mini202701En, { sources as sourcesMini202701En } from './issues/2027-01-mini/content.en';
import Mini202612, { sources as sourcesMini202612 } from './issues/2026-12-mini/content';
import Mini202612Zh, { sources as sourcesMini202612Zh } from './issues/2026-12-mini/content.zh';
import Mini202612En, { sources as sourcesMini202612En } from './issues/2026-12-mini/content.en';

type Body = { Body: () => JSX.Element; sources: string[] };

export const CONTENTS: Record<string, Partial<Record<Lang, Body>>> = {
  '2026-12': {
    ja: { Body: Issue202612, sources: sources202612 },
    zh: { Body: Issue202612Zh, sources: sources202612Zh },
    en: { Body: Issue202612En, sources: sources202612En },
  },
  '2027-01-mini': {
    ja: { Body: Mini202701, sources: sourcesMini202701 },
    zh: { Body: Mini202701Zh, sources: sourcesMini202701Zh },
    en: { Body: Mini202701En, sources: sourcesMini202701En },
  },
  '2026-12-mini': {
    ja: { Body: Mini202612, sources: sourcesMini202612 },
    zh: { Body: Mini202612Zh, sources: sourcesMini202612Zh },
    en: { Body: Mini202612En, sources: sourcesMini202612En },
  },
  '2026-11-extra': { ja: { Body: Extra202611, sources: sourcesExtra202611 } },
  '2026-11': {
    ja: { Body: Issue202611, sources: sources202611 },
    zh: { Body: Issue202611Zh, sources: sources202611Zh },
    en: { Body: Issue202611En, sources: sources202611En },
  },
};
