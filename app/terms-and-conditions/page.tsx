import { termsAndConditions } from "../policies/content";
import { PolicyPage, policyMetadata } from "../policies/policy-page";

const title = "Terms & Conditions";
const path = "/terms-and-conditions";

export const metadata = policyMetadata(title, path);

export default function TermsAndConditionsPage() {
  return <PolicyPage title={title} path={path} blocks={termsAndConditions} />;
}
