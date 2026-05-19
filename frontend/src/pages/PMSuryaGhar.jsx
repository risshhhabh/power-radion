import React from 'react';
import { Link } from 'react-router-dom';
import { Check, FileText, Download, Users, BadgeCheck, ArrowRight } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

const PMSuryaGhar = () => {
  const eligibility = [
    "Indian citizen with valid ID proof",
    "Residential property owner",
    "PVVNL electricity connection",
    "Minimum 100 sq ft shadow-free roof space",
    "No existing solar subsidy claimed",
    "Property ownership documents"
  ];

  const applicationSteps = [
    {
      step: "Step 1",
      title: "Register on PM Surya Ghar Portal",
      description: "Visit the official PM Surya Ghar portal and register with your electricity consumer number and basic details."
    },
    {
      step: "Step 2",
      title: "Get Site Inspection",
      description: "Our team will conduct a free site survey to assess roof suitability and prepare technical feasibility report."
    },
    {
      step: "Step 3",
      title: "Submit Application",
      description: "We'll help you complete the online application with all required documents and technical details."
    },
    {
      step: "Step 4",
      title: "Installation & Commissioning",
      description: "Once approved, we'll install your solar system as per specifications and complete commissioning."
    },
    {
      step: "Step 5",
      title: "Inspection & Subsidy",
      description: "DISCOM will inspect the installation. Upon approval, subsidy amount will be credited to your account."
    },
    {
      step: "Step 6",
      title: "Net Metering Activation",
      description: "Bi-directional meter will be installed and your net metering connection will be activated."
    }
  ];

  const documents = [
    "Aadhaar Card",
    "Electricity Bill (latest)",
    "Property Ownership Proof",
    "Bank Account Details",
    "Cancelled Cheque",
    "Passport Size Photo",
    "Roof Layout/Photo",
    "Consumer Number"
  ];

  const subsidySlabs = [
    { capacity: "1-2 kW", subsidy: "₹30,000 per kW", example: "2 kW = ₹60,000" },
    { capacity: "2-3 kW", subsidy: "₹30,000 for first 2kW + ₹18,000/kW", example: "3 kW = ₹78,000" },
    { capacity: "Above 3 kW", subsidy: "Maximum ₹1,08,000", example: "5 kW = ₹1,08,000" }
  ];

  const faqs = [
    {
      question: "What is PM Surya Ghar Muft Bijli Yojana?",
      answer: "PM Surya Ghar Muft Bijli Yojana is a central government scheme to provide subsidy for residential rooftop solar installations. The scheme aims to provide up to 300 units of free electricity per month to 1 crore households."
    },
    {
      question: "How much subsidy can I get?",
      answer: "You can get up to ₹1,08,000 subsidy depending on system capacity. For 1-2kW: ₹30,000/kW, for 2-3kW: ₹18,000/kW for additional capacity, and maximum ₹1,08,000 for systems above 3kW."
    },
    {
      question: "How long does the subsidy approval take?",
      answer: "The subsidy approval and disbursement typically takes 30-60 days after successful installation and DISCOM inspection. We assist you throughout the process."
    },
    {
      question: "Can I claim subsidy for existing solar installation?",
      answer: "No, the subsidy is only available for new installations registered under PM Surya Ghar Yojana. Existing installations are not eligible."
    },
    {
      question: "Is net metering mandatory for subsidy?",
      answer: "Yes, on-grid systems with net metering are mandatory for claiming subsidy under this scheme. Off-grid and hybrid systems are not eligible."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Government Scheme</Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              PM Surya Ghar Muft Bijli Yojana
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Get up to ₹1,08,000 subsidy on rooftop solar installation. Save on electricity bills and contribute to a sustainable future.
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

      {/* Subsidy Slabs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Subsidy Structure</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              How Much Subsidy You Get
            </h2>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {subsidySlabs.map((slab, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl">{slab.capacity}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-4">
                    {slab.subsidy}
                  </div>
                  <Badge variant="secondary">{slab.example}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 bg-muted">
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
                <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg">
                  <BadgeCheck className="text-green-600 flex-shrink-0" size={24} />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">Step by Step</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Application Process
              </h2>
              <p className="text-lg text-muted-foreground">
                We guide you through every step of the subsidy application process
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
                    <strong>Note:</strong> All documents should be clear, legible copies. Original documents will be verified during site inspection.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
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
            Ready to Apply for Subsidy?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let us handle the paperwork. We'll guide you through the entire process from registration to subsidy disbursement.
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Start Your Application
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PMSuryaGhar;