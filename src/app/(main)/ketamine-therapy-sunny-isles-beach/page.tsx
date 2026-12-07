import AreaLandingPage, { areaMetadata } from "@/components/AreaLandingPage";

export const metadata = areaMetadata("sunny-isles-beach", "en");

export default function Page() {
  return <AreaLandingPage areaKey="sunny-isles-beach" lang="en" />;
}
