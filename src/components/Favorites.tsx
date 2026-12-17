import { favoriteGame } from "@/data/games";
import { COVER_VERSION, CoverImage, GameLink } from "./GameCover";
import { Section } from "./Section";
import { ScrollCue } from "./ScrollCue";

export function Favorites() {
  return (
    <Section id="favorites" tone="light" className="pt-20 pb-20">
      <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.015em]">
        Favorites
      </h2>

      <div className="mt-8 w-full max-w-[374px] sm:max-w-none">
        <GameLink game={favoriteGame}>
          {/* 휴대폰은 세로 표지, 그보다 넓으면 같은 키 아트를 가로로 자른 파일 */}
          <picture>
            <source
              media="(min-width: 640px)"
              srcSet={[980, 1960].map((w) => `/games/${favoriteGame.cover}-wide-${w}.webp?v=${COVER_VERSION} ${w}w`).join(", ")}
              sizes="(min-width: 1076px) 980px, calc(100vw - 96px)"
              width={980}
              height={460}
            />
            <CoverImage
              game={favoriteGame}
              width={748}
              height={828}
              sizes="(min-width: 440px) 374px, calc(100vw - 48px)"
              className="aspect-[748/828] w-full rounded-[10px] object-cover outline-1 -outline-offset-1 outline-black/25 sm:aspect-[980/460]"
            />
          </picture>
        </GameLink>
      </div>

      <ScrollCue href="#setup" label="Setup" />
    </Section>
  );
}
