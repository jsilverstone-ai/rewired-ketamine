import AreaLandingPage, { areaMetadata } from "@/components/AreaLandingPage";

export const metadata = areaMetadata("hollywood", "en");

export default function Page() {
  return <AreaLandingPage areaKey="hollywood" lang="en" />;
}
