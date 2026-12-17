import { favoriteGame } from "@/data/games";
import { CoverImage, GameLink } from "./GameCover";
import { Section } from "./Section";
import { ScrollCue } from "./ScrollCue";

export function Favorites() {
  return (
    <Section id="favorites" tone="light" className="pt-20 pb-20">
      <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.015em]">
        Favorites
      </h2>

      <div className="mt-8 w-full max-w-[374px]">
        <GameLink game={favoriteGame}>
          <CoverImage
            game={favoriteGame}
            width={748}
            height={828}
            sizes="(min-width: 440px) 374px, calc(100vw - 48px)"
            className="aspect-[748/828] w-full rounded-[10px] object-cover outline-1 -outline-offset-1 outline-black/10"
          />
        </GameLink>
      </div>

      <ScrollCue href="#setup" label="Setup" />
    </Section>
  );
}
