import {
  Section,
  SectionContent,
  SectionHeader,
  SectionTitle,
} from "@/components/features/section/index.section";

const CONTACT = {
  entityName: "The Mark Media",
  website: "https://themarkmedia.com",
  contactName: "Bhawana Tiwary",
  email: "[bhawanatiwary@themarkmedia.com]",
  phone: "+91 (832)-907-4826",
  address: "A-302, Akshay towers (Wakad), Pune, Maharashtra, 411056, India",
  jurisdiction: "[Pune, Maharashtra, India]",
  lastUpdated: "17 December 2026",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <Section>
        <SectionHeader className="">
          <SectionTitle className={"max-sm:text-xl"}>
            Terms and Conditions
          </SectionTitle>
        </SectionHeader>
        <SectionContent className={""}>
          <div className="space-y-8 text-sm leading-7 opacity-90 md:text-base text-justify">
            <p className="text-sm opacity-70">
              Last updated: {CONTACT.lastUpdated}
            </p>

            <p>
              Welcome to <strong>{CONTACT.entityName}</strong>{" "}
              (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). These
              Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to
              and use of{" "}
              <a
                href={CONTACT.website}
                className="underline underline-offset-4"
              >
                {CONTACT.website}
              </a>
              , as well as any digital marketing, paid advertising, social
              media, content production, or creator collaboration services
              provided by us.
            </p>
            <p>
              By accessing our website, submitting an inquiry or creator
              application form (including via Meta Ads, Google Ads, or
              WhatsApp), or engaging our agency services, you agree to be
              legally bound by these Terms. If you do not agree, please
              discontinue use of our website and services immediately.
            </p>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">1. Scope of Services</h2>
              <p>
                {CONTACT.entityName} is a marketing and media agency providing
                services that may include, without limitation:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Paid media planning, setup, and management across platforms
                  such as Meta (Facebook/Instagram) and Google Ads.
                </li>
                <li>
                  Influencer and creator sourcing, matchmaking, briefing, and
                  campaign coordination.
                </li>
                <li>
                  Social media management, creative direction, video/reel
                  production, and digital strategy.
                </li>
                <li>
                  Lead generation campaigns, landing page consulting, and
                  performance reporting.
                </li>
              </ul>
              <p>
                Specific deliverables, timelines, ad budgets, and fees for
                client engagements are governed by a separate Statement of Work
                (SOW), proposal, or Master Services Agreement
                (&ldquo;MSA&rdquo;). In the event of a conflict, the signed SOW
                or MSA will prevail over these general Terms.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                2. Creator &amp; Influencer Collaborations
              </h2>
              <p>
                If you submit your profile through our website or Meta/Google
                lead forms to participate in a creator or brand collaboration
                campaign:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>No Guarantee of Selection:</strong> Submitting an
                  application does not guarantee selection, shortlisting, or
                  paid engagement for any campaign. Final selections are made at
                  the discretion of {CONTACT.entityName} and the respective
                  brand partner.
                </li>
                <li>
                  <strong>Accuracy of Information:</strong> You represent that
                  your submitted follower counts, niche, portfolio links, and
                  personal details are accurate and not inflated through bots,
                  fake engagement, or misleading practices.
                </li>
                <li>
                  <strong>Content &amp; Advertising Compliance:</strong>{" "}
                  Selected creators must follow campaign briefs, adhere to
                  agreed posting timelines, and comply with applicable
                  advertising disclosure rules (including India&rsquo;s{" "}
                  <strong>ASCI Guidelines for Influencer Advertising</strong>)
                  by clearly disclosing paid or gifted partnerships.
                </li>
                <li>
                  <strong>Usage Rights:</strong> Unless otherwise stated in a
                  campaign agreement, usage rights for creator deliverables
                  (such as whitelisting, paid ad amplification, or repurposing)
                  will be defined in writing prior to campaign launch.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                3. Client Obligations &amp; Approvals
              </h2>
              <p>
                For brands and businesses engaging {CONTACT.entityName},
                successful campaign execution depends on timely cooperation.
                Clients agree to:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Provide accurate brand assets, product details, access
                  permissions (e.g., Meta Business Manager, Google Ads
                  accounts), and approvals within agreed timelines.
                </li>
                <li>
                  Ensure that all claims, offers, pricing, trademarks, and
                  materials supplied to us comply with applicable laws and do
                  not infringe third-party rights.
                </li>
                <li>
                  Designate an authorized point of contact to review and approve
                  ad creatives, scripts, and campaign deliverables. Delays in
                  client feedback may shift delivery schedules without liability
                  to {CONTACT.entityName}.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                4. Fees, Ad Spend &amp; Payment Terms
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Agency Fees vs. Media Spend:</strong> Unless expressly
                  bundled in a written agreement, our agency management fees are
                  strictly separate from third-party advertising spend paid
                  directly to platforms such as Meta or Google.
                </li>
                <li>
                  <strong>Invoicing &amp; Taxes:</strong> All fees are exclusive
                  of applicable taxes (including GST), which will be charged as
                  required by Indian law. Invoices are payable within the
                  timeframe stated on the invoice or proposal.
                </li>
                <li>
                  <strong>Late Payments &amp; Suspension:</strong> Overdue
                  balances may result in the temporary suspension of campaigns,
                  deliverables, or account management until cleared.
                </li>
                <li>
                  <strong>Refunds:</strong> Agency retainers, setup fees,
                  strategy work, and media spend already disbursed to
                  third-party platforms are non-refundable once work has
                  commenced or campaigns have launched, unless otherwise
                  specified in writing.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                5. Third-Party Platforms &amp; Disclaimers
              </h2>
              <p>
                Our campaigns rely on third-party platforms including Meta
                (Instagram/Facebook), Google, YouTube, and WhatsApp. We do not
                own, operate, or control these platforms and are not liable for:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Ad rejections, account restrictions, shadowbans, or
                  suspensions imposed by a platform&rsquo;s automated systems or
                  policy reviews.
                </li>
                <li>
                  Platform outages, API changes, algorithm shifts, or
                  fluctuations in CPM/CPC/CPA costs.
                </li>
                <li>
                  Changes to third-party privacy policies, tracking restrictions
                  (such as cookie deprecation or OS-level tracking limits), or
                  terms of service.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                6. No Guarantee of Marketing Results
              </h2>
              <p>
                While {CONTACT.entityName} applies industry best practices and
                data-driven optimization, digital marketing outcomes depend on
                many external factors beyond our control (including market
                demand, product-market fit, pricing, competition, and sales
                follow-up). Accordingly, we do not guarantee specific outcomes
                such as viral reach, exact follower growth, fixed return on ad
                spend (ROAS), lead quality, or revenue figures.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                7. Intellectual Property Rights
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Website Content:</strong> All text, branding, logos,
                  graphics, and layout elements on this website are the
                  intellectual property of {CONTACT.entityName} or its licensors
                  and may not be copied, reproduced, or exploited without prior
                  written consent.
                </li>
                <li>
                  <strong>Client Deliverables:</strong> Upon receipt of full
                  payment for the applicable project or retainer period,
                  ownership of final approved deliverables created specifically
                  for a client transfers to the client as outlined in the SOW.
                  Raw working files, proprietary templates, internal processes,
                  and pre-existing agency IP remain the property of{" "}
                  {CONTACT.entityName} unless separately licensed.
                </li>
                <li>
                  <strong>Portfolio &amp; Case Studies:</strong> Unless
                  restricted by a signed non-disclosure agreement (NDA),{" "}
                  {CONTACT.entityName} reserves the right to display completed
                  non-confidential work, client logos, and campaign results in
                  our portfolio, website, pitch decks, and social media
                  channels.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">8. Confidentiality</h2>
              <p>
                Both parties agree to keep confidential any non-public business,
                financial, strategic, pricing, audience, or campaign information
                disclosed during the course of an engagement, and to use such
                information solely for performing the agreed services. This
                obligation survives termination of the relationship, except
                where disclosure is required by law.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                9. Prohibited Use of Website
              </h2>
              <p>You agree not to use our website or forms to:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Submit false, fraudulent, defamatory, or unlawful information,
                  or impersonate any person or brand.
                </li>
                <li>
                  Scrape, copy, disrupt, or attempt unauthorized access to our
                  website, servers, or connected marketing systems.
                </li>
                <li>Upload or transmit malware, spam, or harmful code.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                10. Limitation of Liability &amp; Indemnification
              </h2>
              <p>
                To the maximum extent permitted by applicable law,{" "}
                {CONTACT.entityName} shall not be liable for any indirect,
                incidental, consequential, special, or punitive damages,
                including loss of profits, revenue, data, or business
                opportunities arising from your use of our website or services.
              </p>
              <p>
                Our total aggregate liability for any claim arising out of or
                relating to a paid service engagement shall not exceed the total
                agency fees actually paid by the client to {CONTACT.entityName}{" "}
                for the specific service during the{" "}
                <strong>three (3) months</strong> preceding the event giving
                rise to the claim.
              </p>
              <p>
                You agree to indemnify and hold harmless {CONTACT.entityName},
                its directors, employees, and contractors from any claims,
                damages, losses, or legal expenses arising from your breach of
                these Terms, your violation of applicable laws, or third-party
                claims related to content, products, or claims you provided to
                us.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">11. Termination</h2>
              <p>
                We reserve the right to restrict or terminate access to our
                website or cancel a campaign engagement if you breach these
                Terms, engage in abusive or unlawful conduct, or fail to meet
                payment obligations. Ongoing client engagements may be
                terminated in accordance with the notice period specified in the
                applicable SOW or MSA. Fees earned for work performed prior to
                the effective date of termination remain payable.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                12. Governing Law &amp; Dispute Resolution
              </h2>
              <p>
                These Terms shall be governed by and construed in accordance
                with the laws of <strong>India</strong>. Any disputes arising
                out of or in connection with these Terms shall be subject to the
                exclusive jurisdiction of the competent courts located in{" "}
                <strong>{CONTACT.jurisdiction}</strong>.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                13. Changes to These Terms
              </h2>
              <p>
                We may update these Terms from time to time to reflect changes
                in our services, business operations, or legal requirements.
                Updated Terms will be posted on this page with a revised
                &ldquo;Last updated&rdquo; date. Continued use of our website or
                services after updates are posted constitutes acceptance of the
                revised Terms.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">14. Contact Information</h2>
              <p>
                If you have questions regarding these Terms and Conditions,
                please reach out to us:
              </p>
              <address className="not-italic leading-7">
                <strong>{CONTACT.entityName}</strong>
                <br />
                Attn: {CONTACT.contactName}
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
