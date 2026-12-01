import Link from "next/link";
import { LegalPage, Section, linkClass } from "@/components/legal";

export const metadata = { title: "Terms of Service | b2alpha" };

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" updated="December 1, 2026">
      <Section title="Acceptance">
        <p>
          By using b2alpha (&quot;the Service&quot;) you agree to these terms. If you do not agree, do not use the
          Service. If we change these terms we will post the new version here, and continuing to use the Service means
          you accept it.
        </p>
      </Section>

      <Section title="The Service">
        <p>
          b2alpha sends personalized email campaigns from Gmail accounts you connect, follows up in the same thread,
          detects replies and bounces, and drafts answers for a person to review. Access is by invitation and may change
          or be interrupted while we build the product.
        </p>
      </Section>

      <Section title="Your accounts">
        <p>
          You may only connect Gmail accounts that you own or are authorized to use. You are responsible for what is
          sent from them through the Service, and for keeping your sign in secure. Tell us at{" "}
          <a href="mailto:security@b2alpha.io" className={linkClass}>
            security@b2alpha.io
          </a>{" "}
          if you think someone else has access.
        </p>
        <p>
          You can disconnect an inbox at any time. How we handle Google data is described in our{" "}
          <Link href="/privacy" className={linkClass}>
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="Acceptable use">
        <p>You agree to send only lawful, honest email. In particular you will:</p>
        <ul>
          <li>Follow the laws that apply to your email, such as CAN-SPAM, GDPR and CASL.</li>
          <li>Email only people you have a lawful reason to contact, and honor every request to stop.</li>
          <li>Not send spam, phishing, malware, or misleading subject lines or sender details.</li>
          <li>Follow Google&apos;s terms and Gmail&apos;s sending limits and policies.</li>
          <li>Not try to get around the Service&apos;s sending caps, bounce limits or approval steps.</li>
        </ul>
        <p>We may pause campaigns or suspend accounts that break these rules.</p>
      </Section>

      <Section title="Your content">
        <p>
          You own your lists, templates and email. You give us permission to store and process them only as needed to
          run the Service for you.
        </p>
      </Section>

      <Section title="Third party services">
        <p>
          The Service relies on Google (Gmail) and Anthropic (Claude) and is subject to their availability. Your use of
          Gmail is also governed by Google&apos;s terms. b2alpha is not affiliated with or endorsed by Google.
        </p>
      </Section>

      <Section title="Disclaimers">
        <p>
          The Service is provided &quot;as is&quot; without warranties of any kind. We do not promise it will be
          uninterrupted or error free, or that any email will be delivered or answered. Drafted replies are suggestions
          and you are responsible for what you approve.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p>
          To the fullest extent the law allows, b2alpha is not liable for indirect, incidental or consequential damages,
          including lost profits, lost data or harm to sender reputation. Our total liability for any claim is limited to
          the greater of what you paid us in the 12 months before the claim or $100.
        </p>
      </Section>

      <Section title="Ending use">
        <p>
          You can stop using the Service at any time. We may suspend or end access if you break these terms. When access
          ends we revoke stored Gmail tokens, and you can ask us to delete your data as the Privacy Policy describes.
        </p>
      </Section>

      <Section title="Governing law">
        <p>
          These terms are governed by the laws of the State of Delaware, United States, and disputes will be resolved in
          its courts.
        </p>
      </Section>
    </LegalPage>
  );
}
