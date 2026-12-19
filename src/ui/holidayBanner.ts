export interface WinterBannerConfig {
  headline: string;
  subtext: string;
  active: boolean;
}

export function getWinterBanner(): WinterBannerConfig {
  return {
    headline: "Winter Express Delivery — Save 15% Today",
    subtext: "Free gift wrap on orders placed before December 24.",
    active: true,
  };
}
