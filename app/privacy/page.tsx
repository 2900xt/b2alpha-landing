import { LegalPage, Section, linkClass } from "@/components/legal";

export const metadata = { title: "Privacy Policy | b2alpha" };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 1, 2026">
      <Section title="Overview">
        <p>
          b2alpha (&quot;we&quot;, &quot;us&quot;) is an outbound email tool. It sends personalized email campaigns from a
          user&apos;s own Gmail account, follows up in the same thread, and tracks replies and bounces. This policy
          explains what data b2alpha collects, including data from Google APIs, how we use it, who we share it with, and
          how you can have it deleted.
        </p>
      </Section>

      <Section title="Information we collect">
        <p>
          <strong>Sign in.</strong> When you sign in to the b2alpha dashboard with Google, we receive your email address
          to confirm who you are and whether you have access. We request only the <code>openid</code> and{" "}
          <code>email</code> scopes for this.
        </p>
        <p>
          <strong>Gmail data.</strong> When you connect an inbox, you grant b2alpha these Gmail API scopes:
        </p>
        <ul>
          <li>
            <code>https://www.googleapis.com/auth/gmail.send</code>: to send campaign emails, follow ups, and replies
            you approve, from your address.
          </li>
          <li>
            <code>https://www.googleapis.com/auth/gmail.readonly</code>: to find replies and bounces in threads with
            the people you are emailing through b2alpha.
          </li>
        </ul>
        <p>
          With the read permission, b2alpha searches only for mail to or from known prospects: people in your campaigns
          and lists you have added. For those messages it fetches the headers and a short snippet, the full text of a
          reply from a prospect, and bounce reports that say which address failed. Other mail in your inbox is never
          fetched.
        </p>
        <p>
          <strong>Campaign data.</strong> The recipient lists, templates and settings you upload.
        </p>
        <p>
          <strong>Contact form.</strong> If you write to us through this website, your name, email address and message.
        </p>
      </Section>

      <Section title="How we use Google user data">
        <p>We use Google user data only to provide the features you see in b2alpha:</p>
        <ul>
          <li>Sending the campaign emails and follow ups you set up, and replies you approve.</li>
          <li>Detecting replies and bounces, so follow ups stop and your campaign numbers are accurate.</li>
          <li>Drafting an answer to a prospect&apos;s reply for a person on your team to review.</li>
          <li>Forwarding a prospect&apos;s reply to the teammates you choose.</li>
          <li>Adding people who replied, unsubscribed or bounced to your do not contact list.</li>
        </ul>
      </Section>

      <Section id="limited-use" title="Limited Use disclosure">
        <p>
          b2alpha&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            className={linkClass}
            target="_blank"
            rel="noopener noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. In particular:
        </p>
        <ul>
          <li>We use Google user data only to provide and improve the user facing features described above.</li>
          <li>We do not sell Google user data, and we do not use or transfer it for advertising.</li>
          <li>We do not use it to determine credit worthiness or for lending.</li>
          <li>
            We do not use Google user data to develop, improve or train generalized AI or machine learning models.
          </li>
          <li>
            We transfer it to others only as needed to provide these features, to comply with law, or as part of a
            merger or acquisition with notice to you.
          </li>
          <li>
            Nobody reads your Gmail data except: you and the teammates you add, who see your prospects&apos; replies in
            the dashboard because that is the feature; someone you give explicit permission to look at specific
            messages; or where needed for security or to comply with law.
          </li>
        </ul>
      </Section>

      <Section title="What we store">
        <ul>
          <li>
            For each message with a prospect: the date, direction, which inbox, the prospect&apos;s address, the
            subject, Gmail message and thread IDs, and up to 200 characters of the prospect&apos;s message.
          </li>
          <li>
            The full text of a prospect&apos;s reply, kept only until the drafted answer is sent or discarded.
          </li>
          <li>A record of each campaign send, reply and bounce, used for your reports.</li>
          <li>
            Your Gmail access token, on our server with file permissions that only the b2alpha service can read. We
            never put it in logs or share it.
          </li>
        </ul>
      </Section>

      <Section title="Who we share data with">
        <p>We never sell personal data. We share it only in these cases:</p>
        <ul>
          <li>
            <strong>AI drafting.</strong> To draft an answer, the text of a prospect&apos;s reply is sent to Anthropic&apos;s
            Claude API. Anthropic processes it to return the draft and does not use it to train its models.
          </li>
          <li>
            <strong>Your team.</strong> Replies are forwarded to the teammates on your account who you choose.
          </li>
          <li>
            <strong>Infrastructure providers</strong> that host our service, under confidentiality obligations.
          </li>
          <li>
            <strong>Legal requirements</strong>, where we must comply with applicable law or valid legal process.
          </li>
        </ul>
      </Section>

      <Section title="Retention and deletion">
        <p>
          You can disconnect an inbox at any time from the dashboard. We then delete its access token and revoke it with
          Google. You can also remove b2alpha&apos;s access yourself at{" "}
          <a href="https://myaccount.google.com/permissions" className={linkClass} target="_blank" rel="noopener noreferrer">
            myaccount.google.com/permissions
          </a>
          .
        </p>
        <p>
          Records of past sends and replies are kept as your campaign history until you ask us to delete them. To delete
          your data, email{" "}
          <a href="mailto:privacy@b2alpha.io" className={linkClass}>
            privacy@b2alpha.io
          </a>{" "}
          from the address you use with b2alpha and we will delete it within 30 days.
        </p>
      </Section>

      <Section title="Security">
        <p>
          Data travels over TLS. Access tokens and campaign records are kept on servers that only b2alpha&apos;s
          service and its operators can access, and dashboard access requires Google sign in by an approved address.
          No system is perfectly secure. If a breach affects your data we will tell you promptly.
        </p>
      </Section>

      <Section title="Cookies">
        <p>
          The dashboard uses one session cookie to keep you signed in. We do not use advertising or third party tracking
          cookies.
        </p>
      </Section>

      <Section title="Children">
        <p>b2alpha is a business tool and is not meant for anyone under 18.</p>
      </Section>

      <Section title="Changes">
        <p>
          If we change this policy we will post the new version here with a new date. If a change affects how we use
          Google user data, we will ask for your consent first.
        </p>
      </Section>
    </LegalPage>
  );
}
