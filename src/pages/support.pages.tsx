import { FormField, PlaceholderForm, SimpleTable } from "../components/ui/form";
import {
  AdmissionsBand,
  PageBanner,
  SectionHeading,
} from "../components/ui/page-section";
import teachers from "../assets/figma/teachers.png";
// Careers page
export const Careers = () => (
  <>
    <PageBanner eyebrow="Careers" title="Do meaningful work with us." />
    <section className="section-space">
      <div className="site-container grid gap-12 lg:grid-cols-2 lg:items-center">
        <img
          src={teachers}
          alt="Crestwood teachers and staff"
          className="rounded-card"
        />
        <div>
          <h2 className="display-title text-4xl">Why work here</h2>
          <p className="mt-5 text-sm leading-6 text-slate">
            Teachers and staff are valued as partners. We offer a friendly team,
            ongoing training and the chance to make a real difference every day.
          </p>
        </div>
      </div>
    </section>
    <section className="section-space bg-card-white">
      <div className="site-container">
        <SectionHeading title="Job listings" />
        <SimpleTable
          headers={["TITLE", "DEPARTMENT", "TYPE", "CLOSING DATE"]}
          rows={[
            ["Primary Class Teacher", "Primary", "Full time", "15 April"],
            ["Mathematics Teacher", "High School", "Full time", "30 April"],
            ["School Counsellor", "Wellbeing", "Full time", "10 May"],
            ["Sports Coach", "Sport", "Part time", "20 May"],
          ]}
        />
      </div>
    </section>
  </>
);

// Parent portal sign-in page
export const ParentPortal = () => (
  <>
    <PageBanner
      eyebrow="Parent portal"
      title="Stay connected with your child's learning."
    />
    <section className="section-space">
      <div className="site-container max-w-xl">
        <form
          className="card grid gap-5 p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <FormField label="Email or student ID" />
          <FormField label="Password" type="password" />
          <button className="min-h-12 rounded-control bg-deep-gold font-semibold text-white">
            Sign in
          </button>
          <a href="#" className="text-center text-sm underline">
            Forgot password?
          </a>
        </form>
      </div>
    </section>
  </>
);
// Downloadable resources page
export const Downloads = () => (
  <>
    <PageBanner eyebrow="Resources" title="Downloads" />
    <section className="section-space">
      <div className="site-container">
        <input className="field mb-8 max-w-md" placeholder="Search" />
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["School prospectus", "PDF · 4.2 MB"],
            ["Admission application form", "PDF · 320 KB"],
            ["Fee structure 2027–28", "PDF · 180 KB"],
            ["Academic calendar 2027–28", "PDF · 210 KB"],
            ["Uniform guide", "PDF · 650 KB"],
            ["Transport routes and fees", "PDF · 240 KB"],
            ["Parent handbook", "PDF · 1.8 MB"],
            ["Safeguarding policy", "PDF · 310 KB"],
          ].map(([t, m]) => (
            <article
              key={t}
              className="card flex items-center justify-between gap-4 p-6"
            >
              <div>
                <h2 className="font-display text-xl font-semibold text-navy">
                  {t}
                </h2>
                <p className="mt-1 text-xs text-slate">{m}</p>
              </div>
              <button className="text-sm font-semibold text-deep-gold">
                Download
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  </>
);
// Contact page
export const Contact = () => (
  <>
    <PageBanner eyebrow="Contact" title="We would love to hear from you." />
    <section className="section-space">
      <div className="site-container grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <SectionHeading title="Send us a message" />
          <PlaceholderForm
            fields={[
              "Full name",
              "Email address",
              "Phone number",
              "I am a",
              "Message",
            ]}
          />
        </div>
        <div>
          <h2 className="display-title text-3xl">Visit or call us</h2>
          <div className="mt-6 space-y-5 text-sm leading-6 text-slate">
            <p>
              <strong className="text-ink">Address</strong>
              <br />
              [Street address], [City, Country]
            </p>
            <p>
              <strong className="text-ink">Phone</strong>
              <br />
              [Phone number]
            </p>
            <p>
              <strong className="text-ink">Email</strong>
              <br />
              info@[yourschool].edu
            </p>
            <p>
              <strong className="text-ink">Office hours</strong>
              <br />
              Monday to Friday, 8:00–16:00.
            </p>
          </div>
        </div>
      </div>
    </section>
    <AdmissionsBand
      title="Prefer to see it in person?"
      text="Book a guided campus tour."
    />
  </>
);
