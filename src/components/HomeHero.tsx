import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { LensSlide } from "@/components/hero-lens";
import aerialImg from "@/assets/homepage_hero.jpg";
import parkImg from "@/assets/onepark_amenities_02.jpg";
import insideImg from "@/assets/interiors_02.jpg";
import livingImg from "@/assets/homepage_interiors.jpg";
import loungeImg from "@/assets/amenities_07.jpg";

// Hero 工廠 — "Look inside": photo of the towers, the logo ring is a lens into the homes. The fixed navy header (72px / md 80px) sits over the hero,
// so the hero box = header + per-device target (Hero round 2 sizes):
// phone 72 + max(440, min(560, 100svh − 192)); tablet 80 + min(70svh, 640);
// laptop/desktop 80 + min(80svh, 750), capped at 100svh − 64 so the next section peeks, never under 540.
const HERO_H =
  "h-[max(512px,min(632px,calc(100svh-120px)))] md:h-[calc(min(70svh,640px)+80px)] lg:h-[max(540px,min(calc(80svh+80px),830px,calc(100svh-64px)))]";

const NAVY = "#262c37";
const GOLD = "#c49e55";
const GOLD_LIGHT = "#dcc59a";

type CopyProps = {
  eyebrow: string;
  title: ReactNode;
  body: string;
  main?: boolean;
  primary: [string, string];
  secondary?: [string, string];
};

function Copy({ eyebrow, title, body, main = false, primary, secondary }: CopyProps) {
  const H = main ? "h1" : "h2";
  const isTel = (href: string) => href.startsWith("tel:");
  return (
    <div className="container mx-auto flex h-full flex-col justify-end px-6 pb-20 pt-24 md:justify-center md:pb-12 md:pt-28">
      <div className="max-w-[640px]">
        <p data-hero-in className={`mb-5 font-body text-[11px] uppercase tracking-[0.24em] md:text-xs md:tracking-[0.4em] ${main ? "max-lg:hidden" : ""}`} style={{ color: GOLD_LIGHT }}>
          {eyebrow}
        </p>
        <H data-hero-title className="font-heading text-[clamp(42px,6vw,88px)] font-light leading-[1.02] text-[#f8f6f1]">
          {title}
        </H>
        <p data-hero-in className="mt-5 max-w-[460px] font-body text-sm leading-relaxed tracking-wide text-[#f8f6f1]/80 md:mt-6 md:text-base">
          {body}
        </p>
        <div data-hero-in className="mt-8 flex flex-wrap items-center gap-4 md:mt-10">
          <Link
            to={primary[1]}
            className="inline-flex items-center gap-3 px-8 py-4 font-body text-xs uppercase tracking-[0.2em] text-white transition-colors hover:opacity-90"
            style={{ background: GOLD }}
          >
            {primary[0]}
            <ArrowRight className="h-4 w-4" />
          </Link>
          {secondary &&
            (isTel(secondary[1]) ? (
              <a href={secondary[1]} className="border-b pb-1 font-body text-xs uppercase tracking-[0.2em] text-[#f8f6f1]" style={{ borderColor: GOLD }}>
                {secondary[0]}
              </a>
            ) : (
              <Link to={secondary[1]} className="border-b pb-1 font-body text-xs uppercase tracking-[0.2em] text-[#f8f6f1]" style={{ borderColor: GOLD }}>
                {secondary[0]}
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  {
    kind: "designed", canvas: "none", reveal: "fade", textFx: "lines",
    bg: <LensSlide outside={aerialImg} inside={insideImg} alt="One Park towers around the landscaped courtyard, with a view into one of the homes" />,
    content: (
      <Copy
        main
        eyebrow="The One Community That Has it All"
        title={<>You Will<br /><em className="italic" style={{ color: GOLD_LIGHT }}>Flourish</em> Here</>}
        body="1, 2 & 3 bedroom move-in ready homes in Central Richmond, set around a private park."
        primary={["Register Now", "/contact"]}
        secondary={["View Floorplans", "/floorplans"]}
      />
    ),
  },
  {
    kind: "photo", src: parkImg, alt: "Landscaped garden and pond in the One Park courtyard", reveal: "shutters", textFx: "chars",
    content: (
      <Copy
        eyebrow="01 · The Community"
        title={<>A private park<br />at the centre</>}
        body="Three terraced towers wrapped around gardens, paths and play space, across from Richmond Centre."
        primary={["Explore Location", "/location"]}
        secondary={["Amenities", "/amenities"]}
      />
    ),
  },
  {
    kind: "photo", src: livingImg, alt: "Bright One Park living room with floor-to-ceiling windows", reveal: "circle", textFx: "blur",
    content: (
      <Copy
        eyebrow="02 · Homes for Every Family"
        title={<>Room for<br />every chapter</>}
        body="Large, livable 1, 2 & 3 bedroom floorplans with warm, natural materials and open views."
        primary={["View Floorplans", "/floorplans"]}
        secondary={["See Interiors", "/interiors"]}
      />
    ),
  },
  {
    kind: "photo", src: loungeImg, alt: "One Park residents' lounge with backlit onyx walls", reveal: "diagonal", textFx: "words",
    content: (
      <Copy
        eyebrow="03 · Now Selling"
        title={<>Ready now.<br />Visit this week.</>}
        body="Recently completed and ready for move-in. Presentation Centre open daily 12–5pm, closed Fridays."
        primary={["Register Now", "/contact"]}
        secondary={["604-821-8883", "tel:604-821-8883"]}
      />
    ),
  },
];

const HomeHero = () => (
  <HeroStage
    slides={SLIDES}
    className={`bg-[#262c37] ${HERO_H}`}
    overlay="linear-gradient(90deg, rgba(24,28,36,.82) 0%, rgba(24,28,36,.55) 50%, rgba(24,28,36,.3) 100%), linear-gradient(0deg, rgba(24,28,36,.55) 0%, rgba(24,28,36,0) 45%)"
    designedBg={`radial-gradient(120% 100% at 85% 30%, #36405a 0%, ${NAVY} 55%, #1b2029 100%)`}
    canvasColor={GOLD}
    accent={GOLD}
  />
);

export default HomeHero;
