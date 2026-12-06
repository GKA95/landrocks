import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  MessageSquare,
} from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';
import { useWhatsApp } from '../context/WhatsAppContext';
import { PageHeader } from '../components/PageHeader';

const QUOTE_PROJECT_TYPES = [
  'Residential construction',
  'Commercial construction',
  'Civil infrastructure',
  'Site preparation',
  'Foundation works',
  'Drainage works',
  'Road construction',
  'Property development',
  'Renovation',
  'Other',
] as const;

const PROJECT_STAGES = [
  'Exploring feasibility / land search',
  'Land acquired — planning drawings',
  'Architectural & structural drawings ready',
  'Permits approved / ready to mobilize',
  'Ongoing structure requiring continuation or renovation',
];

interface QuoteFormState {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  location: string;
  projectType: string;
  propertySize: string;
  currentStage: string;
  estimatedBudgetGhs: string;
  preferredStartDate: string;
  projectDescription: string;
  additionalRequirements: string;
  consentToContact: boolean;
}

export function QuotationPage() {
  const { queryParams, attachedChecklistSummary, setAttachedChecklistSummary } = useRouter();
  const { openWhatsAppEnquiry } = useWhatsApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [stepError, setStepError] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const initialTypeParam = queryParams.get('type');
  const resolvedInitialType =
    initialTypeParam &&
    QUOTE_PROJECT_TYPES.some((t) => t.toLowerCase() === initialTypeParam.toLowerCase())
      ? QUOTE_PROJECT_TYPES.find((t) => t.toLowerCase() === initialTypeParam.toLowerCase())!
      : 'Residential construction';

  const [form, setForm] = useState<QuoteFormState>({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    location: '',
    projectType: resolvedInitialType,
    propertySize: '',
    currentStage: PROJECT_STAGES[1],
    estimatedBudgetGhs: '',
    preferredStartDate: '',
    projectDescription: '',
    additionalRequirements: attachedChecklistSummary || '',
    consentToContact: false,
  });

  useEffect(() => {
    if (attachedChecklistSummary && !form.additionalRequirements.includes('Project Readiness Checklist')) {
      setForm((prev) => ({
        ...prev,
        additionalRequirements: prev.additionalRequirements
          ? `${prev.additionalRequirements}\n\n${attachedChecklistSummary}`
          : attachedChecklistSummary,
      }));
    }
  }, [attachedChecklistSummary, form.additionalRequirements]);

  const updateField = <K extends keyof QuoteFormState>(key: K, value: QuoteFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setStepError('');
  };

  const validateStep1 = () => {
    if (!form.projectType) {
      setStepError('Please select a project type.');
      return false;
    }
    if (!form.location.trim()) {
      setStepError('Please enter the project location (e.g., Oyarifa East, Accra).');
      return false;
    }
    if (!form.currentStage) {
      setStepError('Please select your current project stage.');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!form.preferredStartDate) {
      setStepError('Please choose your preferred project starting date.');
      return false;
    }
    if (form.projectDescription.trim().length < 15) {
      setStepError('Please provide a brief project description (at least 15 characters).');
      return false;
    }
    return true;
  };

  const validateStep3 = () => {
    if (!form.fullName.trim()) {
      setStepError('Please enter your full name.');
      return false;
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      setStepError('Please enter a valid telephone or WhatsApp number.');
      return false;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStepError('Please enter a valid email address or leave the optional field blank.');
      return false;
    }
    if (!form.consentToContact) {
      setStepError('Please confirm consent to be contacted regarding this project enquiry.');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
    else if (step === 3 && validateStep3()) setStep(4);
  };

  const formattedEnquiryText = [
    `PROJECT QUOTATION ENQUIRY — ${COMPANY_CONFIG.brandName}`,
    `----------------------------------------`,
    `Full Name: ${form.fullName.trim()}`,
    `Company Name: ${form.companyName.trim() || 'Individual / Not provided'}`,
    `Telephone / WhatsApp: ${form.phone.trim()}`,
    `Email Address: ${form.email.trim() || 'Not provided'}`,
    `Project Type: ${form.projectType}`,
    `Project Location: ${form.location.trim()}`,
    `Estimated Land / Property Size: ${form.propertySize.trim() || 'Not provided'}`,
    `Current Project Stage: ${form.currentStage}`,
    `Estimated Budget (GHS): ${form.estimatedBudgetGhs.trim() ? `GHS ${form.estimatedBudgetGhs.trim()}` : 'To be discussed'}`,
    `Preferred Start Date: ${form.preferredStartDate}`,
    `Consent to Contact: Yes`,
    ``,
    `Project Description:`,
    form.projectDescription.trim(),
    form.additionalRequirements.trim()
      ? `\nAdditional Requirements / Checklist:\n${form.additionalRequirements.trim()}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedEnquiryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <div>
      <PageHeader
        kicker="Structured Project Intake"
        title="Request a Quotation"
        description="Complete our four-step enquiry builder to organize your construction scope, location, and readiness summary for Landrocks."
        currentPageLabel="Request a Quotation"
      />

      <section className="bg-[#F7F5F0] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Honest Demonstration Mode Notice */}
          <div className="flex items-start gap-3 bg-white border border-[#D6BE9C] p-4 mb-8 text-xs sm:text-sm text-[#212825]">
            <Info className="w-5 h-5 text-[#C76B39] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">
                Structured Enquiry Builder
              </p>
              <p className="mt-1 text-xs text-[#212825]/80 leading-relaxed">
                This quotation builder formats a complete enquiry summary without calculating speculative online prices or storing personal data in an external database. You can copy your enquiry or tap{' '}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#C76B39] underline"
                >
                  WhatsApp
                </a>{' '}
                directly when ready.
              </p>
            </div>
          </div>

          {/* Stepper Indicator */}
          <div className="grid grid-cols-4 gap-2 mb-8" aria-label="Quotation form progress">
            {[
              { num: 1, label: 'Scope & Site' },
              { num: 2, label: 'Brief & Timing' },
              { num: 3, label: 'Contact Info' },
              { num: 4, label: 'Summary' },
            ].map((item) => {
              const isActive = step === item.num;
              const isCompleted = step > item.num;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    if (item.num < step) setStep(item.num as 1 | 2 | 3 | 4);
                  }}
                  disabled={item.num > step}
                  className={`p-3 text-left border transition-colors ${
                    isActive
                      ? 'bg-[#212825] text-white border-[#212825]'
                      : isCompleted
                      ? 'bg-white text-[#212825] border-[#C76B39] cursor-pointer'
                      : 'bg-white/60 text-[#212825]/45 border-[#212825]/10 cursor-not-allowed'
                  }`}
                >
                  <span
                    className={`block text-xs font-bold tabular-nums ${
                      isActive ? 'text-[#D6BE9C]' : isCompleted ? 'text-[#C76B39]' : ''
                    }`}
                  >
                    Step 0{item.num}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold truncate">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#212825]/15 p-6 sm:p-8 lg:p-10">
            {stepError && (
              <div
                role="alert"
                className="mb-6 p-4 bg-[#C76B39]/10 border border-[#C76B39] text-sm font-medium text-[#212825]"
              >
                {stepError}
              </div>
            )}

            {/* Step 1: Project Scope & Location */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-[Montserrat] text-xl sm:text-2xl font-bold text-[#212825]">
                    1. Project Type &amp; Site Location
                  </h2>
                  <p className="mt-1 text-sm text-[#212825]/70">
                    Select the construction category that best describes your enquiry.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#212825] mb-2">
                    Project Type *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {QUOTE_PROJECT_TYPES.map((type) => {
                      const selected = form.projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => updateField('projectType', type)}
                          className={`px-4 py-3 text-left text-sm font-medium border transition-colors cursor-pointer flex items-center justify-between ${
                            selected
                              ? 'bg-[#212825] text-white border-[#212825]'
                              : 'bg-[#F7F5F0]/50 text-[#212825] border-[#212825]/15 hover:border-[#C76B39]'
                          }`}
                        >
                          <span>{type}</span>
                          {selected && <Check className="w-4 h-4 text-[#D6BE9C] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-location" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Project Location *
                    </label>
                    <input
                      id="q-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      placeholder="e.g., Oyarifa East, Adenta, Tema, Kumasi"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="q-size" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Estimated Land or Property Size (optional)
                    </label>
                    <input
                      id="q-size"
                      type="text"
                      value={form.propertySize}
                      onChange={(e) => updateField('propertySize', e.target.value)}
                      placeholder="e.g., 70 x 100 ft plot or 320 sqm"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="q-stage" className="block text-xs font-semibold text-[#212825] mb-1.5">
                    Current Project Stage *
                  </label>
                  <select
                    id="q-stage"
                    value={form.currentStage}
                    onChange={(e) => updateField('currentStage', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 bg-white focus:outline-none focus:border-[#C76B39]"
                  >
                    {PROJECT_STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Step 2: Budget, Timeline & Description */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-[Montserrat] text-xl sm:text-2xl font-bold text-[#212825]">
                    2. Schedule, Budget &amp; Scope Brief
                  </h2>
                  <p className="mt-1 text-sm text-[#212825]/70">
                    Share your preferred starting timeframe and project goals.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-start-date" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Preferred Project Starting Date *
                    </label>
                    <input
                      id="q-start-date"
                      type="date"
                      value={form.preferredStartDate}
                      onChange={(e) => updateField('preferredStartDate', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="q-budget" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Estimated Budget in Ghana Cedis — GHS (optional)
                    </label>
                    <input
                      id="q-budget"
                      type="text"
                      value={form.estimatedBudgetGhs}
                      onChange={(e) => updateField('estimatedBudgetGhs', e.target.value)}
                      placeholder="e.g., 450,000 - 600,000 GHS"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="q-desc" className="block text-xs font-semibold text-[#212825] mb-1.5">
                    Project Description *
                  </label>
                  <textarea
                    id="q-desc"
                    rows={4}
                    value={form.projectDescription}
                    onChange={(e) => updateField('projectDescription', e.target.value)}
                    placeholder="Describe the proposed building or civil work (number of storeys, drainage needs, compound wall, drawings status, site access)..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                    required
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="q-extra" className="block text-xs font-semibold text-[#212825]">
                      Additional Requirements (optional)
                    </label>
                    {attachedChecklistSummary && (
                      <button
                        type="button"
                        onClick={() => {
                          setAttachedChecklistSummary('');
                          updateField('additionalRequirements', '');
                        }}
                        className="text-xs text-[#C76B39] hover:underline cursor-pointer"
                      >
                        Clear attached checklist
                      </button>
                    )}
                  </div>
                  <textarea
                    id="q-extra"
                    rows={4}
                    value={form.additionalRequirements}
                    onChange={(e) => updateField('additionalRequirements', e.target.value)}
                    placeholder="Optional notes, phased construction preferences, or attached readiness checklist summary..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Contact & Consent */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-[Montserrat] text-xl sm:text-2xl font-bold text-[#212825]">
                    3. Contact Details &amp; Consent
                  </h2>
                  <p className="mt-1 text-sm text-[#212825]/70">
                    Provide your contact details so your formatted enquiry includes how to reach you.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-name" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="q-company" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Company Name (optional)
                    </label>
                    <input
                      id="q-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => updateField('companyName', e.target.value)}
                      placeholder="Organization or business name"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-phone" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Telephone or WhatsApp Number *
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="e.g., +233 24 000 0000"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="q-email" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Email Address (optional)
                    </label>
                    <input
                      id="q-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="Optional email address"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-3 p-4 bg-[#F7F5F0] border border-[#212825]/15 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consentToContact}
                    onChange={(e) => updateField('consentToContact', e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#C76B39] shrink-0"
                  />
                  <span className="text-xs sm:text-sm text-[#212825]/85 leading-relaxed">
                    I consent to my enquiry details being formatted so I can contact {COMPANY_CONFIG.companyName} regarding this proposed construction project. *
                  </span>
                </label>
              </div>
            )}

            {/* Step 4: Enquiry Summary & Preview */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#C76B39] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-[Montserrat] text-xl sm:text-2xl font-bold text-[#212825]">
                      4. Project Enquiry Summary Ready
                    </h2>
                    <p className="mt-1 text-sm text-[#212825]/75">
                      Review your enquiry summary below, copy it for your records, or tap <strong>Send via WhatsApp</strong> to continue directly on WhatsApp.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F7F5F0] border border-[#212825]/15 p-5">
                  <pre className="whitespace-pre-wrap break-words font-sans text-sm text-[#212825] leading-relaxed">
                    {formattedEnquiryText}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#212825] text-white hover:bg-[#2f3834] transition-colors cursor-pointer"
                  >
                    {copiedSummary ? <Check className="w-4 h-4 text-[#D6BE9C]" /> : <Copy className="w-4 h-4" />}
                    {copiedSummary ? 'Enquiry Copied' : 'Copy Enquiry'}
                  </button>

                  <a
                    href={buildWhatsAppUrl(formattedEnquiryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Send via WhatsApp
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      openWhatsAppEnquiry(
                        formattedEnquiryText,
                        'Quotation WhatsApp Message Preview'
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border border-[#212825]/25 text-[#212825] hover:bg-[#F7F5F0] transition-colors cursor-pointer"
                  >
                    Preview Message
                  </button>
                </div>
              </div>
            )}

            {/* Navigation Footer inside Form */}
            <div className="mt-8 pt-6 border-t border-[#212825]/12 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setStepError('');
                    setStep((s) => (s - 1) as 1 | 2 | 3 | 4);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-[#212825]/20 text-[#212825] hover:bg-[#F7F5F0] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <span />
              )}

              {step < 4 && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer"
                >
                  {step === 3 ? 'Review Enquiry Summary' : 'Continue'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
