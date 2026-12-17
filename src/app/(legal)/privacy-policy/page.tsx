import { SectionHeader } from "@/components/features/section/components/header.section";
import {
  Section,
  SectionContent,
  SectionTitle,
} from "@/components/features/section/index.section";

const CONTACT = {
  entityName: "The Mark Media",
  website: "https://themarkmedia.com",
  grievanceOfficer: "+91 (832)-907-4826 / Bhawana Tiwary",
  email: "grievance@themarkmedia.com",
  phone: "+91 (832)-907-4826",
  address: "A-302, Akshay towers (Wakad), Pune, Maharashtra, 411056, India",
  lastUpdated: "17 December 2026",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Section>
        <SectionHeader>
          <SectionTitle className={"max-sm:text-xl"}>
            Privacy Policy
          </SectionTitle>
        </SectionHeader>
        <SectionContent className={""}>
          <div className="space-y-8 text-sm leading-7 opacity-90 md:text-base text-justify">
            <p className="text-sm opacity-70">
              Last updated: {CONTACT.lastUpdated}
            </p>

            <p>
              This Privacy Policy describes how{" "}
              <strong>{CONTACT.entityName}</strong> (&ldquo;we,&rdquo;
              &ldquo;us,&rdquo; or &ldquo;our&rdquo;), operating{" "}
              <a
                href={CONTACT.website}
                className="underline underline-offset-4"
              >
                {CONTACT.website}
              </a>
              , collects, uses, stores, discloses, and protects your personal
              data when you visit our website, interact with our advertisements
              on platforms such as Meta (Facebook and Instagram) and Google,
              submit inquiries or lead forms, or participate in our brand and
              creator collaboration campaigns.
            </p>
            <p>
              By accessing our website, submitting any form (including Meta Lead
              Ads, Google Lead Form Extensions, or website contact forms), or
              communicating with us, you acknowledge that you have read and
              understood this Privacy Policy and consent to the processing of
              your personal data in accordance with applicable laws, including
              India&rsquo;s{" "}
              <strong>
                Digital Personal Data Protection Act, 2023 (DPDP Act)
              </strong>{" "}
              and the <strong>Information Technology Act, 2000</strong>{" "}
              (together with the rules framed thereunder).
            </p>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                1. Information We Collect
              </h2>
              <p>
                Depending on how you interact with us, we may collect the
                following categories of personal and technical data:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Identity &amp; Contact Information:</strong> Full
                  name, email address, telephone/WhatsApp number, gender, city,
                  state, and business/company name.
                </li>
                <li>
                  <strong>Creator &amp; Campaign Submission Data:</strong>{" "}
                  Social media handles and profile links (e.g., Instagram,
                  YouTube, Facebook), follower counts, content niche, engagement
                  details, portfolio or branded reel links, and commercial rates
                  submitted through our creator onboarding or Meta/Google lead
                  forms.
                </li>
                <li>
                  <strong>Client &amp; Business Inquiry Data:</strong> Project
                  requirements, marketing budgets, campaign goals, and
                  communication history when you inquire about our agency
                  services.
                </li>
                <li>
                  <strong>Advertising, Analytics &amp; Technical Data:</strong>{" "}
                  IP address, browser type and version, device identifiers,
                  operating system, referring URLs, pages visited, timestamps,
                  ad click identifiers (such as Google&rsquo;s GCLID or
                  Meta&rsquo;s FBCLID), and conversion events collected via
                  cookies, pixels, tags, and similar tracking technologies.
                </li>
                <li>
                  <strong>Communications:</strong> Records of correspondence
                  conducted via email, phone, WhatsApp, or social media direct
                  messages.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                2. How We Collect Information
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Directly from You:</strong> When you fill out forms on
                  our website, respond to Meta (Instagram/Facebook) Lead Ads,
                  Google Lead Forms, or message us on WhatsApp or email.
                </li>
                <li>
                  <strong>Automated Technologies:</strong> When you browse our
                  website, we and our third-party advertising/analytics partners
                  may automatically collect device and interaction data through
                  cookies, web beacons, pixels (e.g., Meta Pixel), and
                  server-side integrations (e.g., Meta Conversions API).
                </li>
                <li>
                  <strong>Third-Party Platforms:</strong> From advertising
                  platforms, analytics providers, and publicly accessible
                  creator profiles where permitted by platform terms and
                  applicable law.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                3. Purpose &amp; Legal Basis for Processing
              </h2>
              <p>
                We process your personal data based on your explicit consent, to
                fulfill a contract or pre-contractual request, for legitimate
                business interests (where permitted), or to comply with legal
                obligations. Specifically, we use your data to:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Evaluate creator suitability and manage shortlisting for brand
                  collaboration campaigns.
                </li>
                <li>
                  Contact selected creators and prospective clients via phone,
                  WhatsApp, or email regarding campaign briefs, onboarding,
                  deliverables, and inquiries.
                </li>
                <li>
                  Deliver, measure, optimize, and report on the performance of
                  our digital marketing and advertising campaigns across Meta
                  Ads and Google Ads.
                </li>
                <li>
                  Build custom audiences, lookalike audiences, and remarketing
                  lists in accordance with platform policies and applicable law.
                </li>
                <li>
                  Maintain internal records, prevent fraud or misuse, resolve
                  disputes, and comply with statutory, tax, and regulatory
                  requirements.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                4. Cookies, Meta Ads &amp; Google Ads Disclosures
              </h2>
              <p>
                We use cookies and similar tracking technologies to operate our
                website, analyze traffic, and serve relevant advertisements.
                Third-party vendors, including <strong>Google</strong> and{" "}
                <strong>Meta Platforms, Inc.</strong>, use cookies, pixels, and
                device identifiers to serve ads based on your prior visits to
                our website or interactions with our ads.
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>
                    Meta Technologies (Meta Pixel &amp; Conversions API):
                  </strong>{" "}
                  We may use Meta Pixel and/or Conversions API to measure ad
                  effectiveness, track conversions from Facebook and Instagram
                  ads, and deliver targeted advertising. Information collected
                  is processed by Meta in accordance with{" "}
                  <a
                    href="https://www.facebook.com/privacy/policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                  >
                    Meta&rsquo;s Privacy Policy
                  </a>
                  . You can manage your Meta ad preferences via your Facebook or
                  Instagram account settings.
                </li>
                <li>
                  <strong>Google Ads &amp; Google Analytics:</strong> We may use
                  Google Ads (including conversion tracking, remarketing, and
                  enhanced conversions) and Google Analytics to understand
                  website usage and optimize ad delivery. Google&rsquo;s use of
                  data is governed by{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                  >
                    Google&rsquo;s Privacy Policy
                  </a>
                  .
                </li>
                <li>
                  <strong>Opting Out:</strong> You can control or disable
                  cookies through your browser settings. You may also opt out of
                  personalized Google advertising via{" "}
                  <a
                    href="https://adssettings.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                  >
                    Google Ads Settings
                  </a>{" "}
                  or opt out of interest-based advertising more broadly through
                  the{" "}
                  <a
                    href="https://optout.networkadvertising.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                  >
                    Network Advertising Initiative
                  </a>
                  . Please note that disabling cookies may affect certain
                  features of our website.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                5. Disclosure &amp; Sharing of Personal Data
              </h2>
              <p>
                We <strong>do not sell, rent, or trade</strong> your personal
                data to third parties. We may disclose personal data strictly on
                a need-to-know basis to:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Brand Partners &amp; Clients:</strong> Solely for the
                  purpose of evaluating, selecting, and executing creator
                  collaboration campaigns for which you have applied or
                  expressed interest.
                </li>
                <li>
                  <strong>Service Providers &amp; Software Tools:</strong>{" "}
                  Third-party processors that assist us in running our
                  operations and campaigns, such as Meta Platforms, Google
                  Workspace (including Google Sheets and Google Drive), CRM
                  systems, analytics providers, and web hosting services, bound
                  by confidentiality and data protection obligations.
                </li>
                <li>
                  <strong>Legal &amp; Regulatory Authorities:</strong> Where
                  disclosure is required by applicable law, court order, or
                  governmental request, or to protect our legal rights,
                  property, or safety.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">6. Data Retention</h2>
              <p>
                We retain personal data only for as long as necessary to fulfill
                the purposes for which it was collected, including campaign
                evaluation, reporting, client delivery, and legal compliance:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Creator Campaign &amp; Lead Data:</strong> Retained
                  for up to <strong>12 months</strong> following the conclusion
                  of the relevant campaign or your last interaction with us,
                  after which it is securely deleted or anonymized.
                </li>
                <li>
                  <strong>Analytics &amp; Advertising Data:</strong> Retained in
                  accordance with the default retention settings of the
                  respective platforms (e.g., Google Analytics, Meta Ads
                  Manager).
                </li>
                <li>
                  <strong>Statutory Records:</strong> Where retention is
                  required under Indian tax, accounting, or contractual laws,
                  records are kept for the legally mandated duration.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">7. Data Security</h2>
              <p>
                We implement reasonable technical and organizational security
                measures—including restricted access controls, encrypted
                connections (HTTPS/TLS), and vetted cloud storage platforms—to
                protect your personal data against unauthorized access,
                alteration, disclosure, or destruction. However, no method of
                electronic transmission or storage is entirely infallible, and
                we cannot guarantee absolute security.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                8. International Data Transfers
              </h2>
              <p>
                Because we utilize global platforms such as Google and Meta,
                your personal data may be processed and stored on servers
                located outside India. Where such transfers occur, we take
                reasonable steps to ensure they comply with applicable
                provisions of the DPDP Act and are safeguarded by appropriate
                contractual and technical protections.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                9. Your Rights (Under India&rsquo;s DPDP Act, 2023)
              </h2>
              <p>
                Subject to applicable law, as a Data Principal you have the
                following rights:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Right to Access:</strong> Request a summary of the
                  personal data we hold about you and how it is being processed.
                </li>
                <li>
                  <strong>Right to Correction &amp; Erasure:</strong> Request
                  correction of inaccurate or incomplete data, updating of
                  outdated data, or deletion of personal data no longer
                  necessary for the purpose collected.
                </li>
                <li>
                  <strong>Right to Withdraw Consent:</strong> Withdraw your
                  consent to data processing at any time, without affecting the
                  lawfulness of processing carried out prior to withdrawal.
                </li>
                <li>
                  <strong>Right to Grievance Redressal:</strong> Raise a
                  complaint or concern regarding our handling of your personal
                  data with our Grievance Officer listed below.
                </li>
                <li>
                  <strong>Right to Nominate:</strong> Nominate another
                  individual to exercise your rights in the event of your death
                  or incapacity, in accordance with the DPDP Act.
                </li>
              </ul>
              <p>
                To exercise any of these rights, please email us at{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="underline underline-offset-4"
                >
                  {CONTACT.email}
                </a>
                . We will verify your identity and respond within a reasonable
                timeframe as prescribed by law.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                10. Children&rsquo;s Privacy
              </h2>
              <p>
                Our website, advertising campaigns, and creator programs are not
                intended for individuals under the age of <strong>18</strong>.
                We do not knowingly collect personal data from minors without
                verifiable parental or legal guardian consent. If you believe a
                minor has provided personal data to us, please contact us so we
                can promptly delete it.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">11. Third-Party Links</h2>
              <p>
                Our website or campaign materials may contain links to
                third-party websites or platforms (such as Instagram, Facebook,
                YouTube, or brand partner sites). We are not responsible for the
                privacy practices or content of external websites and encourage
                you to review their respective privacy policies.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                12. Changes to This Privacy Policy
              </h2>
              <p>
                We reserve the right to update or modify this Privacy Policy at
                any time to reflect changes in our practices, technology, or
                legal obligations. The revised policy will be posted on this
                page with an updated &ldquo;Last updated&rdquo; date. Your
                continued use of our website or submission of forms after
                changes are posted constitutes acceptance of the updated policy.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                13. Contact &amp; Grievance Redressal
              </h2>
              <p>
                If you have any questions, requests, or grievances regarding
                this Privacy Policy or the processing of your personal data,
                please contact our Grievance Officer:
              </p>
              <address className="not-italic leading-7">
                <strong>{CONTACT.entityName}</strong>
                <br />
                Attn: {CONTACT.grievanceOfficer}
                <br />
                Email:{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="underline underline-offset-4"
                >
                  {CONTACT.email}
                </a>
                <br />
                Phone: {CONTACT.phone}
                <br />
                Address: {CONTACT.address}
              </address>
            </div>
          </div>
        </SectionContent>
      </Section>
    </>
  );
}
