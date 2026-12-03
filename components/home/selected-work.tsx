import { caseStudyPath } from "@/app/case-studies/catalog";
import { Asset, PhoneMockup } from "@/components/media/portfolio-media";
import type { ProjectScreen } from "@/types/home";
import { ProjectCard } from "./project-card";

const rewards: ProjectScreen[] = [
  { asset: "kuda-rewards-plus", alt: "Kuda Plus rewards" },
  {
    asset: "kuda-rewards-premium",
    alt: "Kuda Premium rewards and coin balance",
  },
  { asset: "kuda-rewards-platinum", alt: "Kuda Platinum benefits" },
];
const yearInReview: ProjectScreen[] = [
  { asset: "kuda-year-in-review-cover", alt: "My Year on Kuda cover" },
  {
    asset: "kuda-year-in-review-january-spending",
    alt: "January spending story",
  },
  {
    asset: "kuda-year-in-review-top-spending-category",
    alt: "Year-over-year spending story",
  },
];
const dashboardSearch: ProjectScreen[] = [
  {
    asset: "kuda-banking-home-screen",
    alt: "Kuda dashboard with search at the top",
  },
  {
    asset: "kuda-dashboard-search-shortcuts",
    alt: "Kuda dashboard search with product shortcuts",
  },
  {
    asset: "kuda-send-money-recipient-search",
    alt: "Search results for banks and recipients",
  },
];
const findFood: ProjectScreen[] = [
  { asset: "food-delivery-restaurant-list", alt: "Find Food restaurant list" },
  { asset: "food-delivery-wince-food-menu", alt: "Wince Food restaurant menu" },
  { asset: "food-delivery-restaurant-map", alt: "Find Food restaurant map" },
];

function PhoneStrip({ screens }: { screens: ProjectScreen[] }) {
  return (
    <div className="phone-strip">
      {screens.map(({ asset, alt }) => (
        <PhoneMockup
          key={asset}
          asset={asset}
          alt={alt}
          sizes="(max-width: 640px) 27vw, 238px"
        />
      ))}
    </div>
  );
}

function WebsiteMockups() {
  return (
    <div className="website-mockups">
      <div className="website-phone">
        <Asset
          asset="mockup-iphone-16-pro-angled-frame"
          sizes="(max-width: 640px) 17vw, 177px"
        />
        <div className="website-phone-screen">
          <Asset
            asset="kuda-website-rebrand-mobile-business"
            alt="Kuda’s business site on mobile"
            sizes="(max-width: 640px) 15vw, 158px"
          />
        </div>
      </div>
      <div className="website-display">
        <div className="website-shadow">
          <Asset
            asset="mockup-studio-display-shadow"
            sizes="(max-width: 640px) 56vw, 615px"
          />
        </div>
        <Asset
          asset="mockup-studio-display-frame"
          sizes="(max-width: 640px) 62vw, 664px"
        />
        <div className="website-display-screen">
          <Asset
            asset="kuda-website-rebrand-desktop"
            alt="Kuda’s redesigned homepage on desktop"
            sizes="(max-width: 640px) 58vw, 626px"
          />
        </div>
      </div>
    </div>
  );
}

export function SelectedWork() {
  return (
    <>
      <ProjectCard
        title="Premium & Platinum rewards program"
        dates="2024 - 2026"
        href={caseStudyPath("kuda-rewards")}
      >
        <PhoneStrip screens={rewards} />
      </ProjectCard>
      <ProjectCard
        title="Website Rebrand"
        dates="2026"
        href={caseStudyPath("kuda-website-rebrand")}
      >
        <WebsiteMockups />
      </ProjectCard>
      <ProjectCard
        title="My year on kuda report"
        dates="2026, 2025, 2024"
        // href={caseStudyPath("kuda-year-in-review")}
      >
        <PhoneStrip screens={yearInReview} />
      </ProjectCard>
      <div className="selected-project-light">
        <ProjectCard
          title="Dashboard search"
          dates="2025"
          // href={caseStudyPath("kuda-dashboard-search")}
        >
          <PhoneStrip screens={dashboardSearch} />
        </ProjectCard>
      </div>
      <div className="selected-project-dark">
        <ProjectCard company="Find Food" title="Food Delivery" dates="2023">
          <PhoneStrip screens={findFood} />
        </ProjectCard>
      </div>
    </>
  );
}
