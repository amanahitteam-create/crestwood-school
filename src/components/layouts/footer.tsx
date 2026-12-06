import { Link } from "react-router";

const groups = [
  [
    "School",
    [
      ["About", "/about"],
      ["Admissions", "/admissions"],
      ["Academics", "/academics"],
      ["Fee Structure", "/fees"],
    ],
  ],
  [
    "Community",
    [
      ["Campus Life", "/campus-life"],
      ["News & Events", "/news"],
      ["Gallery", "/gallery"],
      ["Alumni", "/alumni"],
    ],
  ],
  [
    "Contact",
    [
      ["Book a Visit", "/book-a-visit"],
      ["Careers", "/careers"],
      ["Contact Us", "/contact"],
      ["Downloads", "/downloads"],
    ],
  ],
] as const;

export const Footer = () => (
  <footer className="bg-navy text-mist">
    <div className="site-container py-12 lg:py-16">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
        <div className="space-y-2 text-[13px] leading-[22px]">
          <p className="font-display text-xl text-ivory">
            Crestwood International School
          </p>
          <p>[Street address], [City, Country].</p>
          <p>Phone [Phone]</p>
          <p>Email admissions@[yourschool].edu</p>
        </div>
        {groups.map(([title, links]) => (
          <div key={title} className="grid content-start gap-2 text-[13px]">
            <p className="font-semibold text-soft-gold">{title}</p>
            {links.map(([label, path]) => (
              <Link key={path} to={path} className="hover:text-white">
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-col gap-3 border-t border-navy-card-border pt-5 text-xs sm:flex-row sm:justify-between">
        <p>© 2027 Crestwood International School. All rights reserved.</p>
        <p className="flex flex-wrap gap-x-3">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Use</Link>
          <Link to="/safeguarding">Safeguarding</Link>
          <Link to="/parent-portal">Parent Portal</Link>
        </p>
      </div>
    </div>
  </footer>
);
