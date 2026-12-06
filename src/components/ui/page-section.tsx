import type { ReactNode } from "react";
import { ButtonLink } from "./button";

export const PageBanner = ({
  eyebrow,
  title,
  intro,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  breadcrumb?: string;
}) => (
  <section className="bg-navy text-ivory">
    <div className="site-container py-16 md:py-20">
      <p className="mb-5 text-xs text-mist">
        {breadcrumb ?? `Home / ${title}`}
      </p>
      <p className="eyebrow !text-soft-gold">{eyebrow}</p>
      <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold leading-tight md:text-5xl">
        {title}
      </h1>
      {intro && (
        <p className="mt-5 max-w-2xl text-[15px] leading-[26px] text-mist">
          {intro}
        </p>
      )}
    </div>
  </section>
);

export const SectionHeading = ({
  eyebrow,
  title,
  center = false,
  action,
}: {
  eyebrow?: string;
  title: string;
  center?: boolean;
  action?: ReactNode;
}) => (
  <div
    className={`mb-10 flex gap-6 ${center ? "flex-col items-center text-center" : "items-end justify-between"}`}
  >
    <div>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="display-title text-3xl leading-tight md:text-[40px] md:leading-[48px]">
        {title}
      </h2>
    </div>
    {action}
  </div>
);

export const Stats = ({ items }: { items: Array<[string, string]> }) => (
  <section className="border-y border-border bg-card-white">
    <div className="site-container grid grid-cols-2 gap-y-8 py-12 lg:grid-cols-4">
      {items.map(([value, label]) => (
        <div key={label} className="px-3 text-center">
          <p className="font-display text-4xl font-semibold text-navy md:text-[44px]">
            {value}
          </p>
          <p className="mt-2 text-xs text-slate">{label}</p>
        </div>
      ))}
    </div>
  </section>
);

export const AdmissionsBand = ({
  title = "Begin your child's journey with us",
  text = "Applications for the 2027–28 academic year are now open.",
}: {
  title?: string;
  text?: string;
}) => (
  <section className="section-space">
    <div className="site-container flex flex-col gap-8 rounded-band bg-navy p-8 text-ivory md:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-[72px]">
      <div>
        <h2 className="font-display text-3xl font-semibold md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-[15px] text-mist">{text}</p>
      </div>
      <ButtonLink to="/apply">Apply Now</ButtonLink>
    </div>
  </section>
);
