import React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Check, Award, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { partnerBrands } from '../mock';

const Partners = () => {
  const whyPartners = [
    {
      icon: <ShieldCheck size={32} />,
      title: "Authorised Partnership",
      description: "Direct authorised dealer status with TATA Power Solar — ensures genuine products and full warranty coverage."
    },
    {
      icon: <Award size={32} />,
      title: "Tier-1 Quality",
      description: "TATA Power Solar is a Bloomberg Tier-1 rated manufacturer — backed by India's most respected industrial brand."
    },
    {
      icon: <Zap size={32} />,
      title: "Best Pricing",
      description: "Direct partnership means competitive pricing without middleman markup."
    }
  ];

  const tata = partnerBrands[0]; // the single TATA Power Solar partner

  const features = [
    "Authorised TATA Power Solar dealer",
    "25–30 year performance warranty",
    "Bloomberg Tier-1 rated manufacturer",
    "Made in India · ALMM listed",
    "Backed by the 155-year-old Tata Group legacy",
    "10-year product warranty included"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4" data-testid="partners-hero-badge">UPNEDA & PM Surya Ghar Approved</Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              Our Trusted Partner
            </h1>
            <p className="text-base md:text-xl text-muted-foreground">
              We work exclusively with TATA Power Solar — India's most trusted name in solar — so every Radion install carries the quality of the Tata legacy.
            </p>
          </div>
        </div>
      </section>

      {/* Why Our Partner Matters */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
              Why This Partnership Matters
            </h2>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            {whyPartners.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6 md:p-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 text-primary mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">{item.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* TATA Power Solar Showcase */}
      <section className="py-12 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow" data-testid="tata-partner-card">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                {/* Logo side */}
                <div className="lg:col-span-2 bg-gradient-to-br from-[#1e3a8a]/5 via-white to-[#1e3a8a]/5 p-8 md:p-12 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-100">
                  <div className="w-full max-w-[260px] aspect-square bg-white rounded-2xl shadow-lg flex items-center justify-center p-8">
                    <img
                      src={tata.logo}
                      alt="TATA Power Solar logo"
                      className="w-full h-full object-contain"
                      data-testid="tata-partner-logo"
                      onError={(e) => {
                        // Fallback: render a styled wordmark if external image fails
                        e.target.style.display = 'none';
                        const fallback = e.target.parentElement.querySelector('.tata-fallback');
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <div
                      className="tata-fallback hidden flex-col items-center justify-center w-full h-full text-[#1e3a8a]"
                      style={{ display: 'none' }}
                    >
                      <span className="text-5xl font-extrabold tracking-tight">TATA</span>
                      <span className="text-xs uppercase tracking-[0.3em] mt-2 text-gray-600">Power Solar</span>
                    </div>
                  </div>
                  <div className="text-center mt-6">
                    <div className="text-2xl md:text-3xl font-bold text-[#1e3a8a]">{tata.name}</div>
                    <p className="text-sm md:text-base text-muted-foreground mt-2">{tata.description}</p>
                  </div>
                </div>

                {/* Features side */}
                <CardContent className="lg:col-span-3 p-6 md:p-10 lg:p-12 flex flex-col justify-center">
                  <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Why TATA Power Solar?</h3>
                  <ul className="space-y-3 md:space-y-4 mb-6">
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="text-green-600 flex-shrink-0 mt-1" size={20} />
                        <span className="text-base md:text-lg">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-muted-foreground italic">
                    Every Radion Power installation uses TATA Power Solar panels — no exceptions, no substitutions.
                  </p>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Approvals & Certifications */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Quality Assurance</Badge>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
              Approvals & Certifications
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-8 md:mb-12">
              Every Radion install is registered, inspected and signed off through official government channels.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {['UPNEDA Registered', 'PM Surya Ghar Approved', 'BIS Certified', 'ISO 9001'].map((cert, index) => (
                <div key={index} className="p-5 md:p-6 border rounded-lg">
                  <Award className="text-primary mx-auto mb-3" size={28} />
                  <p className="font-semibold text-sm md:text-base">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
            Choose Quality. Choose Reliability.
          </h2>
          <p className="text-base md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto opacity-90">
            Get a customized proposal with TATA Power Solar panels designed for your roof and budget.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            <Link to="/calculator">
              <Button size="lg" variant="secondary" className="text-base md:text-lg px-6 md:px-8">
                Calculate Savings
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="text-base md:text-lg px-6 md:px-8 border-white text-white hover:bg-white hover:text-primary">
                Request Quote
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
