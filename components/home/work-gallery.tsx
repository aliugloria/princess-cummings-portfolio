import { Asset, PhoneMockup } from "@/components/media/portfolio-media";
import "@fontsource/pt-sans/latin-400.css";
import "@fontsource/pt-sans-narrow/latin-700.css";
import { ProjectGallery } from "./project-gallery";

const athenaPhones = [
  { asset: "smart-home-assistant-overview", x: 425, y: 52.93 },
  { asset: "smart-home-dashboard", x: 226, y: 24.93 },
  { asset: "smart-home-lighting-controls", x: 228, y: 376.93 },
  { asset: "smart-home-air-conditioner-controls", x: 33.17, y: 111.9 },
  { asset: "smart-home-welcome-screen", x: 32.95, y: 463.94 },
  { asset: "smart-home-security-cameras", x: 425, y: 405.93 },
];

function galleryPosition(x: number, y: number, width: number, height: number) {
  return {
    left: `${(x / 588) * 100}%`,
    top: `${(y / 500) * 100}%`,
    width: `${(width / 588) * 100}%`,
    height: `${(height / 500) * 100}%`,
  };
}

function GalleryImage({
  asset,
  x,
  y,
  width,
  height,
}: {
  asset: string;
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  return (
    <div className="gallery-image" style={galleryPosition(x, y, width, height)}>
      <Asset
        asset={asset}
        sizes={`(max-width: 717px) ${Math.round((width / 588) * 82)}vw, ${Math.ceil(width)}px`}
      />
    </div>
  );
}

export function WorkGallery() {
  return (
    <section id="more-work" className="more-work" aria-label="More work">
      <ProjectGallery>
        <figure className="gallery-card gallery-athena">
          {athenaPhones.map(({ asset, x, y }) => (
            <div
              key={asset}
              className="gallery-athena-phone"
              style={galleryPosition(x, y, 160.43, 329.31)}
            >
              <PhoneMockup
                asset={asset}
                alt=""
                frame="mockup-iphone-14-pro-deep-purple-frame"
                sizes="(max-width: 717px) 23vw, 161px"
              />
            </div>
          ))}
          <div className="gallery-athena-brand" aria-hidden="true">
            <strong>
              athen<span>a</span>
            </strong>
            <span className="gallery-athena-rule" />
            <span className="gallery-athena-subtitle">
              Smart home control system
            </span>
          </div>
          <figcaption className="sr-only">
            Athena smart home control system
          </figcaption>
        </figure>
        <figure className="gallery-card">
          <GalleryImage
            asset="mockup-tablet-book-cover-shadow"
            x={-41}
            y={349.55}
            width={714.28}
            height={168.64}
          />
          <GalleryImage
            asset="mockup-tablet-book-cover"
            x={-5.14}
            y={38.27}
            width={637.89}
            height={423.66}
          />
          <GalleryImage
            asset="mockup-galaxy-tab-s8-ultra-frame"
            x={-12.47}
            y={32}
            width={641.76}
            height={428.6}
          />
          <GalleryImage
            asset="sonar-solana-home-screen"
            x={-6.6}
            y={42.13}
            width={622.03}
            height={402.73}
          />
          <GalleryImage
            asset="mockup-galaxy-s-pen-shadow"
            x={120.71}
            y={423.93}
            width={344.08}
            height={94.25}
          />
          <GalleryImage
            asset="mockup-galaxy-s-pen"
            x={147.51}
            y={431.8}
            width={281.69}
            height={47.59}
          />
          <figcaption className="sr-only">Sonar home screen</figcaption>
        </figure>
        <figure className="gallery-card gallery-swapbox">
          <Asset
            asset="swapbox-mobile-app-collage"
            alt="Swapbox mobile app screens"
            sizes="(max-width: 717px) 85vw, 607px"
          />
        </figure>
        <figure className="gallery-card gallery-analytics">
          <Asset
            asset="serv-marquee-dashboard"
            alt="Serv sales analytics dashboard on a tablet with a stylus"
            sizes="(max-width: 717px) 82vw, 588px"
          />
        </figure>
      </ProjectGallery>
    </section>
  );
}
