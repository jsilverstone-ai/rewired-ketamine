import AreaLandingPage, { areaMetadata } from "@/components/AreaLandingPage";

export const metadata = areaMetadata("hollywood", "es");

export default function Page() {
  return <AreaLandingPage areaKey="hollywood" lang="es" />;
}
