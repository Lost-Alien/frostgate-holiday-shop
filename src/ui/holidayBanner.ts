export interface WinterBannerConfig {
  headline: string;
  subtext: string;
  active: boolean;
}

export function getWinterBanner(): WinterBannerConfig {
  return {
    headline: "Winter Express Delivery is Live",
    subtext: "Free gift wrap on orders placed before December 24.",
    active: true,
  };
}
