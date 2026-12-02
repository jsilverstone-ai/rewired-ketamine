import PrivacyPolicy from "@/components/PrivacyPolicy";
import { pairedMetadata } from "@/data/page-meta";

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How the Rewired Ketamine website collects and uses information, including our contact form, analytics, and text messages. This draft needs legal review.";

export const metadata = pairedMetadata("en", "/privacy", TITLE, DESCRIPTION);

export default function Page() {
  return <PrivacyPolicy lang="en" />;
}
