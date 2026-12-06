import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, Globe, Info, MessageSquare } from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { SITE_IMAGES } from '../data/siteData';
import { useWhatsApp } from '../context/WhatsAppContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

const DIASPORA_PILLARS = [
  {
    number: '01',
    title: 'Pre-Build Planning & Documentation',
    description:
      'Confirm land searches, site plans, architectural drawings, and structural designs with qualified professionals before transferring construction funds.',
  },
  {
    number: '02',
    title: 'Phased Budgeting & Contingency',
    description:
      'Break funding down by measurable stages—substructure, frame, blockwork, roofing, and finishes—rather than unstructured lump sums.',
  },
  {
    number: '03',
    title: 'Clear Communication Across Time Zones',
    description:
      'Establish one clear written channel for scope decisions, material specifications, and scheduled update windows.',
  },
  {
    number: '04',
    title: 'Construction Milestones & Progress Records',
    description:
      'Align site reviews around tangible structural milestones supported by dated photography and written progress summaries.',
  },
];

const PROJECT_TYPES = [
  'Residential construction',
  'Commercial construction',
  'Foundation works',
  'Site preparation',
  'Property development',
  'Renovation',
  'Civil infrastructure',
  'Other',
];

export function DiasporaPage() {
  const { openWhatsAppEnquiry } = useWhatsApp();
  const [country, setCountry] = useState('');
  const [telephone, setTelephone] = useState('');
  const [propertyLocation, setPropertyLocation] = useState('');
  const [projectType, setProjectType] = useState('Residential construction');
  const [estimatedBudget, setEstimatedBudget] = useState('');
  const [requirements, setRequirements] = useState('');
  const [error, setError] = useState('');
  const [generatedPreview, setGeneratedPreview] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!country.trim() || !telephone.trim() || !propertyLocation.trim() || !requirements.trim()) {
      setError(
        'Please complete your country of residence, telephone number, property location in Ghana, and project requirements.'
      );
      return;
    }
    setError('');

    const message = [
      `DIASPORA PROJECT ENQUIRY — ${COMPANY_CONFIG.brandName}`,
      `Channel: Proposed Diaspora Enquiry Form`,
      `Country of Residence: ${country.trim()}`,
      `Telephone / WhatsApp: ${telephone.trim()}`,
      `Property Location in Ghana: ${propertyLocation.trim()}`,
      `Project Type: ${projectType}`,
      `Estimated Budget: ${estimatedBudget.trim() || 'To be discussed'}`,
      `Project Requirements:\n${requirements.trim()}`,
    ].join('\n');

    setGeneratedPreview(message);
    openWhatsAppEnquiry(message, 'Diaspora WhatsApp Enquiry Preview');
  };

  const handleCopy = async () => {
    if (!generatedPreview) return;
    try {
      await navigator.clipboard.writeText(generatedPreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <PageHeader
        kicker="Ghanaians Living Abroad"
        title="Living Abroad? Build Your Future in Ghana."
        description="A proposed enquiry channel designed to help Ghanaians in the diaspora structure residential, commercial, or property development conversations cleanly."
        currentPageLabel="Diaspora Enquiries"
      />

      <section className="bg-[#F7F5F0] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Proposed Channel Disclosure */}
          <div className="flex items-start gap-3 bg-white border border-[#D6BE9C] p-5 text-sm text-[#212825]">
            <Info className="w-5 h-5 text-[#C76B39] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Proposed Customer Enquiry Channel:</strong> This section is presented as a proposed enquiry pathway for diaspora clients to share requirements with {COMPANY_CONFIG.companyName}, rather than a pre-existing remote project management service.
            </p>
          </div>

          {/* Core Principles & Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {DIASPORA_PILLARS.map((pillar) => (
                <div key={pillar.number} className="bg-white border border-[#212825]/15 p-6">
                  <span className="text-xs font-bold text-[#C76B39] tabular-nums">
                    {pillar.number}
                  </span>
                  <h2 className="mt-2 font-[Montserrat] text-lg font-bold text-[#212825]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#212825]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="flex-1 min-h-[300px] bg-white border border-[#212825]/15 p-2">
                <SafeImage
                  src={SITE_IMAGES.residentialVilla.src}
                  alt={SITE_IMAGES.residentialVilla.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-xs text-[#212825]/65">
                {SITE_IMAGES.residentialVilla.caption}
              </p>
            </div>
          </div>

          {/* Diaspora Enquiry Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white border border-[#212825]/15 p-6 sm:p-8 lg:p-10">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#C76B39]">
                <Globe className="w-4 h-4" />
                <span>International Enquiry Intake</span>
              </div>
              <h2 className="mt-2 font-[Montserrat] text-2xl font-bold text-[#212825]">
                Prepare a Diaspora Project Enquiry
              </h2>
              <p className="mt-2 text-sm text-[#212825]/75">
                Provide your location abroad and Ghana property details to generate a structured WhatsApp enquiry preview.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {error && (
                  <div className="p-3.5 bg-[#C76B39]/10 border border-[#C76B39] text-xs font-medium text-[#212825]">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="diaspora-country" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Country of Residence *
                    </label>
                    <input
                      id="diaspora-country"
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="e.g., United Kingdom, USA, Germany"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 bg-[#F7F5F0]/50 focus:outline-none focus:border-[#C76B39]"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="diaspora-phone" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Telephone / WhatsApp Number *
                    </label>
                    <input
                      id="diaspora-phone"
                      type="tel"
                      value={telephone}
                      onChange={(e) => setTelephone(e.target.value)}
                      placeholder="Include country code, e.g. +44..."
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 bg-[#F7F5F0]/50 focus:outline-none focus:border-[#C76B39]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="diaspora-location" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Property Location in Ghana *
                    </label>
                    <input
                      id="diaspora-location"
                      type="text"
                      value={propertyLocation}
                      onChange={(e) => setPropertyLocation(e.target.value)}
                      placeholder="e.g., Oyarifa East, Adenta, East Legon"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 bg-[#F7F5F0]/50 focus:outline-none focus:border-[#C76B39]"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="diaspora-type" className="block text-xs font-semibold text-[#212825] mb-1.5">
                      Project Type *
                    </label>
                    <select
                      id="diaspora-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 bg-[#F7F5F0]/50 focus:outline-none focus:border-[#C76B39]"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="diaspora-budget" className="block text-xs font-semibold text-[#212825] mb-1.5">
                    Estimated Budget (GHS or preferred currency, optional)
                  </label>
                  <input
                    id="diaspora-budget"
                    type="text"
                    value={estimatedBudget}
                    onChange={(e) => setEstimatedBudget(e.target.value)}
                    placeholder="Optional indicative budget range"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 bg-[#F7F5F0]/50 focus:outline-none focus:border-[#C76B39]"
                  />
                </div>

                <div>
                  <label htmlFor="diaspora-req" className="block text-xs font-semibold text-[#212825] mb-1.5">
                    Project Requirements &amp; Current Stage *
                  </label>
                  <textarea
                    id="diaspora-req"
                    rows={4}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Describe your land status, architectural drawings (if ready), preferred communication times, and build goals..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 bg-[#F7F5F0]/50 focus:outline-none focus:border-[#C76B39]"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Generate WhatsApp Enquiry
                </button>
              </form>
            </div>

            {/* Right Sidebar: Formatted Output & Checklist */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#212825] text-white p-6 sm:p-8 blueprint-grid">
                <h3 className="font-[Montserrat] text-lg font-bold">
                  What Helps Before Breaking Ground from Abroad
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-white/85">
                  {[
                    'Independent Lands Commission title/plan search',
                    'Scaled architectural and structural drawings',
                    'Defined Municipal or District permit pathway',
                    'Clear milestone schedule & contact representative',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C76B39] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {generatedPreview && (
                <div className="bg-white border border-[#212825]/15 p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#212825]">
                      Prepared Enquiry Text
                    </h3>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C76B39] hover:underline cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap text-xs font-sans bg-[#F7F5F0] p-3.5 border border-[#212825]/10 text-[#212825]">
                    {generatedPreview}
                  </pre>
                  <a
                    href={buildWhatsAppUrl(generatedPreview)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Send via WhatsApp
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
