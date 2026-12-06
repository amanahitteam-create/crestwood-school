import { Link } from "react-router";
import { ImageCard } from "../components/ui/card";
import { PageBanner } from "../components/ui/page-section";
import scienceFair from "../assets/figma/science-fair.png";
import library from "../assets/figma/library.png";
import sportsTrack from "../assets/figma/sports-track.png";
import classroom from "../assets/figma/classroom.png";
import music from "../assets/figma/music.png";
import debate from "../assets/figma/debate.png";
const newsItems = [
  [
    scienceFair,
    "Crestwood students win regional science fair.",
    "12 March 2027",
  ],
  [library, "New library and reading garden opens.", "2 March 2027"],
  [
    sportsTrack,
    "Annual sports day brings the community together.",
    "20 February 2027",
  ],
  [classroom, "Students launch peer mentoring programme.", "8 February 2027"],
  [music, "Spring concert fills the auditorium.", "1 February 2027"],
  [debate, "Debate team reaches national final.", "22 January 2027"],
];
// News and events listing page
export const News = () => (
  <>
    <PageBanner eyebrow="News & events" title="Stories from Crestwood." />
    <section className="section-space">
      <div className="site-container">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsItems.map(([i, t, d]) => (
            <Link key={t} to="/news/science-fair">
              <ImageCard image={i} title={t} meta={d}>
                Read the latest stories, achievements and updates from our
                community.
              </ImageCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  </>
);
// Individual news article page
export const Article = () => (
  <>
    <section className="bg-navy py-16 text-ivory">
      <div className="site-container max-w-4xl">
        <p className="eyebrow !text-soft-gold">Achievement</p>
        <h1 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
          Crestwood students win regional science fair.
        </h1>
        <p className="mt-5 text-sm text-mist">
          12 March 2027 · Crestwood Communications
        </p>
      </div>
    </section>
    <article className="section-space">
      <div className="site-container max-w-4xl">
        <img
          src={scienceFair}
          alt="Laboratory equipment at the science fair"
          className="mb-10 aspect-[16/9] w-full rounded-card object-cover"
        />
        <div className="space-y-6 text-[15px] leading-7 text-slate">
          <p className="text-xl text-ink">
            A team of four Grade 10 students took first place with a low-cost
            water purification system.
          </p>
          <p>
            The judges praised the team's creativity, careful research and
            teamwork. The students developed their idea over four months with
            support from the science department.
          </p>
          <h2 className="display-title text-3xl">
            A solution designed for real communities
          </h2>
          <p>
            The project uses affordable, locally available materials and can be
            assembled without specialist equipment. The team will continue
            refining the prototype this term.
          </p>
        </div>
      </div>
    </article>
  </>
);
