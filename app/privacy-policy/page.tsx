import { privacyPolicy } from "../policies/content";
import { PolicyPage, policyMetadata } from "../policies/policy-page";

const title = "Privacy Policy";
const path = "/privacy-policy";

export const metadata = policyMetadata(title, path);

export default function PrivacyPolicyPage() {
  return <PolicyPage title={title} path={path} blocks={privacyPolicy} />;
}
