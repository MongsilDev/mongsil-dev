import { favoriteGame, games } from "@/data/games";
import { projects, repos } from "@/data/projects";
import { CoverImage } from "./GameCover";
import { Dot } from "./StatusDot";
import { Section } from "./Section";
import { LiveStatus } from "./LiveStatus";
import { ScrollCue } from "./ScrollCue";

const tile =
  "tile group relative flex flex-col overflow-hidden rounded-[18px] p-5 text-left sm:p-6";
const label = "text-[13px] text-fg-muted";

export function Hero() {
  const [lead] = games;

  return (
    <Section id="top" className="pt-14 pb-16 text-center sm:pt-20">
      <p className="rise flex items-center justify-center gap-2 text-[14px] text-fg-muted">
        <Dot live />
        <LiveStatus />
      </p>

      <h1
        className="rise mt-3 text-[clamp(3.5rem,7vw,5rem)] font-semibold leading-[1.05] tracking-[-0.015em]"
        style={{ animationDelay: "80ms" }}
      >
        Mongsil
      </h1>

      <p
        className="rise mt-2 text-[clamp(1.25rem,2.4vw,1.5rem)] leading-tight"
        style={{ animationDelay: "160ms" }}
      >
        I do a bit of everything.
      </p>

      <p
        className="rise mt-5 flex items-center justify-center gap-8 text-[clamp(1.0625rem,1.6vw,1.1875rem)] text-link"
        style={{ animationDelay: "240ms" }}
      >
        <a
          href="https://github.com/MongsilDev"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          GitHub <span aria-hidden="true">›</span>
        </a>
        <a
          href="https://steamcommunity.com/id/MongsilDev"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Steam <span aria-hidden="true">›</span>
        </a>
      </p>

      <div
        className="rise mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:min-h-[300px] sm:grid-cols-3 sm:gap-4"
        style={{ animationDelay: "320ms" }}
      >
        <a href="#work" className={`${tile} col-span-2 sm:col-span-1`}>
          <span className={label}>Work</span>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[17px] font-semibold tracking-[-0.01em] sm:flex-col sm:gap-y-1.5 sm:text-[21px]">
            {[...projects, ...repos].map((p) => (
              <li key={p.name}>{p.name}</li>
            ))}
          </ul>
        </a>

        <a href="#play" className={tile}>
          <span className={label}>Play</span>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-1.5 text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-none tracking-[-0.02em] tabular-nums">
            {lead.hours}
            <span className="text-[0.4em] tracking-normal">hours</span>
          </p>
          <p className="mt-1 text-[13px] text-fg-muted">{lead.name}</p>
          <div aria-hidden="true" className="mt-4 flex gap-2">
            {games.slice(0, 4).map((g) => (
              <CoverImage
                key={g.cover}
                game={g}
                width={400}
                height={600}
                sizes="64px"
                eager
                className="aspect-[2/3] min-w-0 flex-1 rounded-[6px] object-cover"
              />
            ))}
          </div>
        </a>

        <a href="#favorites" className={`${tile} p-0 sm:p-0`}>
          <CoverImage
            game={favoriteGame}
            width={748}
            height={828}
            sizes="(min-width: 640px) 320px, 180px"
            eager
            className="absolute inset-0 size-full object-cover"
          />
          <span className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 via-black/65 via-60% to-transparent px-5 pt-5 pb-10 text-[13px] text-[#f5f5f7] sm:px-6 sm:pt-6">
            Favorites
          </span>
        </a>
      </div>

      <ScrollCue
        href="#work"
        label="Work"
        className="rise"
        style={{ animationDelay: "400ms" }}
      />
    </Section>
  );
}
