import story from "../assets/figma/our-story.png";
import principal from "../assets/figma/principal.png";
import cap from "../assets/figma/graduation-cap.svg";
import users from "../assets/figma/users.svg";
import star from "../assets/figma/star.svg";
import { ButtonLink } from "../components/ui/button";
import { FeatureCard } from "../components/ui/card";
import {
  AdmissionsBand,
  PageBanner,
  SectionHeading,
} from "../components/ui/page-section";

export const About = () => (
  <>
    <PageBanner
      eyebrow="About Crestwood"
      title="A school built on purpose and possibility."
      intro="For two decades, Crestwood has helped students become thoughtful learners, confident leaders and caring citizens."
    />
    <section className="section-space">
      <div className="site-container grid gap-12 lg:grid-cols-2 lg:items-center">
        <img
          src={story}
          alt="Crestwood school community"
          className="aspect-[568/440] w-full rounded-card object-cover"
        />
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="display-title mt-3 text-3xl md:text-[40px]">
            Two decades of shaping young minds.
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-6 text-slate">
            <p>
              Crestwood International School opened in 2007 with 90 students and
              one clear belief: every child learns best when they feel known and
              valued. What began in a single building has grown into a thriving
              campus of more than 1,200 students from over 25 nationalities.
            </p>
            <p>
              Through all that growth, our promise has not changed. We combine
              high academic standards with warmth, so students leave Crestwood
              well prepared, kind, curious and ready to make a difference.
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="section-space border-y border-border bg-card-white">
      <div className="site-container">
        <SectionHeading title="Mission, vision and values" center />
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard icon={cap} title="Our mission">
            To know, challenge and inspire every student to achieve their best.
          </FeatureCard>
          <FeatureCard icon={star} title="Our vision">
            A diverse learning community where young people grow with purpose.
          </FeatureCard>
          <FeatureCard icon={users} title="Our values">
            Curiosity, kindness, integrity, courage and respect guide school
            life.
          </FeatureCard>
        </div>
      </div>
    </section>
    <section className="section-space">
      <div className="site-container grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">From the Principal</p>
          <h2 className="display-title mt-3 text-3xl md:text-[40px]">
            A message from our Principal.
          </h2>
          <p className="mt-6 text-sm leading-6 text-slate">
            Welcome to Crestwood. Choosing a school is one of the most important
            decisions a family makes. We believe education is about much more
            than exam results: children should love learning, ask good questions
            and be brave enough to try new things.
          </p>
          <div className="mt-7">
            <ButtonLink to="/principal" outline>
              Read the message
            </ButtonLink>
          </div>
        </div>
        <img
          src={principal}
          alt="Dr. Sarah Whitfield, Principal"
          className="aspect-[568/440] w-full rounded-card object-cover object-top"
        />
      </div>
    </section>
    <AdmissionsBand
      title="Meet our community"
      text="Visit our campus, meet our teachers and see Crestwood in action."
    />
  </>
);
