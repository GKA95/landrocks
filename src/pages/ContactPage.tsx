import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';
import { useWhatsApp } from '../context/WhatsAppContext';
import { PageHeader } from '../components/PageHeader';

export function ContactPage() {
  const { navigate } = useRouter();
  const { openWhatsAppEnquiry } = useWhatsApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Project Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [formattedEnquiry, setFormattedEnquiry] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please enter your name, telephone number, and enquiry message.');
      return;
    }
    setError('');

    const formatted = [
      `CONTACT ENQUIRY — ${COMPANY_CONFIG.brandName}`,
      `Name: ${name.trim()}`,
      `Telephone: ${phone.trim()}`,
      `Topic: ${subject}`,
      `Message:\n${message.trim()}`,
    ].join('\n');

    setFormattedEnquiry(formatted);
    openWhatsAppEnquiry(formatted, 'Contact Enquiry Preview');
  };

  const handleCopy = async () => {
    if (!formattedEnquiry) return;
    try {
      await navigator.clipboard.writeText(formattedEnquiry);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <PageHeader
        kicker="Oyarifa East, Accra, Ghana"
        title="Contact Us"
        description="Connect with Landrocks regarding residential, commercial, foundation, or civil infrastructure enquiries in Accra and across Ghana."
        currentPageLabel="Contact Us"
      />

      <section className="bg-[#F7F5F0] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Verified Company Contact Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#212825] text-white p-7 sm:p-8 blueprint-grid space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#D6BE9C] tracking-wider">
                  Publicly Listed Details
                </p>
                <h2 className="mt-1.5 font-[Montserrat] text-2xl font-bold">
                  {COMPANY_CONFIG.companyName}
                </h2>
                <p className="text-sm text-white/75 mt-1">
                  {COMPANY_CONFIG.location}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C76B39] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Listed Address</p>
                    <p className="text-white/80">{COMPANY_CONFIG.listedAddress}, Accra, Ghana</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C76B39] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Postal Address</p>
                    <p className="text-white/80">{COMPANY_CONFIG.postalAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C76B39] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Telephone</p>
                    <a
                      href={COMPANY_CONFIG.telephoneHref}
                      className="text-[#D6BE9C] hover:text-white font-semibold tabular-nums"
                    >
                      {COMPANY_CONFIG.telephoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-[#C76B39] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl(`Hello ${COMPANY_CONFIG.brandName}, I would like to make a project enquiry.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D6BE9C] hover:text-white font-semibold inline-flex items-center gap-1.5"
                    >
                      Send a WhatsApp Enquiry
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-wrap gap-3">
                <a
                  href={COMPANY_CONFIG.telephoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>

                <a
                  href={buildWhatsAppUrl(`Hello ${COMPANY_CONFIG.brandName}, I would like to discuss a construction project.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-white text-[#212825] hover:bg-[#F7F5F0] transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#C76B39]" />
                  Chat on WhatsApp
                </a>

                <a
                  href={COMPANY_CONFIG.mapsAreaSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  Search Oyarifa East on Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#212825]/15 p-6 space-y-3">
              <h3 className="font-[Montserrat] text-base font-bold text-[#212825]">
                Need a Detailed Project Quotation?
              </h3>
              <p className="text-xs sm:text-sm text-[#212825]/75 leading-relaxed">
                Use our structured multi-step quotation form to include project type, location, plot size, stage, and preferred starting date.
              </p>
              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#212825] text-white hover:bg-[#C76B39] transition-colors cursor-pointer"
              >
                Request a Quotation
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Contact Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#212825]/15 p-6 sm:p-8 lg:p-10">
            <h2 className="font-[Montserrat] text-2xl font-bold text-[#212825]">
              Send a Contact Enquiry
            </h2>
            <p className="mt-1.5 text-sm text-[#212825]/75">
              Prepare your message for telephone follow-up or send directly via{' '}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#C76B39] underline"
              >
                WhatsApp
              </a>
              .
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              {error && (
                <div className="p-3.5 bg-[#C76B39]/10 border border-[#C76B39] text-xs font-medium text-[#212825]">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#212825] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#212825] mb-1.5">
                    Telephone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+233..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#212825] mb-1.5">
                  Enquiry Subject
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 bg-white focus:outline-none focus:border-[#C76B39]"
                >
                  <option value="General Project Enquiry">General Project Enquiry</option>
                  <option value="Residential Building Enquiry">Residential Building Enquiry</option>
                  <option value="Commercial / Civil Infrastructure Enquiry">Commercial / Civil Infrastructure Enquiry</option>
                  <option value="Site Inspection Request">Site Inspection Request</option>
                  <option value="Diaspora Consultation">Diaspora Consultation</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#212825] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your location, project requirements, and how you prefer to be reached..."
                  className="w-full px-3.5 py-2.5 text-sm border border-[#212825]/25 focus:outline-none focus:border-[#C76B39]"
                  required
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                Prepare Enquiry
              </button>
            </form>

            {formattedEnquiry && (
              <div className="mt-8 pt-6 border-t border-[#212825]/12 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#212825]">
                    Prepared Contact Message
                  </h3>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C76B39] hover:underline cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy Text'}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap text-xs font-sans bg-[#F7F5F0] p-4 border border-[#212825]/10 text-[#212825]">
                  {formattedEnquiry}
                </pre>
                <a
                  href={buildWhatsAppUrl(formattedEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Send via WhatsApp
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
