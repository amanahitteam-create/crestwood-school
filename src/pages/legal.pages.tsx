import { ButtonLink } from "../components/ui/button";
import { PageBanner } from "../components/ui/page-section";
const policySections = {
  privacy: [
    "What we collect",
    "How we use it",
    "Sharing",
    "Student data",
    "Cookies",
    "Your rights",
    "Contact",
  ],
  terms: [
    "Using this website",
    "Content and copyright",
    "Links",
    "Limitation of liability",
    "Changes",
    "Contact",
  ],
  safeguarding: [
    "Our commitment",
    "Roles and responsibilities",
    "Recruitment and training",
    "Reporting a concern",
    "Online safety",
    "Contact the safeguarding lead",
  ],
};
const Policy = ({
  kind,
  title,
}: {
  kind: keyof typeof policySections;
  title: string;
}) => (
  <>
    <PageBanner eyebrow={title} title={title} />
    <section className="section-space">
      <article className="site-container max-w-3xl space-y-9">
        {policySections[kind].map((s) => (
          <section key={s}>
            <h2 className="display-title text-2xl">{s}</h2>
            <p className="mt-3 text-sm leading-6 text-slate">
              Crestwood International School is committed to clear, responsible
              and transparent practice. Full approved policy text will be
              published here.
            </p>
          </section>
        ))}
        <p className="text-xs text-slate">Last updated: [DATE]</p>
      </article>
    </section>
  </>
);
// Privacy policy page
export const Privacy = () => <Policy kind="privacy" title="Privacy Policy" />;

// Terms of use page
export const Terms = () => <Policy kind="terms" title="Terms of Use" />;

// Safeguarding policy page
export const Safeguarding = () => (
  <Policy kind="safeguarding" title="Safeguarding Policy" />
);
// Not-found page
export const NotFound = () => (
  <section className="grid min-h-[65vh] place-items-center px-4 text-center">
    <div>
      <p className="font-display text-8xl font-semibold text-soft-gold">404</p>
      <h1 className="display-title mt-4 text-4xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-slate">
        Sorry, we could not find that page. It may have moved or no longer
        exists.
      </p>
      <div className="mt-7">
        <ButtonLink to="/">Back to home</ButtonLink>
      </div>
    </div>
  </section>
);
