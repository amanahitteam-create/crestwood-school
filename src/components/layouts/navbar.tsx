import { useState } from "react";
import { Link, NavLink } from "react-router";

const navigation = [
  ["About", "/about"],
  ["Admissions", "/admissions"],
  ["Academics", "/academics"],
  ["Campus Life", "/campus-life"],
  ["News", "/news"],
  ["Contact", "/contact"],
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-ivory/95 backdrop-blur">
      <div className="site-container flex h-[76px] items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-9 place-items-center rounded-lg bg-navy font-display text-xl text-soft-gold">
            C
          </span>
          <span className="hidden font-display text-lg font-semibold text-navy sm:block">
            Crestwood International School
          </span>
          <span className="font-display text-lg font-semibold text-navy sm:hidden">
            Crestwood
          </span>
        </Link>
        <nav
          className="hidden items-center gap-6 xl:flex"
          aria-label="Primary navigation"
        >
          {navigation.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `text-[13px] font-medium transition-colors hover:text-deep-gold ${isActive ? "text-deep-gold" : "text-ink"}`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/apply"
            className="rounded-control bg-deep-gold px-[22px] py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
          >
            Apply Now
          </Link>
        </nav>
        <button
          className="grid size-11 place-items-center rounded-control border border-border xl:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation"
        >
          <span className="text-2xl text-navy">{open ? "×" : "☰"}</span>
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="border-t border-border bg-ivory py-4 xl:hidden"
          aria-label="Mobile navigation"
        >
          <div className="site-container grid gap-1">
            {navigation.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-ink hover:bg-tint-1"
              >
                {label}
              </NavLink>
            ))}
            <Link
              to="/apply"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-control bg-deep-gold px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Apply Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};
