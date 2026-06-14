import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Home, Building2, Factory, Wrench } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { services } from '../mock';

const Services = () => {
  const serviceIcons = [<Home size={32} />, <Building2 size={32} />, <Factory size={32} />, <Wrench size={32} />];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Our Services</Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              Complete Solar Solutions for Every Need
            </h1>
            <p className="text-base md:text-xl text-muted-foreground">
              From residential rooftops to large industrial installations, we provide end-to-end solar EPC services with guaranteed quality and performance.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-10 md:space-y-16">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.title.toLowerCase().replace(/\s+/g, '-')}
                className="scroll-mt-20"
              >
                <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}>
                    <div className={`relative h-56 md:h-80 lg:h-auto ${
                      index % 2 === 1 ? 'lg:order-2' : ''
                    }`}>
                      <img
                        src={`https://images.unsplash.com/photo-${index === 0 ? '1613665813446-82a78c468a1d' : index === 1 ? '1508514177221-188b1cf16e9d' : index === 2 ? '1558449028-b53a39d100fc' : '1624397640148-949b1732bb0a'}?crop=entropy&cs=srgb&fm=jpg&q=85`}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    </div>
                    <CardContent className="p-6 md:p-8 lg:p-12 flex flex-col justify-center">
                      <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 text-primary mb-4 md:mb-6">
                        {serviceIcons[index]}
                      </div>
                      <CardTitle className="text-2xl md:text-3xl mb-3 md:mb-4">{service.title}</CardTitle>
                      <p className="text-muted-foreground text-base md:text-lg mb-5 md:mb-6">
                        {service.description}
                      </p>
                      <ul className="space-y-2 md:space-y-3 mb-5 md:mb-6">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <Check className="text-green-600 flex-shrink-0 mt-1" size={18} />
                            <span className="text-sm md:text-base">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link to="/contact">
                        <Button className="group">
                          Get Started
                          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                        </Button>
                      </Link>
                    </CardContent>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 md:mb-12">
              <Badge className="mb-4">Why Choose Us</Badge>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
                What Makes Us Different
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {[
                {
                  title: "Authorised TATA Power Solar Partner",
                  description: "Direct partnership with TATA Power Solar — India's most trusted name in solar."
                },
                {
                  title: "UPNEDA & PM Surya Ghar Approved",
                  description: "Fully compliant installations with quick net-metering approvals across UP DISCOMs."
                },
                {
                  title: "Subsidy Assistance",
                  description: "Complete support for PM Surya Ghar Yojana subsidy application — up to ₹78,000 + ₹30,000 UPNEDA top-up."
                },
                {
                  title: "Turnkey Solutions",
                  description: "End-to-end EPC services from design to commissioning."
                },
                {
                  title: "25–30 Year Warranty",
                  description: "Premium TATA Power Solar panels with industry-leading performance warranty."
                },
                {
                  title: "24/7 Support",
                  description: "Dedicated customer support and lifetime maintenance assistance."
                }
              ].map((item, index) => (
                <div key={index} className="bg-white p-5 md:p-6 rounded-lg">
                  <h3 className="text-lg md:text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground">{item.description}</p>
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
            Ready to Go Solar?
          </h2>
          <p className="text-base md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto opacity-90">
            Get a free site inspection and customized solar proposal for your property.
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
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;