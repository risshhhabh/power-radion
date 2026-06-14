import React from 'react';
import { Link } from 'react-router-dom';
import { Map, ChevronRight } from 'lucide-react';
import { blogArticles } from '../mock';

const Sitemap = () => {
  const sections = [
    {
      title: 'Main',
      links: [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
      ],
    },
    {
      title: 'Services',
      links: [
        { name: 'All Services', path: '/services' },
        { name: 'Residential Solar', path: '/services#residential-solar-installation' },
        { name: 'Commercial Solar', path: '/services#commercial-solar-solutions' },
        { name: 'Industrial Solar', path: '/services#industrial-solar-projects' },
        { name: 'Annual Maintenance', path: '/services#annual-maintenance-contract' },
      ],
    },
    {
      title: 'Tools & Schemes',
      links: [
        { name: 'Savings Calculator', path: '/calculator' },
        { name: 'PM Surya Ghar Yojana', path: '/pm-surya-ghar' },
        { name: 'Refer & Earn', path: '/refer-earn' },
        { name: 'Partner — TATA Power Solar', path: '/partners' },
      ],
    },
    {
      title: 'Blog',
      links: [
        { name: 'All Articles', path: '/blog' },
        ...blogArticles.map((b) => ({ name: b.title, path: `/blog/${b.id}` })),
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', path: '/privacy-policy' },
        { name: 'Sitemap', path: '/sitemap' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-50 via-white to-emerald-50 py-16 md:py-24 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold mb-4">
              <Map size={14} /> Sitemap
            </div>
            <h1 className="text-4xl md:text-6xl font-light text-gray-900 leading-tight">
              Everything on <span className="italic font-serif text-emerald-600">one page</span>
            </h1>
            <p className="text-gray-600 text-lg mt-4 max-w-2xl">
              Quick index of every page on the Radion Power website.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {sections.map((sec) => (
              <div key={sec.title} data-testid={`sitemap-section-${sec.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 font-semibold mb-4">{sec.title}</h2>
                <ul className="space-y-2">
                  {sec.links.map((link) => (
                    <li key={link.path + link.name}>
                      <Link
                        to={link.path}
                        className="group inline-flex items-start gap-2 text-gray-900 hover:text-blue-600 transition-colors"
                      >
                        <ChevronRight size={16} className="mt-1 text-gray-400 group-hover:text-blue-600 flex-shrink-0" />
                        <span className="text-base leading-snug">{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sitemap;
