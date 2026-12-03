import Image from "next/image";

export function Asset({
  asset,
  alt = "",
  sizes,
}: {
  asset: string;
  alt?: string;
  sizes: string;
}) {
  const src = `/images/figma/${asset}.webp`;
  return <Image src={src} alt={alt} fill sizes={sizes} />;
}

export function PhoneMockup({
  asset,
  alt,
  sizes,
  frame = "mockup-iphone-16-pro-front-frame",
  className = "",
}: {
  asset: string;
  alt: string;
  sizes: string;
  frame?: string;
  className?: string;
}) {
  return (
    <div className={`phone ${className}`.trim()}>
      <Asset asset={frame} sizes={sizes} />
      <div className="phone-screen">
        <Asset asset={asset} alt={alt} sizes={sizes} />
      </div>
    </div>
  );
}
