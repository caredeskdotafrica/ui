import type { CSSProperties, ReactNode } from 'react';
import { colors, fontFamily, fontSize, space } from '@caredesk/tokens';

/** A foundations page: a heading, a short intro and the sections below. */
export function Page({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <div style={{ maxWidth: 960, margin: '0 auto' }}>
      <h1 style={{ fontFamily: fontFamily.heading, fontSize: fontSize.h1, fontWeight: 600, margin: 0, wordSpacing: '0.08em' }}>{title}</h1>
      <p style={{ color: colors.inkMuted, fontSize: fontSize.body, lineHeight: 1.5, maxWidth: 680 }}>{intro}</p>
      {children}
    </div>
  );
}

/** A titled group inside a page. */
export function Section({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section style={{ marginTop: space[12] }}>
      <h2 style={{ fontFamily: fontFamily.heading, fontSize: fontSize.h3, fontWeight: 600, margin: 0, wordSpacing: '0.08em' }}>{title}</h2>
      {note ? <p style={{ color: colors.inkMuted, fontSize: fontSize.small, margin: `${space[1]}px 0 ${space[4]}px` }}>{note}</p> : <div style={{ height: space[4] }} />}
      {children}
    </section>
  );
}

/** Token names and values are shown in a monospace face. */
export function Mono({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <code style={{ fontFamily: fontFamily.mono, fontSize: fontSize.small, ...style }}>{children}</code>;
}