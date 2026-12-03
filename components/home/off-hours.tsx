import { AudioLines } from "lucide-react";
import Image from "next/image";
import { BrandChip } from "./brand-chip";
import { PersonalPhotos } from "./personal-photos";

const spotify = "https://open.spotify.com/user/9s2ec89uzqty1g1w2536skzv7";

const personalPhotos = [
  {
    asset: "about-sunglasses-selfie-outdoors",
    alt: "Princess wearing sunglasses outdoors",
    width: 1086,
    height: 1448,
    cropWidth: 0.782,
    focus: [51.6, 48.9],
  },
  {
    asset: "about-golf-course-view",
    alt: "A sunny view across the golf course",
    width: 1086,
    height: 1448,
    cropWidth: 0.69,
    focus: [51.4, 61.4],
  },
  {
    asset: "about-pink-top-seated-portrait",
    alt: "Princess in a pink top",
    width: 1958,
    height: 3480,
    cropWidth: 0.596,
    focus: [64.9, 39.1],
  },
  {
    asset: "about-purple-dress-seated-portrait",
    alt: "Princess wearing a purple dress",
    width: 2268,
    height: 4033,
    cropWidth: 0.9,
    focus: [45, 40.3],
  },
];

export function OffHours() {
  return (
    <section className="off-hours home-copy" aria-label="Outside of work">
      <p>
        Off-hours you&apos;ll catch me diving into all-day gaming, listening to
        all kinds of house music on my{" "}
        <BrandChip
          kind="spotify"
          mark={<AudioLines size={13} />}
          href={spotify}
        >
          Spotify
        </BrandChip>
        , testing new baking recipes, going for a swim or practicing my golf
        swing.
      </p>
      <PersonalPhotos>
        {personalPhotos.map(
          ({ asset, alt, width, height, cropWidth, focus }) => (
            <li key={asset}>
              <div className="personal-photo-crop">
                <Image
                  src={`/images/figma/${asset}.webp`}
                  alt={alt}
                  width={width}
                  height={height}
                  sizes={`(max-width: 1000px) ${Math.ceil(31 / cropWidth)}vw, ${Math.ceil(255 / cropWidth)}px`}
                  style={{
                    width: `${100 / cropWidth}%`,
                    translate: `-${focus[0]}% -${focus[1]}%`,
                  }}
                />
              </div>
            </li>
          ),
        )}
      </PersonalPhotos>
    </section>
  );
}
