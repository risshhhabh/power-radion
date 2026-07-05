import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { companyInfo } from '../mock';
import { useToast } from '../hooks/use-toast';
import { submitToSheets } from '../lib/submitToSheets';

const Contact = () => {
  const { toast } = useToast();
  const [submittedName, setSubmittedName] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    pincode: '',
    city: '',
    monthlyBill: '',
    systemType: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      toast({ title: 'Please fill your name and phone number.', variant: 'destructive' });
      return;
    }
    const firstName = formData.name.split(' ')[0];
    submitToSheets('contact', {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      pincode: formData.pincode,
      city: formData.city,
      monthlyBill: formData.monthlyBill,
      systemType: formData.systemType,
      message: formData.message,
    });
    setSubmittedName(firstName);
    toast({
      title: "Message Sent!",
      description: `Thanks ${firstName}, we'll get back to you within 24 hours.`,
    });
    // Reset form fields (kept so user can submit another)
    setFormData({
      name: '',
      phone: '',
      email: '',
      pincode: '',
      city: '',
      monthlyBill: '',
      systemType: '',
      message: ''
    });
  };

  const resetSubmitted = () => setSubmittedName('');

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}?text=Hi, I'm interested in solar installation`, '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Get in Touch</Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Let's Start Your Solar Journey
            </h1>
            <p className="text-xl text-muted-foreground">
              Get a free consultation and customized solar proposal. We're here to answer all your questions.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-8">
                  {submittedName ? (
                    <div className="text-center py-6" data-testid="contact-form-success">
                      <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 animate-scale-in">
                        <CheckCircle2 size={44} strokeWidth={2.2} />
                      </div>
                      <h3 className="text-3xl md:text-4xl font-light text-gray-900 mb-3">
                        Thanks <span className="italic font-serif text-emerald-600">{submittedName}</span>!
                      </h3>
                      <p className="text-gray-600 text-base md:text-lg mb-2">
                        Your enquiry has been submitted successfully.
                      </p>
                      <p className="text-gray-500 text-sm md:text-base mb-8 max-w-md mx-auto">
                        Our team will call you within <strong>24 hours</strong> to discuss your solar requirement.
                      </p>
                      <Button
                        variant="outline"
                        onClick={resetSubmitted}
                        data-testid="contact-form-submit-another"
                      >
                        Submit another enquiry
                      </Button>
                    </div>
                  ) : (
                  <>
                  <h2 className="text-3xl font-bold mb-6">Request Free Consultation</h2>
                  <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">WhatsApp Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98765 43210"
                          className="mt-2"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your.email@example.com"
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="pincode">Pincode</Label>
                        <Input
                          id="pincode"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleInputChange}
                          placeholder="201001"
                          className="mt-2"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="Ghaziabad"
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="monthlyBill">Monthly Electricity Bill</Label>
                        <Select
                          value={formData.monthlyBill}
                          onValueChange={(value) => handleSelectChange('monthlyBill', value)}
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Select range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="below-5000">Below ₹5,000</SelectItem>
                            <SelectItem value="5000-10000">₹5,000 - ₹10,000</SelectItem>
                            <SelectItem value="10000-15000">₹10,000 - ₹15,000</SelectItem>
                            <SelectItem value="15000-25000">₹15,000 - ₹25,000</SelectItem>
                            <SelectItem value="above-25000">Above ₹25,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="systemType">System Type</Label>
                      <Select
                        value={formData.systemType}
                        onValueChange={(value) => handleSelectChange('systemType', value)}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select system type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="residential">Residential</SelectItem>
                          <SelectItem value="commercial">Commercial</SelectItem>
                          <SelectItem value="industrial">Industrial</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="message">Additional Details</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us more about your requirements..."
                        className="mt-2 min-h-[120px]"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      <Send className="mr-2" size={20} />
                      Submit Inquiry
                    </Button>
                  </form>
                  </>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              {/* Quick Contact */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold mb-4">Quick Contact</h3>
                  
                  <a href={`tel:${companyInfo.phone}`} className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent transition-colors">
                    <Phone className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-sm text-muted-foreground">Call Us</p>
                      <p className="font-semibold">{companyInfo.phone}</p>
                    </div>
                  </a>

                  <button onClick={handleWhatsApp} className="w-full flex items-start gap-3 p-3 rounded-lg hover:bg-accent transition-colors">
                    <MessageCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                    <div className="text-left">
                      <p className="text-sm text-muted-foreground">WhatsApp</p>
                      <p className="font-semibold">{companyInfo.whatsapp}</p>
                    </div>
                  </button>

                  <a href={`mailto:${companyInfo.email}`} className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent transition-colors">
                    <Mail className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-semibold break-all">{companyInfo.email}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 p-3">
                    <MapPin className="text-primary flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-sm text-muted-foreground">Address</p>
                      <p className="font-semibold">{companyInfo.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Office Hours */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Clock className="text-primary" size={20} />
                    Office Hours
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monday - Saturday</span>
                      <span className="font-semibold">9:00 AM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sunday</span>
                      <span className="font-semibold">10:00 AM - 5:00 PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* WhatsApp CTA */}
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-6 text-center">
                  <MessageCircle className="text-green-600 mx-auto mb-3" size={32} />
                  <h3 className="font-semibold mb-2">Prefer WhatsApp?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get instant response on WhatsApp
                  </p>
                  <Button onClick={handleWhatsApp} className="w-full bg-green-600 hover:bg-green-700">
                    Chat on WhatsApp
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-0 bg-muted">
        <div className="container mx-auto px-4">
          <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224092.49454434126!2d77.20902465!3d28.6469327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sGhaziabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Radion Power Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Response Time */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            <strong>Average Response Time:</strong> Within 2 hours during business hours
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;