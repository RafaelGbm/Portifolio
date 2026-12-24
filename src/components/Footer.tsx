import Link from "next/link";
import { Mail } from "lucide-react";
import type { Profile } from "@/lib/types";

const GithubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
  </svg>
);
const LinkedinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5Z" />
  </svg>
);

export default function Footer({ profile }: { profile: Profile }) {
  const link = "flex items-center gap-1.5 text-muted-5 hover:text-accent transition-colors font-mono text-[11px] uppercase tracking-widest";
  return (
    <footer className="border-t border-line px-6 lg:px-16 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
        <div>
          <Link href="/" title="Voltar ao início" className="inline-block font-mono text-xl font-bold mb-1 hover:text-accent-2 transition-colors">
            <span className="text-accent-strong">/</span>GASPAR<span className="text-accent-strong">_</span>
          </Link>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-5">{profile.name} · {profile.role}</p>
        </div>
        <div className="flex items-center gap-6">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}><GithubIcon />GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}><LinkedinIcon />LinkedIn</a>
          <a href={`mailto:${profile.email}`} className={link}><Mail size={14} />E-mail</a>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-5">© {new Date().getFullYear()}</p>
      </div>
      {/* assinatura gigante: sobe e se ajusta quando entra na tela (CSS, sem JS) */}
      <div aria-hidden className="footer-mark select-none">
        <span><span className="text-accent-strong/40">/</span>GASPAR<span className="text-accent-strong/40">_</span></span>
      </div>
    </footer>
  );
}
