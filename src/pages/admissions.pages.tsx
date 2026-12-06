import { FeatureCard } from "../components/ui/card";
import { Accordion, PlaceholderForm, SimpleTable } from "../components/ui/form";
import {
  AdmissionsBand,
  PageBanner,
  SectionHeading,
} from "../components/ui/page-section";
const faqItems: Array<[string, string]> = [
  [
    "What curriculum does Crestwood follow?",
    "We use an international curriculum enriched with project-based learning, local context and a broad co-curricular programme.",
  ],
  [
    "What are the school hours?",
    "The school day runs from 8:00 to 15:00, with clubs and supervised activities available after school.",
  ],
  [
    "How large are classes?",
    "Our average class has 22 students, allowing teachers to know and support each learner.",
  ],
  [
    "Is transport available?",
    "Yes. Supervised bus routes cover the main areas of the city.",
  ],
  [
    "Are meals provided?",
    "Fresh meals are prepared daily, with vegetarian and allergy-aware options.",
  ],
  [
    "How do I arrange a visit?",
    "Use our Book a Visit form and the admissions team will confirm within one working day.",
  ],
];
const admissionRows = [
  ["Applications open", "1 October 2026", "Online and in person"],
  ["Open day", "14 November 2026", "Campus tours and Q&A"],
  ["Entrance assessments", "6–20 January 2027", "By appointment"],
  ["Offers sent", "1 February 2027", "By email"],
  ["Enrolment deadline", "28 February 2027", "Fee deposit required"],
];
// Admissions overview page
export const Admissions = () => (
  <>
    <PageBanner
      eyebrow="Admissions"
      title="Your journey starts here."
      intro="We make applying clear, welcoming and personal."
    />
    <section className="section-space">
      <div className="site-container">
        <SectionHeading eyebrow="How to apply" title="Four simple steps" />
        <div className="grid gap-6 md:grid-cols-4">
          {[
            ["1", "Enquire"],
            ["2", "Visit"],
            ["3", "Apply"],
            ["4", "Welcome"],
          ].map(([n, t]) => (
            <FeatureCard key={n} title={`${n}. ${t}`}>
              Our admissions team will guide you clearly through every stage.
            </FeatureCard>
          ))}
        </div>
      </div>
    </section>
    <section className="section-space bg-card-white">
      <div className="site-container">
        <SectionHeading title="Key dates for 2027–28" />
        <SimpleTable
          headers={["EVENT", "DATE", "NOTES"]}
          rows={admissionRows}
        />
      </div>
    </section>
    <section className="section-space">
      <div className="site-container">
        <SectionHeading title="Frequently asked questions" />
        <Accordion items={faqItems.slice(0, 4)} />
      </div>
    </section>
    <AdmissionsBand
      title="Ready to apply?"
      text="Start your application today, or speak with our admissions team."
    />
  </>
);

const steps = ["Student details", "Parent details", "Documents", "Review"];
const ApplySteps = ({ active }: { active: number }) => (
  <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
    {steps.map((s, i) => (
      <div key={s} className="text-center">
        <span
          className={`mx-auto grid size-10 place-items-center rounded-full border ${i + 1 === active ? "border-navy bg-navy text-soft-gold" : "border-border"}`}
        >
          {i + 1}
        </span>
        <p className="mt-2 text-[13px] font-medium">{s}</p>
      </div>
    ))}
  </div>
);
const ApplyPage = ({
  active,
  fields,
}: {
  active: number;
  fields: string[];
}) => (
  <>
    <PageBanner eyebrow="Apply online" title="Apply to Crestwood" />
    <section className="section-space">
      <div className="site-container max-w-4xl">
        <ApplySteps active={active} />
        <PlaceholderForm
          fields={fields}
          submit={active === 4 ? "Submit application" : "Save and continue"}
        />
      </div>
    </section>
  </>
);
// Application step one: student details
export const ApplyStudent = () => (
  <ApplyPage
    active={1}
    fields={[
      "First name",
      "Last name",
      "Date of birth",
      "Gender",
      "Grade applying for",
      "Previous school",
      "Languages spoken",
    ]}
  />
);
// Application step two: parent details
export const ApplyParent = () => (
  <ApplyPage
    active={2}
    fields={[
      "Names",
      "Relationship",
      "Phone",
      "Email",
      "Address",
      "Emergency contact",
    ]}
  />
);
// Application step three: document uploads
export const ApplyDocuments = () => (
  <ApplyPage
    active={3}
    fields={[
      "Birth certificate",
      "Previous report",
      "Passport photo",
      "Parent ID",
    ]}
  />
);
// Application step four: review and submit
export const ApplyReview = () => (
  <ApplyPage
    active={4}
    fields={["Summary of entries", "I confirm the information is accurate"]}
  />
);

// Fees and payment page
export const Fees = () => (
  <>
    <PageBanner
      eyebrow="Admissions"
      title="Fees and payment"
      intro="Clear fees with no hidden charges."
    />
    <section className="section-space">
      <div className="site-container">
        <SimpleTable
          headers={[
            "STAGE",
            "ADMISSION FEE",
            "ANNUAL TUITION",
            "PER TERM",
            "TRANSPORT",
          ]}
          rows={[
            [
              "Primary (Grades 1–5)",
              "USD 500",
              "USD 3,600",
              "USD 1,200",
              "USD 600/year",
            ],
            [
              "Middle (Grades 6–8)",
              "USD 500",
              "USD 4,200",
              "USD 1,400",
              "USD 600/year",
            ],
            [
              "High (Grades 9–12)",
              "USD 500",
              "USD 4,800",
              "USD 1,600",
              "USD 600/year",
            ],
          ]}
        />
        <p className="mt-6 text-sm text-slate">
          Fees are reviewed each year. Books, uniforms and optional trips are
          charged separately.
        </p>
      </div>
    </section>
  </>
);
// Campus visit booking page
export const BookVisit = () => (
  <>
    <PageBanner
      eyebrow="Visit Crestwood"
      title="Book a campus visit"
      intro="Tours last about 60 minutes and are led by a member of our team."
    />
    <section className="section-space">
      <div className="site-container grid gap-10 lg:grid-cols-[1.4fr_.6fr]">
        <PlaceholderForm
          fields={[
            "Parent name",
            "Email",
            "Phone",
            "Child's name",
            "Child's grade",
            "Preferred date",
            "Preferred time",
            "Notes",
          ]}
          submit="Request a visit"
        />
        <div>
          <h2 className="display-title text-3xl">What to expect</h2>
          <ol className="mt-6 space-y-5 text-sm leading-6 text-slate">
            <li>1. A warm welcome and a short talk with admissions.</li>
            <li>2. A campus tour, including classrooms and facilities.</li>
            <li>3. Time for your questions.</li>
          </ol>
        </div>
      </div>
    </section>
  </>
);
// Admissions FAQ page
export const FAQ = () => (
  <>
    <PageBanner eyebrow="Help centre" title="Frequently asked questions" />
    <section className="section-space">
      <div className="site-container max-w-4xl">
        <input className="field mb-8" placeholder="Search" />
        <Accordion items={faqItems} />
      </div>
    </section>
    <AdmissionsBand
      title="Still have a question?"
      text="Our admissions team is happy to help."
    />
  </>
);
