import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ClosingCta, PageHero } from "@/components/site";
import { LogoSlider, TestimonialSlider } from "@/components/showcase";
import { metadata } from "@/lib/site-data";

import hippoLearnImg from "@/assets/Work/Image/Hipo learn.png";
import houseOfCakeImg from "@/assets/Work/Image/House of cake.jpg";
import houseOfFlowerImg from "@/assets/Work/Image/House of flower.jpg";
import kshitijVivanImg from "@/assets/Work/Image/Kshitij-Vivan.png";
import trkTherapeuticsImg from "@/assets/Work/Image/TRK Therapeutics.jpg";
import mediSenseImg from "@/assets/Work/Image/Medisense.png";
import brightWaterPoolImg from "@/assets/Work/Image/Briight water pool.png";
import nokiaWooshiiImg from "@/assets/Work/Image/Nokia and Wooshiii.png";
import brightSmileDentalImg from "@/assets/Work/Image/Bright Smile dental.jpg";
import fixerGeekImg from "@/assets/Work/Image/FIxer Geek.png";
import interBeamImg from "@/assets/Work/Image/Interbeam.png";
import proficientLabImg from "@/assets/Work/Image/The Proficient Lab.png";

interface CaseStudyItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  roi: string;
  growth: string;
}

const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "hippo-learn",
    title: "Hippo Learn",
    description:
      "At Hippo Learn, we've harnessed the power of illustrations to create a fun and innovative solution that motivates young students to master math facts. Illustrations bring math to life, turning numbers and operations into vibrant characters and scenarios that capture students' imaginations.",
    image: hippoLearnImg,
    roi: "150%",
    growth: "65%",
  },
  {
    slug: "house-of-cake",
    title: "House of Cake",
    description:
      "House of Cake needed a bakery identity that was both sweet and Vastu-compliant. We designed a circular logo with a scalloped edge, a cake-inside-a-house icon, and a signature red palette, applied across signage, packaging, and business cards.",
    image: houseOfCakeImg,
    roi: "120%",
    growth: "30%",
  },
  {
    slug: "house-of-flower",
    title: "House of Flower",
    description:
      "House of Flower needed a unique brand identity to stand out in the floral industry. We developed a cohesive branding system that brings together elegance, visual consistency, and a memorable customer experience.",
    image: houseOfFlowerImg,
    roi: "80%",
    growth: "20%",
  },
  {
    slug: "kshitij-vivan",
    title: "Kshitij Vivan",
    description:
      "Kshitij Vivan aimed to strengthen its digital presence through engaging video content and strategic social media management. The focus was on creating impactful educational content, maintaining consistent brand communication, and building stronger connections with aspiring students across digital platforms.",
    image: kshitijVivanImg,
    roi: "220%",
    growth: "30%",
  },
  {
    slug: "trk-therapeutics",
    title: "TRK Therapeutics",
    description:
      "Designed and developed a responsive, user-friendly website with strategic UI/UX, structured page layouts, intuitive navigation, engaging visuals, and consistent branding to enhance digital presence and communicate the company's services effectively.",
    image: trkTherapeuticsImg,
    roi: "180%",
    growth: "70%",
  },
  {
    slug: "medisense",
    title: "MediSense",
    description:
      "Created a distinctive logo and cohesive brand identity, establishing a consistent visual language through strategic colour selection, typography, and design elements to build brand recognition and strengthen its market presence.",
    image: mediSenseImg,
    roi: "190%",
    growth: "40%",
  },
  {
    slug: "bright-water-pool",
    title: "Bright Water Pool",
    description:
      "Created engaging 2D illustrations and a compelling explainer video to communicate the brand's offerings, simplify key concepts, and enhance audience understanding through creative storytelling, visually appealing graphics, and engaging motion design.",
    image: brightWaterPoolImg,
    roi: "150%",
    growth: "50%",
  },
  {
    slug: "nokia-and-wooshii",
    title: "Nokia and Wooshii",
    description:
      "Collaborated on a three-part explainer video series, creating engaging 2D illustrations and motion graphics to simplify complex concepts, communicate key messages, and deliver a consistent visual storytelling experience across all three videos.",
    image: nokiaWooshiiImg,
    roi: "180%",
    growth: "75%",
  },
  {
    slug: "bright-smile-dental",
    title: "Bright Smile Dental",
    description:
      "Created a distinctive logo and cohesive brand identity to establish a professional and trustworthy visual presence. Developed a consistent design language through carefully selected colours, typography, and visual elements, helping the dental brand build recognition and communicate its identity effectively.",
    image: brightSmileDentalImg,
    roi: "190%",
    growth: "40%",
  },
  {
    slug: "fixer-geek",
    title: "Fixer Geek",
    description:
      "Developed custom 2D illustrations and a visually engaging explainer video, translating the brand's concepts into compelling visual storytelling. The project focused on creative direction, illustration design, and motion graphics to deliver a cohesive and engaging communication experience.",
    image: fixerGeekImg,
    roi: "75%",
    growth: "56%",
  },
  {
    slug: "inter-beam",
    title: "Inter Beam",
    description:
      "Created custom 2D illustrations and a professionally crafted explainer video, translating the brand's concepts into engaging visual storytelling. The project focused on illustration design, creative direction, and motion graphics to simplify communication and deliver a cohesive visual experience.",
    image: interBeamImg,
    roi: "165%",
    growth: "48%",
  },
  {
    slug: "the-proficient-lab",
    title: "The Proficient Lab",
    description:
      "Developed custom 2D illustrations and a professionally crafted explainer video, transforming complex concepts into engaging visual storytelling. The project focused on creative direction, illustration design, and motion graphics to simplify communication, enhance audience understanding, and create a cohesive visual experience.",
    image: proficientLabImg,
    roi: "150%",
    growth: "40%",
  },
];

export const Route = createFileRoute("/work")({
  head: () =>
    metadata(
      "Our Work — Macrow Digital Projects & Case Studies",
      "Explore real-world case studies showcasing the strategies, solutions, and measurable impact behind our clients' growth.",
      "/work"
    ),
  component: Work,
});

function Work() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Case study"
        title={
          <>
            Strategy <span className="editorial">in Action.</span> Results{" "}
            <span className="editorial">That Matter.</span>
          </>
        }
      >
        <p>
          Explore real-world case studies showcasing the strategies, solutions,
          and measurable impact behind our clients&apos; growth.
        </p>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-4 transition hover:border-primary/40"
            >
              <div>
                <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  {study.title}
                </h2>
                <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
                  {study.description}
                </p>
              </div>

              <div className="mt-5">
                <div className="grid grid-cols-2 gap-4 border-t border-border/60 pt-4">
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      {study.roi}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      ROI Increase
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      {study.growth}
                    </div>
                    <div className="text-xs text-muted-foreground">Growth</div>
                  </div>
                </div>

                <Link
                  to="/work/$slug"
                  params={{ slug: study.slug }}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition hover:text-primary"
                >
                  Read Full Story
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <LogoSlider />
      <TestimonialSlider />
      <ClosingCta />
    </>
  );
}
