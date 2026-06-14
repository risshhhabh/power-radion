import React from 'react';
import { Link } from 'react-router-dom';
import { Check, BadgeCheck, ArrowRight, AlertTriangle, Phone, Globe, TrendingUp, Shield, Banknote, Home as HomeIcon, Building2 } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

const PMSuryaGhar = () => {
  const eligibility = [
    "Indian citizen with valid ID proof (Aadhaar)",
    "Residential property owner (NOT tenants)",
    "Valid electricity connection in own name",
    "Sufficient shadow-free roof space (~10 sq m per kW)",
    "Bank account seeded with Aadhaar (mandatory for DBT)",
    "No existing solar subsidy claimed for the property",
    "ALMM-listed solar panels & MNRE-empanelled vendor"
  ];

  const applicationSteps = [
    {
      step: "Step 1",
      title: "Register on National Portal",
      description: "Visit pmsuryaghar.gov.in and register with your state, DISCOM, electricity consumer number, mobile, and email."
    },
    {
      step: "Step 2",
      title: "Apply for Rooftop Solar",
      description: "Login and submit application with required documents and proposed system capacity."
    },
    {
      step: "Step 3",
      title: "Get DISCOM Feasibility Approval",
      description: "DISCOM verifies technical feasibility — usually approved within 15 days."
    },
    {
      step: "Step 4",
      title: "Choose Vendor & Install System",
      description: "Select a registered vendor from the portal. Installation uses ALMM-listed TATA Power Solar panels."
    },
    {
      step: "Step 5",
      title: "Net Metering & Inspection",
      description: "Apply for net meter after installation. DISCOM inspects and generates the commissioning certificate."
    },
    {
      step: "Step 6",
      title: "Subsidy Credited via DBT",
      description: "Submit bank details — subsidy is credited directly to your Aadhaar-seeded bank account within 30 days."
    }
  ];

  const subsidySlabs = [
    {
      capacity: "1 kW",
      subsidy: "₹30,000",
      monthlyUse: "0–150 units",
      desc: "Best for small homes"
    },
    {
      capacity: "2 kW",
      subsidy: "₹60,000",
      monthlyUse: "150–300 units",
      desc: "Suitable for medium households"
    },
    {
      capacity: "3 kW & above",
      subsidy: "₹78,000 (max)",
      monthlyUse: "300+ units",
      desc: "Subsidy capped at this amount",
      highlight: true
    }
  ];

  const benefits = [
    {
      icon: <Banknote size={28} />,
      title: "Up to ₹78,000 Subsidy",
      desc: "Direct Benefit Transfer (DBT) into your bank account from the Central Govt."
    },
    {
      icon: <TrendingUp size={28} />,
      title: "Earn ₹17,000–18,000/year",
      desc: "Export excess power to the grid via net metering and receive credits/payment."
    },
    {
      icon: <Shield size={28} />,
      title: "25-Year Panel Warranty",
      desc: "MNRE-mandated 25-year performance warranty (minimum 80% efficiency after 25 yrs)."
    },
    {
      icon: <BadgeCheck size={28} />,
      title: "7% Concessional Loan",
      desc: "Available for residential systems up to 3 kW via partner banks — no collateral needed."
    }
  ];

  const faqs = [
    {
      question: "What is the maximum subsidy under PM Surya Ghar Yojana?",
      answer: "The maximum central government subsidy is ₹78,000 for systems of 3 kW and above. State governments (like UP, Maharashtra, etc.) may add additional top-up subsidies, which vary by state. Always check pmsuryaghar.gov.in for the latest figures."
    },
    {
      question: "Are tenants eligible for the subsidy?",
      answer: "No. The subsidy is only available to property owners. Tenants cannot apply directly — the electricity connection and property must be in the applicant's name."
    },
    {
      question: "What are ALMM-listed panels and why are they required?",
      answer: "ALMM (Approved List of Models & Manufacturers) is MNRE's certified list of solar panel brands. Only systems using ALMM-listed panels qualify for the subsidy. Radion Power uses TATA Power Solar panels — ALMM-approved."
    },
    {
      question: "How is the subsidy paid?",
      answer: "Subsidy is credited via DBT (Direct Benefit Transfer) directly to your Aadhaar-seeded bank account within 30 days of installation, inspection, and approval. No middleman, no cash payment."
    },
    {
      question: "What about Housing Societies (GHS/RWA)?",
      answer: "Group Housing Societies and Resident Welfare Associations are eligible for subsidy of ₹18,000 per kW for common area solar installations, with no upper cap on system size. This is in addition to individual flat owners' subsidies."
    },
    {
      question: "Can I take a loan for the system?",
      answer: "Yes. Concessional collateral-free loans at 7% interest are available for residential systems up to 3 kW through partner banks (SBI, Canara, PNB, etc.) under the PM Surya Ghar scheme."
    },
    {
      question: "What if I have an existing solar system?",
      answer: "Existing solar installations (installed before scheme launch) are not eligible. The subsidy is only available for new installations registered through pmsuryaghar.gov.in."
    },
    {
      question: "How long does the entire process take?",
      answer: "Typically 30–60 days from registration to subsidy disbursement, depending on DISCOM processing speed and vendor scheduling. Physical installation itself takes 2–3 days."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Central Government Scheme</Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              PM Surya Ghar Muft Bijli Yojana
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Get up to <strong className="text-primary">₹78,000 central subsidy</strong> on residential rooftop solar. 
              Save on bills, earn from excess power, and contribute to a sustainable future.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/calculator">
                <Button size="lg">Calculate Your Subsidy</Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">Apply Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notice / Correction Banner */}
      <section className="py-8 bg-amber-50 border-y border-amber-200">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto flex items-start gap-4">
            <AlertTriangle className="text-amber-600 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-semibold text-amber-900 mb-1">Important: Verify Subsidy Amount</h3>
              <p className="text-sm text-amber-800">
                The <strong>maximum central government subsidy is ₹78,000</strong> (per the official MNRE portal). 
                In <strong>Uttar Pradesh</strong>, UPNEDA adds an extra <strong>₹30,000 state top-up</strong> — taking the total potential benefit to ₹1,08,000.
                Always cross-check with <a href="https://pmsuryaghar.gov.in" target="_blank" rel="noopener noreferrer" className="underline font-medium">pmsuryaghar.gov.in</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modi Endorsement Section */}
      <section className="py-16 bg-gradient-to-br from-orange-50 via-white to-green-50 border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
              {/* Modi Image */}
              <div className="md:col-span-2 flex justify-center">
                <div className="relative">
                  {/* Tricolor accent border */}
                  <div className="absolute -inset-2 bg-gradient-to-br from-orange-500 via-white to-green-600 rounded-2xl blur-sm opacity-60"></div>
                  <div className="relative bg-white rounded-2xl p-2 shadow-2xl">
                    <img
                      src="https://commons.wikimedia.org/wiki/Special:Redirect/file/The_official_portrait_of_Shri_Narendra_Modi,_the_Prime_Minister_of_the_Republic_of_India.jpg"
                      alt="Shri Narendra Modi, Prime Minister of India"
                      className="w-full max-w-xs rounded-xl object-cover"
                      data-testid="modi-portrait-img"
                    />
                    <div className="text-center mt-3 pb-2">
                      <p className="font-bold text-gray-900 text-sm">Shri Narendra Modi</p>
                      <p className="text-xs text-gray-600">Hon'ble Prime Minister of India</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quote / Scheme Info */}
              <div className="md:col-span-3">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-8 bg-orange-500"></div>
                  <div className="w-1 h-8 bg-white border border-gray-200"></div>
                  <div className="w-1 h-8 bg-green-600"></div>
                  <span className="ml-2 text-xs font-bold uppercase tracking-wider text-gray-600">
                    Government of India Initiative
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 leading-tight">
                  Launched by Hon'ble PM Shri Narendra Modi
                </h2>
                <p className="text-lg text-gray-700 mb-4 italic leading-relaxed">
                  "Through PM Surya Ghar: Muft Bijli Yojana, we will empower one crore households with rooftop solar, providing them up to 300 units of free electricity every month while making India energy independent."
                </p>
                <p className="text-sm text-gray-600 mb-6">
                  — Launched on <strong>13 February 2024</strong> &nbsp;|&nbsp; Outlay: <strong>₹75,021 Crore</strong> &nbsp;|&nbsp; Target: <strong>30 GW Rooftop Solar</strong>
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm">
                    🇮🇳 UPNEDA Registered
                  </div>
                  <div className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm">
                    💰 DBT Subsidy
                  </div>
                  <div className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm">
                    ⚡ 300 Units Free Power
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subsidy Slabs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Subsidy Structure</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Central Government Subsidy
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Subsidy amount depends on your installed solar capacity
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {subsidySlabs.map((slab, index) => (
              <Card 
                key={index} 
                className={`text-center hover:shadow-xl transition-shadow ${
                  slab.highlight ? 'border-2 border-primary shadow-lg' : ''
                }`}
              >
                <CardHeader>
                  <CardTitle className="text-2xl">{slab.capacity}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{slab.monthlyUse}</p>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-3">
                    {slab.subsidy}
                  </div>
                  <p className="text-sm text-muted-foreground">{slab.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* GHS/RWA Special Subsidy */}
          <div className="max-w-5xl mx-auto mt-8">
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Building2 className="text-blue-700" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">Housing Societies (GHS / RWA)</h3>
                    <p className="text-gray-700 mb-3">
                      Group Housing Societies and Resident Welfare Associations get a special subsidy of <strong>₹18,000 per kW</strong> for common-area solar (lifts, lobby, water pumps, parking lights).
                    </p>
                    <p className="text-sm text-gray-600">
                      ✓ No upper cap on system size &nbsp;&nbsp; ✓ Stackable with individual flat-owner subsidies
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Scheme Benefits</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Why Apply for PM Surya Ghar
            </h2>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((b, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                      {b.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{b.title}</h3>
                      <p className="text-muted-foreground">{b.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">Requirements</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Eligibility Criteria
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {eligibility.map((item, index) => (
                <div key={index} className="flex items-center gap-3 bg-muted p-4 rounded-lg">
                  <BadgeCheck className="text-green-600 flex-shrink-0" size={24} />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Tenant Exclusion Warning */}
            <Card className="mt-6 border-2 border-red-200 bg-red-50">
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                  <p className="text-sm text-red-900">
                    <strong>Tenants are NOT eligible.</strong> The electricity connection and property ownership must be in the applicant's name. Subsidy is paid via DBT to the property owner's Aadhaar-seeded bank account.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">Step by Step</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Application Process
              </h2>
              <p className="text-lg text-muted-foreground">
                We handle every step from registration to subsidy disbursement
              </p>
            </div>

            <div className="space-y-6">
              {applicationSteps.map((item, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="flex">
                    <div className="bg-primary text-white p-6 flex items-center justify-center min-w-[100px]">
                      <span className="text-2xl font-bold">{index + 1}</span>
                    </div>
                    <CardContent className="p-6 flex-1">
                      <Badge variant="outline" className="mb-2">{item.step}</Badge>
                      <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UP State Subsidy — UPNEDA Top-up */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 md:mb-12">
              <Badge className="mb-4">Uttar Pradesh State Subsidy</Badge>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
                Extra ₹30,000 from UPNEDA
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                Residents of Uttar Pradesh get an additional state-level subsidy on top of the central PM Surya Ghar amount — stackable, paid via DBT.
              </p>
            </div>

            <Card className="overflow-hidden border-2 border-orange-200 bg-gradient-to-br from-orange-50 via-white to-green-50">
              <CardContent className="p-6 md:p-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-1 h-7 bg-orange-500"></div>
                      <div className="w-1 h-7 bg-white border border-gray-200"></div>
                      <div className="w-1 h-7 bg-green-600"></div>
                      <span className="ml-2 text-xs font-bold uppercase tracking-wider text-gray-700">
                        Govt of Uttar Pradesh
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
                      UPNEDA Solar Rooftop Top-up
                    </h3>
                    <p className="text-base md:text-lg text-gray-700 mb-3 md:mb-4 leading-relaxed">
                      Under the UP state policy, residential rooftop solar installations receive an additional ₹30,000 subsidy disbursed by UPNEDA (Uttar Pradesh New & Renewable Energy Development Agency).
                    </p>
                    <p className="text-sm md:text-base text-gray-600">
                      Eligibility, applicant profile and documentation are aligned with the central PM Surya Ghar scheme — one application form serves both.
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-orange-100" data-testid="up-subsidy-card">
                    <div className="text-sm uppercase tracking-widest text-gray-500 mb-2">Max combined benefit · UP</div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-4xl md:text-6xl font-bold text-orange-600">₹1,08,000</span>
                    </div>
                    <p className="text-sm md:text-base text-gray-600 mb-5 md:mb-6">
                      ₹78,000 PM Surya Ghar + ₹30,000 UPNEDA · for 3 kW &amp; above
                    </p>
                    <div className="space-y-2 md:space-y-3 text-sm md:text-base">
                      <div className="flex items-center gap-3">
                        <BadgeCheck size={18} className="text-green-600 flex-shrink-0" />
                        <span>1 kW &nbsp;→&nbsp; ₹30,000 (centre) + ₹30,000 (UPNEDA)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <BadgeCheck size={18} className="text-green-600 flex-shrink-0" />
                        <span>2 kW &nbsp;→&nbsp; ₹60,000 (centre) + ₹30,000 (UPNEDA)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <BadgeCheck size={18} className="text-green-600 flex-shrink-0" />
                        <span>3 kW+ &nbsp;→&nbsp; ₹78,000 (centre) + ₹30,000 (UPNEDA)</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-6 italic text-center md:text-left">
                  Note: UPNEDA top-up is for UP residential consumers only. Other states may offer their own top-up — please consult our team for state-specific details.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Official Resources */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">Official Government Resources</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Verify & Apply Directly
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                      <Globe size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Official Portal</h3>
                      <a 
                        href="https://pmsuryaghar.gov.in" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary font-medium hover:underline break-all"
                      >
                        pmsuryaghar.gov.in
                      </a>
                      <p className="text-sm text-muted-foreground mt-2">
                        Register, apply, and track your subsidy here
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                      <Phone size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">National Helpline</h3>
                      <a 
                        href="tel:15555"
                        className="text-primary font-medium hover:underline text-lg"
                      >
                        15555
                      </a>
                      <p className="text-sm text-muted-foreground mt-2">
                        Toll-free, available in multiple languages
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">FAQs</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-lg font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
            Ready to Apply for ₹78,000 Subsidy?
          </h2>
          <p className="text-base md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto opacity-90">
            We are UPNEDA registered and PM Surya Ghar approved — we handle the entire process from portal registration to subsidy DBT credit. Zero hassle.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="text-base md:text-lg px-6 md:px-8">
                Start Your Application
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
            <Link to="/calculator">
              <Button size="lg" variant="outline" className="text-base md:text-lg px-6 md:px-8 border-white text-white hover:bg-white hover:text-primary">
                Calculate Savings
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PMSuryaGhar;
