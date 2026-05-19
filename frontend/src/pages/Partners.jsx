import React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Check, Award, ShieldCheck, Zap } from 'lucide-react';

const Partners = () => {
  const brands = [
    {
      id: 1,
      name: "Waaree",
      description: "India's Largest Solar Panel Manufacturer",
      features: [
        "Tier-1 manufacturer",
        "25-year performance warranty",
        "Made in India",
        "High efficiency modules"
      ],
      specs: "Mono PERC, 530-550W"
    },
    {
      id: 2,
      name: "Adani Solar",
      description: "Premium Tier-1 Solar Panels",
      features: [
        "World-class quality",
        "Advanced cell technology",
        "Superior temperature coefficient",
        "Premium grade panels"
      ],
      specs: "Mono PERC, 535-555W"
    },
    {
      id: 3,
      name: "Tata Power Solar",
      description: "Trusted Name in Renewable Energy",
      features: [
        "Trusted Tata brand",
        "Proven reliability",
        "Extensive warranty",
        "Made in India"
      ],
      specs: "Mono PERC, 525-545W"
    },
    {
      id: 4,
      name: "Vikram Solar",
      description: "High-Efficiency Solar Modules",
      features: [
        "IEC certified",
        "High module efficiency",
        "Low degradation",
        "Weather resistant"
      ],
      specs: "Mono PERC, 530-550W"
    }
  ];

  const whyPartners = [
    {
      icon: <ShieldCheck size={32} />,
      title: "Authorized Partnership",
      description: "Direct authorized dealer status ensures genuine products and full warranty coverage"
    },
    {
      icon: <Award size={32} />,
      title: "Tier-1 Quality",
      description: "All partner brands are Bloomberg Tier-1 rated for financial stability and quality"
    },
    {
      icon: <Zap size={32} />,
      title: "Best Pricing",
      description: "Direct partnership means competitive pricing without middleman markup"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Authorized Partner</Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Trusted Solar Panel Brands
            </h1>
            <p className="text-xl text-muted-foreground">
              We partner with India's leading solar panel manufacturers to bring you world-class quality, reliability, and performance.
            </p>
          </div>
        </div>
      </section>

      {/* Why Our Partners Matter */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Why Our Partnerships Matter
            </h2>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyPartners.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Brands Grid */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            {brands.map((brand, index) => (
              <Card key={brand.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`grid grid-cols-1 lg:grid-cols-5 gap-0 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}>
                  <div className={`lg:col-span-2 bg-gradient-to-br from-primary/5 to-accent/5 p-12 flex flex-col items-center justify-center ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}>
                    <div className="text-center">
                      <div className="text-5xl font-bold text-primary mb-4">
                        {brand.name}
                      </div>
                      <p className="text-lg text-muted-foreground mb-2">{brand.description}</p>
                      <Badge variant="outline" className="mt-4">{brand.specs}</Badge>
                    </div>
                  </div>
                  <CardContent className="lg:col-span-3 p-8 lg:p-12 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold mb-6">Key Features</h3>
                    <ul className="space-y-4 mb-6">
                      {brand.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <Check className="text-green-600 flex-shrink-0" size={20} />
                          <span className="text-lg">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Quality Assurance</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              All Products Are Certified
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              Every solar panel we install meets international quality standards and certifications
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {['IEC Certified', 'BIS Approved', 'MNRE Listed', 'ISO 9001'].map((cert, index) => (
                <div key={index} className="p-6 border rounded-lg">
                  <Award className="text-primary mx-auto mb-3" size={32} />
                  <p className="font-semibold">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Choose Quality. Choose Reliability.
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Get a customized proposal with the best solar panels for your needs and budget.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/calculator">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Calculate Savings
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white hover:text-primary">
                Request Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
