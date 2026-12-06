import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { PageHeader } from '../components/PageHeader';

export function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        kicker="Data Handling & Transparency"
        title="Privacy Policy"
        description="How this corporate website demonstration handles voluntary project enquiry inputs and local browser storage."
        currentPageLabel="Privacy Policy"
      />

      <section className="bg-[#F7F5F0] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-[#212825]/15 p-6 sm:p-10 space-y-6 text-sm sm:text-base text-[#212825]/85 leading-relaxed">
          <div>
            <h2 className="font-[Montserrat] text-xl font-bold text-[#212825]">
              1. Purpose of This Website
            </h2>
            <p className="mt-2">
              This website is a personalized corporate website demonstration created by {COMPANY_CONFIG.developerName} for {COMPANY_CONFIG.companyName} ({COMPANY_CONFIG.listedAddress}, {COMPANY_CONFIG.location}).
            </p>
          </div>

          <div>
            <h2 className="font-[Montserrat] text-xl font-bold text-[#212825]">
              2. No Server-Side Storage of Personal Information
            </h2>
            <p className="mt-2">
              In its demonstration configuration, this website does not transmit, store, or process your quotation, diaspora, or contact form inputs in any remote database or third-party analytics system. Form inputs stay strictly within your active browser session so you can review, copy, or preview an enquiry message.
            </p>
          </div>

          <div>
            <h2 className="font-[Montserrat] text-xl font-bold text-[#212825]">
              3. Local Browser Storage (Project Readiness Checklist)
            </h2>
            <p className="mt-2">
              The interactive Project Readiness Assessment stores only non-sensitive checkbox state (which preparation milestones you have ticked) inside your browser&apos;s <code className="px-1.5 py-0.5 bg-[#F7F5F0] text-xs">localStorage</code> so your progress is preserved while navigating pages. No names, phone numbers, or financial details are written to browser storage. You can clear this state anytime using the checklist&apos;s Reset button.
            </p>
          </div>

          <div>
            <h2 className="font-[Montserrat] text-xl font-bold text-[#212825]">
              4. External Links &amp; WhatsApp Channel
            </h2>
            <p className="mt-2">
              Clicking external links—such as telephone dialers, Google Maps area searches, GhanaYello directory references, or{' '}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#C76B39] hover:underline"
              >
                WhatsApp
              </a>{' '}
              links—leaves this site and is governed by the privacy terms of those respective services. Form submissions never transmit automatically; tapping a WhatsApp option opens WhatsApp only when you choose to initiate the chat.
            </p>
          </div>

          <div>
            <h2 className="font-[Montserrat] text-xl font-bold text-[#212825]">
              5. Contact Details
            </h2>
            <p className="mt-2">
              For enquiries regarding {COMPANY_CONFIG.companyName}, please call{' '}
              <a href={COMPANY_CONFIG.telephoneHref} className="font-semibold text-[#C76B39] hover:underline">
                {COMPANY_CONFIG.telephoneDisplay}
              </a>
              , reach us on{' '}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#C76B39] hover:underline"
              >
                WhatsApp
              </a>
              , or write to {COMPANY_CONFIG.listedAddress}, {COMPANY_CONFIG.postalAddress}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
