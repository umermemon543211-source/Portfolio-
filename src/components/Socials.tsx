import type { ReactNode } from "react";
import { socials } from "@/data/content";

const ICONS: Record<string, ReactNode> = {
  GitHub: (
    <path d="M12 .3a12 12 0 00-3.8 23.38c.6.12.82-.26.82-.57v-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 011.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .31.21.69.82.57A12 12 0 0012 .3" />
  ),
  LinkedIn: (
    <path d="M2 8.5h4.6V23H2zM4.3 1a2.7 2.7 0 110 5.4 2.7 2.7 0 010-5.4M9.6 8.5H14v2c.7-1.3 2.3-2.4 4.4-2.4 4.600 0 5.500 2.900 5.500 6.800V23h-4.600v-7.200c0-1.800 0-3.800-2.400-3.800s-2.700 1.800-2.700 3.700V23H9.600z" />
  ),
  Instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="12" cy="12" r="4.600" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="17.600" cy="6.400" r="1.500" />
    </>
  ),
  Facebook: (
    <path d="M14 23.500V13.600h3.500l.6-4.200H14V6.900c0-1.300.5-2.200 2.200-2.200h2.100V1c-.5-.1-1.700-.2-3-.2-3.300 0-5.500 2-5.500 5.600v3H6v4.200h3.800v9.900z" />
  ),
};

export function SocialIcon({ label }: { label: string }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{ICONS[label]}</svg>;
}

export default function Socials() {
  return (
    <ul className="social-icons">
      {socials.map((s) => (
        <li key={s.label}>
          <a className="magnet" href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
            <SocialIcon label={s.label} />
          </a>
        </li>
      ))}
    </ul>
  );
}
