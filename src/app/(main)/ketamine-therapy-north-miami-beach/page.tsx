import AreaLandingPage, { areaMetadata } from "@/components/AreaLandingPage";

export const metadata = areaMetadata("north-miami-beach", "en");

export default function Page() {
  return <AreaLandingPage areaKey="north-miami-beach" lang="en" />;
}
