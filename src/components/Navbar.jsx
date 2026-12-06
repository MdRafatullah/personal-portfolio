import { useState } from "react";
import { Menu, Moon, Sun, X, FileText } from "lucide-react";
import { navItems, profile } from "../data.js";

function Navbar({ activeSection, theme, onThemeToggle, onOpenCV }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-page/95 backdrop-blur-sm print:hidden">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          onClick={handleNavigate}
          className="text-base font-medium tracking-tight text-ink transition-colors duration-150 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md px-1 -ml-1"
        >
          {profile.name}
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-sm transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm ${
                  isActive
                    ? "font-medium text-ink"
                    : "font-normal text-ink-secondary hover:text-ink"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onThemeToggle}
            className="grid h-9 w-9 place-items-center rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors duration-150 hover:bg-raised hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCV}
            className="hidden sm:inline-flex h-9 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-white dark:bg-ink dark:text-page transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <FileText className="h-4 w-4" strokeWidth={1.5} />
            Resume
          </button>

          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors duration-150 hover:bg-raised hover:text-ink md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            onClick={() => setIsOpen((current) => !current)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-hairline bg-surface px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavigate}
                  className={`flex h-10 items-center justify-between rounded-lg px-3 text-sm transition-colors duration-150 ${
                    isActive
                      ? "bg-raised font-medium text-ink"
                      : "text-ink-secondary hover:bg-raised/60 hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                handleNavigate();
                onOpenCV();
              }}
              className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-white dark:bg-ink dark:text-page"
            >
              <FileText className="h-4 w-4" strokeWidth={1.5} />
              View resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
