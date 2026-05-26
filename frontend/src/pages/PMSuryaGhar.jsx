import React from 'react';
import { Link } from 'react-router-dom';
import { Check, FileText, BadgeCheck, ArrowRight, AlertTriangle, Phone, Globe, TrendingUp, Shield, Banknote, Home as HomeIcon, Building2 } from 'lucide-react';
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
      description: "Select a registered vendor from the portal. Installation uses ALMM-listed panels and MNRE-empanelled hardware."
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

  const documents = [
    "Aadhaar Card",
    "Recent Electricity Bill",
    "Property Ownership Proof",
    "Bank Account (Aadhaar-seeded)",
    "Cancelled Cheque",
    "Passport Size Photo",
    "Roof Photograph / Layout",
    "Consumer Number"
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
      answer: "ALMM (Approved List of Models & Manufacturers) is MNRE's certified list of solar panel brands. Only systems using ALMM-listed panels and MNRE-empanelled vendors qualify for the subsidy. We use Waaree, Adani, Tata Power, and Vikram Solar — all ALMM-approved."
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
                Some sources incorrectly mention higher figures — these may include <strong>state-level top-ups</strong> which vary by state (e.g., Uttar Pradesh adds an extra ₹30,000 via UPNEDA). 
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
                    🇮🇳 MNRE Certified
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

      {/* Panel Specs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">Technical Standards 2025–26</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Panel Specifications
              </h2>
            </div>

            <Card>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-sm text-muted-foreground mb-1">Panel Type</div>
                    <div className="font-semibold text-lg">Monocrystalline PERC / TOPCon</div>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-sm text-muted-foreground mb-1">Capacity Range</div>
                    <div className="font-semibold text-lg">550W – 590W per panel</div>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-sm text-muted-foreground mb-1">Approval</div>
                    <div className="font-semibold text-lg">ALMM-Listed (MNRE)</div>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-sm text-muted-foreground mb-1">Warranty</div>
                    <div className="font-semibold text-lg">25 Years Performance</div>
                  </div>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-900">
                  <strong>Note:</strong> Only ALMM-listed panels installed by MNRE-empanelled vendors are eligible for subsidy. We use Waaree, Adani Solar, Tata Power Solar, and Vikram Solar — all certified.
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">Documentation</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Required Documents
              </h2>
            </div>

            <Card>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {documents.map((doc, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <FileText className="text-primary flex-shrink-0" size={20} />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-4 bg-accent rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Critical:</strong> Your bank account <strong>must be Aadhaar-seeded</strong> — this is mandatory for the DBT subsidy credit. Check with your bank if unsure.
                  </p>
                </div>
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
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Apply for ₹78,000 Subsidy?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            We're MNRE-empanelled and handle the entire process — from portal registration to subsidy DBT credit. Zero hassle.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Start Your Application
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link to="/calculator">
              <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white hover:text-primary">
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
