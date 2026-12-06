import { Link } from "react-router";
import { ImageCard } from "../components/ui/card";
import { AdmissionsBand, PageBanner } from "../components/ui/page-section";
import principal from "../assets/figma/principal.png";
import faculty1 from "../assets/figma/faculty-1.png";
import faculty2 from "../assets/figma/faculty-2.png";
import faculty3 from "../assets/figma/faculty-3.png";
import faculty4 from "../assets/figma/faculty-4.png";
import faculty5 from "../assets/figma/faculty-5.png";
import faculty6 from "../assets/figma/faculty-6.png";
import faculty7 from "../assets/figma/faculty-7.png";
import library from "../assets/figma/library.png";
import scienceLab from "../assets/figma/science-lab.png";
import computer from "../assets/figma/computer-lab.png";
import sports from "../assets/figma/sports.png";
import auditorium from "../assets/figma/auditorium.png";
import garden from "../assets/figma/garden.png";
const facultyImages = [
  principal,
  faculty1,
  faculty2,
  faculty3,
  faculty4,
  faculty5,
  faculty6,
  faculty7,
];
const facultyNames = [
  ["Dr. Sarah Whitfield", "Principal"],
  ["Laila Karim", "Head of Primary School"],
  ["Daniel Mensah", "Head of Middle School"],
  ["Priya Mehta", "Head of High School"],
  ["Michael Chen", "Science Teacher"],
  ["Amina Rahman", "English Teacher"],
  ["James Okoro", "Mathematics Teacher"],
  ["Sofia Alvarez", "Arts Coordinator"],
];
// Principal message page
export const Principal = () => (
  <>
    <PageBanner eyebrow="From the Principal" title="Welcome to Crestwood." />
    <section className="section-space">
      <div className="site-container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <img
          src={principal}
          alt="Dr. Sarah Whitfield"
          className="w-full rounded-card object-cover object-top"
        />
        <div className="space-y-5 text-[15px] leading-7 text-slate">
          <p>
            Dear families, thank you for your interest in Crestwood
            International School. Choosing a school is one of the most important
            decisions you will make for your child, and we are honoured to be
            considered.
          </p>
          <p>
            At Crestwood, we believe every child is capable of remarkable things
            when they feel safe, known and challenged. Our teachers understand
            each student's strengths and guide them with patience and high
            expectations.
          </p>
          <p>
            We are proud of our academic results, but even prouder of the people
            our students become: kind, curious and confident young adults.
          </p>
          <p className="font-semibold text-ink">
            Dr. Sarah Whitfield, Principal.
          </p>
        </div>
      </div>
    </section>
    <blockquote className="bg-navy py-16 text-center font-display text-2xl text-ivory md:text-4xl">
      <p className="site-container max-w-4xl">
        “Every child deserves to be known by name, challenged with care and
        celebrated for who they are.”
      </p>
    </blockquote>
  </>
);

// Faculty directory page
export const Faculty = () => (
  <>
    <PageBanner
      eyebrow="Our people"
      title="Meet our faculty."
      intro="Our teachers are experienced, qualified and passionate about working with young people."
    />
    <section className="section-space">
      <div className="site-container grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {facultyNames.map(([name, role], i) => (
          <Link to={i === 1 ? "/faculty/laila-karim" : "#"} key={name}>
            <ImageCard image={facultyImages[i]} title={name} meta={role}>
              M.Ed. Education · Experienced educator
            </ImageCard>
          </Link>
        ))}
      </div>
    </section>
    <AdmissionsBand
      title="Interested in joining our team?"
      text="Explore current opportunities at Crestwood."
    />
  </>
);

// Individual faculty profile page
export const FacultyProfile = () => (
  <>
    <PageBanner
      eyebrow="Faculty profile"
      title="Laila Karim"
      intro="Head of Primary School"
    />
    <section className="section-space">
      <div className="site-container grid gap-12 lg:grid-cols-[360px_1fr]">
        <img
          src={faculty1}
          alt="Laila Karim"
          className="h-[440px] w-full rounded-card object-cover object-top"
        />
        <div>
          <h2 className="display-title text-3xl">
            Warmth, creativity and fifteen years of experience.
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-6 text-slate">
            Laila leads our Primary School with warmth and creativity. She
            believes every child learns through play, curiosity and
            encouragement.
          </p>
          <h3 className="mt-8 font-semibold">Qualifications</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate">
            <li>M.Ed. Early Childhood Education</li>
            <li>B.A. English Literature</li>
            <li>15 years of teaching experience</li>
          </ul>
        </div>
      </div>
    </section>
  </>
);

const facilities = [
  [
    library,
    "Library",
    "A calm, bright space with over 12,000 books, digital resources and quiet study rooms.",
  ],
  [
    scienceLab,
    "Science labs",
    "Fully equipped biology, chemistry and physics laboratories where students learn by doing.",
  ],
  [
    computer,
    "Computer and robotics lab",
    "A modern lab for coding, design and robotics, with one device for every student.",
  ],
  [
    sports,
    "Sports ground and pool",
    "A full-size field, indoor courts and a heated swimming pool.",
  ],
  [
    auditorium,
    "Auditorium and music rooms",
    "A 400-seat auditorium and soundproof music rooms for concerts and plays.",
  ],
  [
    garden,
    "Cafeteria and garden",
    "Fresh, balanced meals and a garden where students grow vegetables and herbs.",
  ],
];
// School facilities page
export const Facilities = () => (
  <>
    <PageBanner eyebrow="Our campus" title="Spaces made for discovery." />
    <section className="section-space">
      <div className="site-container space-y-8">
        {facilities.map(([image, title, text], i) => (
          <article key={title} className="card grid lg:grid-cols-2">
            <img
              src={image}
              alt=""
              className={`h-full min-h-72 w-full object-cover ${i % 2 ? "lg:order-2" : ""}`}
            />
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="eyebrow">{title}</p>
              <h2 className="display-title mt-3 text-3xl">{title}</h2>
              <p className="mt-5 text-sm leading-6 text-slate">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  </>
);
