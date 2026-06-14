import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ChevronRight } from 'lucide-react';
import { companyInfo } from '../mock';

const PrivacyPolicy = () => {
  const lastUpdated = 'February 2026';

  const sections = [
    {
      heading: '1. Information We Collect',
      body: [
        'We collect information you voluntarily provide when you request a quote, submit a lead form, register for the PM Surya Ghar subsidy through us, or contact our team. This typically includes your name, phone number, email, city, state, property type and approximate electricity bill.',
        'When you visit our website we also collect non-identifying technical data such as your browser type, device, IP address (anonymised for analytics) and the pages you visit. This helps us improve the website experience.',
      ],
    },
    {
      heading: '2. How We Use Your Information',
      body: [
        'To contact you about a solar consultation, site survey or quote you requested.',
        'To process your PM Surya Ghar / UPNEDA subsidy application on your behalf.',
        'To send periodic updates about your active installation, maintenance schedule or warranty.',
        'To improve our website, services and customer support.',
      ],
    },
    {
      heading: '3. Sharing of Information',
      body: [
        'We do not sell, rent or trade your personal information. We share information only with:',
        '• Our authorised installation engineers and partner technicians assigned to your project.',
        '• Government portals (such as pmsuryaghar.gov.in and UPNEDA) strictly for filing your subsidy application with your consent.',
        '• Banking partners if you opt for a concessional solar loan, again only with your explicit consent.',
      ],
    },
    {
      heading: '4. Data Security',
      body: [
        'We follow industry-standard practices to protect your information — encrypted transmission (HTTPS), access controls on internal systems, and limited retention. However, no method of transmission over the internet is 100% secure; please contact us immediately if you suspect any misuse.',
      ],
    },
    {
      heading: '5. Cookies',
      body: [
        'Our website uses minimal cookies for session continuity and analytics. You may disable cookies in your browser; some features (like remembering your form progress) may stop working.',
      ],
    },
    {
      heading: '6. Your Rights',
      body: [
        'You may request access, correction or deletion of your personal data at any time by writing to us at the email below. We will respond within 30 days.',
      ],
    },
    {
      heading: '7. Children\u2019s Privacy',
      body: [
        'Radion Power does not knowingly collect information from children under 18. If you believe a minor has provided us data, please contact us so we can delete it.',
      ],
    },
    {
      heading: '8. Updates to This Policy',
      body: [
        `This policy was last updated in ${lastUpdated}. We may revise it from time to time; significant changes will be communicated on this page.`,
      ],
    },
    {
      heading: '9. Contact',
      body: [
        `For privacy-related questions, please write to us at ${companyInfo.email} or call ${companyInfo.phone}.`,
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16 md:py-24 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-4">
              <Shield size={14} /> Privacy
            </div>
            <h1 className="text-4xl md:text-6xl font-light text-gray-900 leading-tight mb-4">
              Privacy <span className="italic font-serif text-blue-600">Policy</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl">
              How Radion Power collects, uses and safeguards your personal information. We keep it short, honest and human.
            </p>
            <p className="text-xs text-gray-500 mt-4 uppercase tracking-widest">Last updated · {lastUpdated}</p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-10">
            {sections.map((s, i) => (
              <div key={i} data-testid={`privacy-section-${i + 1}`}>
                <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">{s.heading}</h2>
                {s.body.map((p, j) => (
                  <p key={j} className="text-gray-700 leading-relaxed mb-2">
                    {p}
                  </p>
                ))}
              </div>
            ))}

            <div className="pt-8 border-t border-gray-200">
              <Link
                to="/sitemap"
                data-testid="privacy-to-sitemap"
                className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline"
              >
                View Sitemap <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
