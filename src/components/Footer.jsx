import { ArrowUp } from "lucide-react";
import { profile } from "../data.js";

function Footer({ onOpenCV }) {
  return (
    <footer className="border-t border-hairline bg-surface px-4 py-12 sm:px-6 lg:px-8 print:hidden">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-baseline md:justify-between pb-8 border-b border-hairline">
          <div>
            <p className="text-base font-medium text-ink">{profile.name}</p>
            <p className="mt-1 text-sm text-ink-secondary">{profile.title}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-ink-secondary">
            <button
              type="button"
              onClick={onOpenCV}
              className="transition-colors duration-150 hover:text-ink"
            >
              Resume
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors duration-150 hover:text-ink"
            >
              Email
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-150 hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={profile.website}
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-150 hover:text-ink"
            >
              {profile.websiteLabel}
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-ink-muted">
          <p>
            {profile.fullLocation} · {profile.subtitle}
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors duration-150 hover:text-ink"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
