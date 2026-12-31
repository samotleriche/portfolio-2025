import type { Metadata } from "next";
import CubeStudy from "@/components/cube-study";
import PageHeader from "@/components/site/page-header";
import RevealHeading from "@/components/site/heading-reveal";
import RiveFrame from "@/components/rive-frame";
import LabPortrait from "@/components/lab-portrait";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "A Three.js cube and Rive experiments by Tomas Leriche: text on a path, data binding, and a portrait.",
};

type Piece = {
  id: string;
  title: string;
  copy: string;
} & ({ portrait: true } | { portrait: false; src: string });

const pieces: Piece[] = [
  {
    id: "text-follow",
    title: "Text on a path",
    src: "/text_follow.riv",
    copy: "A line of type that follows a curve. It’s the kind of motion that looks simple and isn’t, which is most of why I like Rive.",
    portrait: false,
  },
  {
    id: "data-binding",
    title: "Data binding",
    src: "/data_binding.riv",
    copy: "A study in binding values into a Rive file instead of redrawing the scene by hand. The file is the one sitting in this project.",
    portrait: false,
  },
  {
    id: "portrait",
    title: "Portrait",
    copy: "The character I drew for the homepage. It idles, and it changes when you hover. The homepage has moved on, so this one lives here.",
    portrait: true,
  },
];

export default function ExperimentsPage() {
  return (
    <div className="w-section py-16 md:py-24">
      <PageHeader title="Motion, without the case study.">
        A Three.js cube and three Rive files that actually live in this repo. I
        don’t list experiments that aren’t on the page.
      </PageHeader>

      <div className="mt-16">
        <article id="cube" className="grid items-center gap-8 pb-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-4xl md:text-5xl">Contours</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Noise contours on a cube. Drag to turn it, or change the noise
              that draws the lines.
            </p>
          </div>
          <div className="lg:col-span-8">
            <CubeStudy />
          </div>
        </article>
        {pieces.map((piece) => (
          <article
            key={piece.id}
            id={piece.id}
            className="grid items-center gap-8 border-t border-line py-14 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <RevealHeading
                as="h2"
                inView
                text={piece.title}
                className="font-display text-4xl md:text-5xl"
              />
              <p className="mt-4 leading-relaxed text-muted">{piece.copy}</p>
            </div>
            <div
              className={
                piece.portrait
                  ? "aspect-square overflow-hidden border border-line bg-[#171513] lg:col-span-8 lg:max-w-md"
                  : "aspect-[16/10] overflow-hidden border border-line bg-[#171513] lg:col-span-8"
              }
            >
              {piece.portrait ? <LabPortrait /> : <RiveFrame src={piece.src} />}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
