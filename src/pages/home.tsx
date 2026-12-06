import { Link } from "react-router";
import hero from "../assets/figma/classroom.png";
import primary from "../assets/figma/primary-school.png";
import middle from "../assets/figma/science-lab.png";
import high from "../assets/figma/high-school.png";
import science from "../assets/figma/science-fair.png";
import library from "../assets/figma/library.png";
import sports from "../assets/figma/sports-track.png";
import cap from "../assets/figma/graduation-cap.svg";
import users from "../assets/figma/users.svg";
import star from "../assets/figma/star.svg";
import avatar from "../assets/figma/avatar.svg";
import { ButtonLink } from "../components/ui/button";
import { FeatureCard, ImageCard } from "../components/ui/card";
import {
  AdmissionsBand,
  SectionHeading,
  Stats,
} from "../components/ui/page-section";

const programs = [
  [
    primary,
    "Primary School",
    "Grades 1–5",
    "Curiosity, reading and confidence. Hands-on learning, small groups and a joyful start to school life.",
  ],
  [
    middle,
    "Middle School",
    "Grades 6–8",
    "Skills, teamwork and discovery. Students explore new subjects, lead projects and learn how they learn best.",
  ],
  [
    high,
    "High School",
    "Grades 9–12",
    "Preparing for university and beyond. Advanced courses, career guidance and real responsibility.",
  ],
];
const news = [
  [
    science,
    "Crestwood students win regional science fair.",
    "12 March 2027",
    "A team of four Grade 10 students took first place with a low-cost water purification project.",
  ],
  [
    library,
    "New library and reading garden opens.",
    "2 March 2027",
    "The renovated library adds 6,000 books, quiet study rooms and an outdoor reading garden.",
  ],
  [
    sports,
    "Annual sports day brings the community together.",
    "20 February 2027",
    "Over 800 family members cheered as students competed in athletics and team games.",
  ],
];
const testimonials = [
  [
    "Ayesha Rahman",
    "parent of a Grade 4 student.",
    "My daughter walks into school smiling every morning. Her teachers truly know her, and her confidence has grown.",
  ],
  [
    "Daniel Mensah",
    "Grade 11 student.",
    "The teachers push us to think, not just memorize. The robotics club is the reason I now want to study engineering.",
  ],
  [
    "Priya and Rohan Mehta",
    "parents of a Grade 7 student.",
    "Communication is excellent. We always know how our son is doing and how we can help at home.",
  ],
];

export const Home = () => (
  <>
    <section className="bg-navy text-ivory">
      <div className="site-container grid gap-12 py-16 md:py-20 lg:grid-cols-2 lg:items-center lg:py-28">
        <div>
          <p className="eyebrow !text-soft-gold">Admissions open · 2027–28</p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-[60px]">
            Where curious minds grow into confident leaders.
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-[26px] text-mist">
            A caring community, rigorous academics and a campus built for
            discovery. Come and see how every child is known, challenged and
            inspired.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink to="/apply">Apply Now</ButtonLink>
            <Link
              to="/book-a-visit"
              className="inline-flex min-h-12 items-center rounded-control border border-soft-gold px-7 text-sm font-semibold text-ivory"
            >
              Book a Visit
            </Link>
          </div>
        </div>
        <img
          src={hero}
          alt="Students working together in class"
          className="aspect-[568/440] w-full rounded-card object-cover"
        />
      </div>
    </section>
    <Stats
      items={[
        ["1,200+", "Students"],
        ["85", "Expert teachers"],
        ["20", "Years of excellence"],
        ["98%", "Graduates placed at university"],
      ]}
    />
    <section className="section-space">
      <div className="site-container">
        <SectionHeading
          eyebrow="Why Crestwood"
          title="A school that feels like a community."
          center
        />
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard title="Academic excellence" icon={cap}>
            Our balanced curriculum builds strong foundations in reading,
            mathematics and science, while project work teaches students to
            question, research and think for themselves.
          </FeatureCard>
          <FeatureCard title="Caring teachers" icon={users}>
            With an average class size of 22, every student is known by name.
            Each child has a mentor who tracks progress, celebrates strengths
            and supports challenges.
          </FeatureCard>
          <FeatureCard title="Beyond the classroom" icon={star}>
            From robotics to football and from debate to music, more than 30
            clubs help students discover their passion and build confidence and
            leadership.
          </FeatureCard>
        </div>
      </div>
    </section>
    <section className="section-space border-y border-border bg-card-white">
      <div className="site-container">
        <SectionHeading
          eyebrow="Academics"
          title="Programs for every stage"
          action={
            <Link
              to="/academics"
              className="hidden text-sm font-medium underline sm:block"
            >
              View all programs
            </Link>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {programs.map(([image, title, meta, text]) => (
            <ImageCard key={title} image={image} title={title} meta={meta}>
              {text}
            </ImageCard>
          ))}
        </div>
      </div>
    </section>
    <section className="section-space">
      <div className="site-container">
        <SectionHeading title="Families who trust us." center />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map(([name, role, quote]) => (
            <article
              key={name}
              className="card flex min-h-60 flex-col justify-between p-7 md:p-9"
            >
              <p className="text-sm leading-6 text-slate">“{quote}”</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={avatar} alt="" className="size-12" />
                <div>
                  <p className="text-[13px] font-semibold">{name}</p>
                  <p className="text-xs text-slate">{role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="section-space border-y border-border bg-card-white">
      <div className="site-container">
        <SectionHeading
          title="Latest news"
          action={
            <Link
              to="/news"
              className="hidden text-sm font-medium underline sm:block"
            >
              View all news
            </Link>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {news.map(([image, title, date, text]) => (
            <ImageCard key={title} image={image} title={title} meta={date}>
              {text}
            </ImageCard>
          ))}
        </div>
      </div>
    </section>
    <AdmissionsBand />
  </>
);
