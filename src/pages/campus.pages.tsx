import { useState } from "react";
import { FeatureCard, ImageCard } from "../components/ui/card";
import {
  AdmissionsBand,
  PageBanner,
  SectionHeading,
} from "../components/ui/page-section";
import classroom from "../assets/figma/classroom.png";
import scienceLab from "../assets/figma/science-lab.png";
import library from "../assets/figma/library.png";
import sports from "../assets/figma/sports.png";
import garden from "../assets/figma/garden.png";
import robotics from "../assets/figma/robotics.png";
import debate from "../assets/figma/debate.png";
import music from "../assets/figma/music.png";
import art from "../assets/figma/art-studio.png";
import football from "../assets/figma/football.png";
import community from "../assets/figma/community.png";
import building from "../assets/figma/main-building.png";
import graduation from "../assets/figma/graduation.png";
import exhibition from "../assets/figma/art-exhibition.png";
import choir from "../assets/figma/choir.png";
import alumni1 from "../assets/figma/alumni-1.png";
import alumni2 from "../assets/figma/alumni-2.png";
import alumni3 from "../assets/figma/alumni-3.png";

const activities = [
  [robotics, "Robotics", "Design, build and program robots."],
  [debate, "Debate", "Think on your feet and speak with confidence."],
  [music, "Music", "Choir, orchestra and band."],
  [art, "Art Studio", "Painting, sculpture and digital art."],
  [football, "Football", "Training and matches for all levels."],
  [community, "Community Service", "Projects that help our neighbours."],
];
// Campus Life page
export const CampusLife = () => (
  <>
    <PageBanner eyebrow="Campus life" title="Find your passion." />
    <section className="section-space">
      <div className="site-container">
        <SectionHeading title="Clubs and activities" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map(([i, t, d]) => (
            <ImageCard key={t} image={i} title={t}>
              {d}
            </ImageCard>
          ))}
        </div>
      </div>
    </section>
    <section className="section-space bg-card-white">
      <div className="site-container grid gap-12 lg:grid-cols-2 lg:items-center">
        <img
          src={sports}
          alt="Students playing sport"
          className="rounded-card"
        />
        <div>
          <p className="eyebrow">Sports and wellbeing</p>
          <h2 className="display-title mt-3 text-4xl">
            Healthy bodies, strong minds.
          </h2>
          <p className="mt-5 text-sm leading-6 text-slate">
            Sport at Crestwood is for everyone, building teamwork, resilience
            and fair play.
          </p>
        </div>
      </div>
    </section>
    <AdmissionsBand title="Come and see our campus." />
  </>
);

const galleryItems = [
  [building, "The main building in morning light"],
  [garden, "The reading garden"],
  [scienceLab, "Grade 3 science experiment"],
  [classroom, "Students collaborating"],
  [football, "Football match on sports day"],
  [sports, "Swimming gala"],
  [music, "Annual day performance"],
  [graduation, "Graduation ceremony"],
  [exhibition, "Art exhibition opening"],
  [choir, "Choir rehearsal"],
  [library, "Library study time"],
  [robotics, "Robotics club finals"],
];
// Gallery page with interactive lightbox
export const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <>
      <PageBanner eyebrow="Gallery" title="Life at Crestwood, in pictures." />
      <section className="section-space">
        <div className="site-container">
          <div className="mb-8 flex flex-wrap gap-3">
            {["All", "Campus", "Learning", "Sports", "Arts"].map((x, i) => (
              <button
                key={x}
                className={`rounded-full px-5 py-2 text-[13px] font-medium ${i === 0 ? "bg-navy text-ivory" : "border border-border"}`}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map(([img, title], i) => (
              <button
                key={title}
                className="group relative overflow-hidden rounded-card"
                onClick={() => setSelected(i)}
              >
                <img
                  src={img}
                  alt={title}
                  className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 p-4 text-left text-sm text-white">
                  {title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {selected !== null && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-navy/95 p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setSelected(null)}
            className="absolute right-5 top-5 text-4xl text-white"
            aria-label="Close"
          >
            ×
          </button>
          <figure>
            <img
              src={galleryItems[selected][0]}
              alt={galleryItems[selected][1]}
              className="max-h-[80vh] max-w-full rounded-card"
            />
            <figcaption className="mt-3 text-center text-sm text-ivory">
              {galleryItems[selected][1]}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
};

// Alumni page
export const Alumni = () => (
  <>
    <PageBanner
      eyebrow="Our community"
      title="Crestwood alumni"
      intro="Our alumni are doctors, engineers, artists and entrepreneurs around the world."
    />
    <section className="section-space">
      <div className="site-container grid gap-6 md:grid-cols-3">
        {[
          [alumni1, "Nadia Hossain", "Doctor"],
          [alumni2, "Tom Bennett", "Software Engineer"],
          [alumni3, "Mei Lin", "Architect"],
        ].map(([i, n, r]) => (
          <ImageCard key={n} image={i} title={n} meta={r}>
            Crestwood encouraged curiosity, confidence and a lifelong commitment
            to learning.
          </ImageCard>
        ))}
      </div>
    </section>
    <section className="section-space bg-card-white">
      <div className="site-container grid gap-6 md:grid-cols-2">
        <FeatureCard title="Stay connected">
          Join our alumni network to receive news, attend reunions and meet
          fellow graduates.
        </FeatureCard>
        <FeatureCard title="Give back">
          Mentor a current student, give a guest talk or support our scholarship
          fund.
        </FeatureCard>
      </div>
    </section>
  </>
);
