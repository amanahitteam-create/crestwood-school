import { FeatureCard, ImageCard } from "../components/ui/card";
import { SimpleTable } from "../components/ui/form";
import {
  AdmissionsBand,
  PageBanner,
  SectionHeading,
  Stats,
} from "../components/ui/page-section";
import classroom from "../assets/figma/classroom.png";
import primary from "../assets/figma/primary-school.png";
import scienceLab from "../assets/figma/science-lab.png";
import high from "../assets/figma/high-school.png";
const programData = [
  [primary, "Primary School", "Grades 1–5"],
  [scienceLab, "Middle School", "Grades 6–8"],
  [high, "High School", "Grades 9–12"],
];
// Academics overview page
export const Academics = () => (
  <>
    <PageBanner
      eyebrow="Academics"
      title="Learning that goes beyond the textbook."
    />
    <section className="section-space">
      <div className="site-container grid gap-12 lg:grid-cols-2 lg:items-center">
        <img src={classroom} alt="Students learning" className="rounded-card" />
        <div>
          <h2 className="display-title text-3xl md:text-4xl">
            Active, purposeful learning.
          </h2>
          <p className="mt-5 text-sm leading-6 text-slate">
            Students ask questions, test ideas, work in teams and present their
            thinking. Our teachers combine proven methods with creative
            projects, so knowledge sticks and curiosity grows.
          </p>
        </div>
      </div>
    </section>
    <section className="section-space bg-card-white">
      <div className="site-container">
        <SectionHeading title="Programs" />
        <div className="grid gap-6 md:grid-cols-3">
          {programData.map(([i, t, m]) => (
            <ImageCard key={t} image={i} title={t} meta={m}>
              Strong foundations, specialist teaching, projects, sport, music
              and personal guidance.
            </ImageCard>
          ))}
        </div>
      </div>
    </section>
    <Stats
      items={[
        ["98%", "Pass rate"],
        ["120", "University offers last year"],
        ["45", "Awards and competition wins"],
        ["300+", "Alumni studying abroad"],
      ]}
    />
    <AdmissionsBand
      title="See learning in action."
      text="Visit a class and meet our teachers."
    />
  </>
);

const calendarRows = [
  ["20 August 2027", "New student orientation"],
  ["24 August 2027", "Term 1 begins"],
  ["12 October 2027", "Parent-teacher meetings"],
  ["15–19 November 2027", "Term 1 assessments"],
  ["17 December 2027", "Term 1 ends"],
  ["10 January 2028", "Term 2 begins"],
  ["21 February 2028", "International Mother Language Day assembly"],
  ["17 April 2028", "Term 3 begins"],
  ["15–26 May 2028", "Final examinations"],
  ["30 June 2028", "Graduation and end of year"],
];
// Academic calendar page
export const CalendarPage = () => (
  <>
    <PageBanner eyebrow="Academics" title="Academic calendar" />
    <section className="section-space">
      <div className="site-container">
        <SimpleTable headers={["DATE", "EVENT"]} rows={calendarRows} />
      </div>
    </section>
  </>
);
// Results and achievements page
export const Results = () => (
  <>
    <PageBanner eyebrow="Academics" title="Results and achievements" />
    <Stats
      items={[
        ["98%", "Pass rate"],
        ["120", "University offers"],
        ["45", "Awards"],
        ["300+", "Alumni studying abroad"],
      ]}
    />
    <section className="section-space">
      <div className="site-container">
        <SectionHeading title="Where our graduates go" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {["University A", "University B", "University C", "University D"].map(
            (x) => (
              <FeatureCard key={x} title={x}>
                Our graduates attend leading universities around the world.
              </FeatureCard>
            ),
          )}
        </div>
      </div>
    </section>
  </>
);
