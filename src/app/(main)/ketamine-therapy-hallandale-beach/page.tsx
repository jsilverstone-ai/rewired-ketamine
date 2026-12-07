import AreaLandingPage, { areaMetadata } from "@/components/AreaLandingPage";

export const metadata = areaMetadata("hallandale-beach", "en");

export default function Page() {
  return <AreaLandingPage areaKey="hallandale-beach" lang="en" />;
}
