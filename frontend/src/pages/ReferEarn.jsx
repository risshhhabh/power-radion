import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Check, Zap, Shield, Banknote, Clock, Lock, Gift, Users, Briefcase, Home as HomeIcon, GraduationCap, Heart, TrendingUp, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { companyInfo } from '../mock';
import { useToast } from '../hooks/use-toast';
import { submitToSheets } from '../lib/submitToSheets';

const ReferEarn = () => {
  const { toast } = useToast();
  const [submittedName, setSubmittedName] = useState('');
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    city: '',
    network: '',
    notes: ''
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.mobile || !form.city || !form.network) {
      toast({ title: 'Please fill all required fields', variant: 'destructive' });
      return;
    }
    const firstName = form.name.split(' ')[0];
    submitToSheets('referral', {
      name: form.name,
      mobile: form.mobile,
      city: form.city,
      network: form.network,
      notes: form.notes,
    });
    setSubmittedName(firstName);
    toast({
      title: 'Welcome to the Partner Programme! 🎉',
      description: `Thanks ${firstName}, our team will reach out within 24 hours.`
    });
    setForm({ name: '', mobile: '', city: '', network: '', notes: '' });
  };

  const resetSubmitted = () => setSubmittedName('');

  const handleWhatsApp = () => {
    const phone = companyInfo.whatsapp.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent("Hi Radion Power! I'm interested in joining your Partner Programme. Please share details.");
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  };

  const partnerTypes = [
    { icon: <Zap size={24} />, title: 'Electricians & Contractors', desc: "You're already inside homes and offices. When a client asks about solar or rising bills, refer them to us and earn on top of your regular work." },
    { icon: <HomeIcon size={24} />, title: 'Real Estate Agents & Builders', desc: 'Buyers love solar-ready homes. Add Radion Power to your offering and earn a referral commission on every buyer or project you send our way.' },
    { icon: <Briefcase size={24} />, title: 'CAs & Financial Advisors', desc: 'Your clients trust your advice on saving money. Solar gives them tax benefits plus long-term savings. Refer them and we\'ll handle the numbers.' },
    { icon: <Users size={24} />, title: 'Housing Society Members', desc: 'One conversation in your resident group can turn into 20 installations. Society-level referrals get priority service and enhanced commission rates.' },
    { icon: <Sparkles size={24} />, title: 'Content Creators & Influencers', desc: 'Talk about solar on your channel or page. Share your referral link. Earn every time one of your followers books a site visit through you.' },
    { icon: <TrendingUp size={24} />, title: 'Shop Owners & Local Businesses', desc: 'Your customers talk to you every day. If they mention high electricity bills, point them to Radion Power. A five-second conversation can earn you serious money.' },
    { icon: <GraduationCap size={24} />, title: 'Teachers & Community Leaders', desc: 'People in your circles follow your lead. Spread the word about solar savings and government subsidies — earn a commission for every person who acts on it.' },
    { icon: <Heart size={24} />, title: 'Friends & Family', desc: 'You don\'t need a title or a business. If your neighbour, relative, or anyone in your contact list is thinking about solar — refer them and earn.' }
  ];

  const whyUs = [
    { icon: <Banknote size={28} />, title: 'Guaranteed commission, no fine print', desc: 'You get paid on every successful installation. No conditions, no minimum targets, no hidden clauses.' },
    { icon: <Shield size={28} />, title: 'We do all the work after the referral', desc: 'Site visit, design, subsidy filing, installation, DISCOM approval — all on us. You just make the introduction.' },
    { icon: <Clock size={28} />, title: 'Fast payouts — 7 days after install', desc: 'No waiting for months. Once the system is commissioned, your payment is processed within the week.' },
    { icon: <Lock size={28} />, title: 'Your lead is protected', desc: 'Once you refer someone, that lead is tagged to you. Even if they take time to decide, your commission is secured.' },
    { icon: <Gift size={28} />, title: 'No registration fee, no investment', desc: 'Joining is completely free. There\'s nothing to buy, no kit to purchase, no upfront cost of any kind.' }
  ];

  const testimonials = [
    {
      initials: 'RV', name: 'Rajesh Verma', role: 'Electrician, Indirapuram',
      quote: 'Maine apne ek client ko refer kiya tha jinka bijli bill bahut zyada aa raha tha. Radion ki team ne sab handle kiya. Mujhe sirf wait karna tha. Commission seedha account mein aaya, koi jhanjhat nahi.'
    },
    {
      initials: 'PS', name: 'Priya Sharma', role: 'Real estate agent, Noida',
      quote: 'I mentioned Radion to three buyers who were asking about solar. All three went ahead. The process was smooth for them and the payouts for me were on time. I\'ve made this a standard part of my service now.'
    },
    {
      initials: 'AK', name: 'Anil Kumar', role: 'Secretary, Sunrise Heights Society, Ghaziabad',
      quote: 'Hamari society mein maine ek meeting rakhi solar ke baare mein. 11 families ne install karaya. Radion ne poora subsidy process bhi handle kiya. Residents khush hain aur mujhe bhi extra income ho gayi.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary/5 via-cyan-50 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-20 -right-20 w-96 h-96 bg-cyan-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 -left-20 w-96 h-96 bg-blue-200 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Partner Programme</Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light mb-6 text-gray-900 leading-tight">
              Partner with us. <span className="font-bold text-primary">Earn on every installation.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              No investment. No targets. Just refer someone who needs solar, and we take care of everything else. <strong>You earn when they go live.</strong>
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#join-form">
                <Button size="lg" className="h-14 px-8 text-lg" data-testid="hero-become-partner-btn">
                  Become a partner
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </a>
              <Button size="lg" variant="outline" onClick={handleWhatsApp} className="h-14 px-8 text-lg gap-2">
                <MessageCircle size={20} />
                WhatsApp us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">How it works</Badge>
            <h2 className="text-3xl md:text-5xl font-light mb-4 text-gray-900">
              Three steps, that's it
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              You share a name. We do the work. You get paid.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: '1', title: 'Share a lead', desc: 'Know someone who wants to go solar? Send us their name and number. WhatsApp, call, or fill the form below — whatever works for you.' },
              { num: '2', title: 'We handle everything', desc: 'Our team visits, designs the system, handles the PM Surya Ghar subsidy paperwork, and completes the installation end to end.' },
              { num: '3', title: 'You get paid', desc: 'Once the system is live, your commission is credited directly to your account within 7 working days. No chasing. No delays.' }
            ].map((step, i) => (
              <Card key={i} className="relative overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-t-primary">
                <CardContent className="p-8">
                  <div className="absolute top-4 right-4 text-7xl font-bold text-primary/10">
                    {step.num}
                  </div>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white text-xl font-bold mb-4 relative z-10">
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold mb-3 relative z-10">{step.title}</h3>
                  <p className="text-gray-600 relative z-10">{step.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Who can partner */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Who can partner</Badge>
            <h2 className="text-3xl md:text-5xl font-light mb-4 text-gray-900">
              If you know people, you qualify
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our best partners are not salespeople. They're trusted faces in their community.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {partnerTypes.map((p, i) => (
              <Card key={i} className="hover:shadow-lg hover:-translate-y-1 transition-all border border-gray-100">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                    {p.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{p.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Radion Power */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Why Radion Power</Badge>
            <h2 className="text-3xl md:text-5xl font-light mb-4 text-gray-900">
              What makes us different to partner with
            </h2>
          </div>

          <div className="max-w-5xl mx-auto space-y-4">
            {whyUs.map((w, i) => (
              <Card key={i} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-cyan-100 text-primary flex items-center justify-center flex-shrink-0">
                      {w.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-gray-900">{w.title}</h3>
                      <p className="text-gray-600">{w.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">What partners say</Badge>
            <h2 className="text-3xl md:text-5xl font-light mb-4 text-gray-900">
              Real people, real earnings
            </h2>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card key={i} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-cyan-600 text-white font-bold flex items-center justify-center text-lg flex-shrink-0">
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">{t.name}</div>
                      <div className="text-sm text-gray-500">{t.role}</div>
                    </div>
                  </div>
                  <p className="text-gray-700 italic leading-relaxed">"{t.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Form */}
      <section id="join-form" className="py-20 md:py-28 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">Join the programme</Badge>
              <h2 className="text-3xl md:text-5xl font-light mb-4 text-gray-900">
                Become a <span className="font-bold text-primary">Radion Power</span> partner
              </h2>
              <p className="text-lg text-gray-600">
                Fill in your details and we'll reach out within 24 hours.
              </p>
            </div>

            <Card className="shadow-2xl border-2 border-gray-100">
              <CardContent className="p-8 md:p-10">
                {submittedName ? (
                  <div className="text-center py-6" data-testid="partner-form-success">
                    <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 animate-scale-in">
                      <CheckCircle2 size={44} strokeWidth={2.2} />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-light text-gray-900 mb-3">
                      Welcome, <span className="italic font-serif text-emerald-600">{submittedName}</span>!
                    </h3>
                    <p className="text-gray-600 text-base md:text-lg mb-2">
                      You&apos;ve been added to the Radion Power Partner Programme.
                    </p>
                    <p className="text-gray-500 text-sm md:text-base mb-8 max-w-md mx-auto">
                      Our partner team will call you within <strong>24 hours</strong> with your onboarding kit, referral link and commission details.
                    </p>
                    <Button
                      variant="outline"
                      onClick={resetSubmitted}
                      data-testid="partner-form-submit-another"
                    >
                      Register another partner
                    </Button>
                  </div>
                ) : (
                <>
                <form onSubmit={handleSubmit} className="space-y-5" data-testid="partner-join-form">
                  <div>
                    <Label htmlFor="name" className="text-base font-medium">Your name *</Label>
                    <Input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Full name" className="mt-2 h-12 text-base" data-testid="form-name-input" required />
                  </div>

                  <div>
                    <Label htmlFor="mobile" className="text-base font-medium">Mobile number *</Label>
                    <Input id="mobile" name="mobile" value={form.mobile} onChange={handleChange} placeholder="+91 98765 43210" type="tel" className="mt-2 h-12 text-base" data-testid="form-mobile-input" required />
                  </div>

                  <div>
                    <Label htmlFor="city" className="text-base font-medium">City / Area *</Label>
                    <Input id="city" name="city" value={form.city} onChange={handleChange} placeholder="e.g. Indirapuram, Ghaziabad" className="mt-2 h-12 text-base" data-testid="form-city-input" required />
                  </div>

                  <div>
                    <Label htmlFor="network" className="text-base font-medium">How do you know people who might want solar? *</Label>
                    <Input id="network" name="network" value={form.network} onChange={handleChange} placeholder="e.g. I'm an electrician, real estate agent, society member..." className="mt-2 h-12 text-base" data-testid="form-network-input" required />
                  </div>

                  <div>
                    <Label htmlFor="notes" className="text-base font-medium">Anything else you want to tell us? <span className="text-gray-400 font-normal">(optional)</span></Label>
                    <Textarea id="notes" name="notes" value={form.notes} onChange={handleChange} placeholder="Tell us about your network or how you'd like to refer..." className="mt-2 min-h-[100px] text-base" data-testid="form-notes-input" />
                  </div>

                  <Button type="submit" size="lg" className="w-full h-14 text-lg gap-2" data-testid="form-submit-btn">
                    <Send size={20} />
                    Submit & join the programme
                  </Button>
                </form>

                <div className="text-center mt-6 pt-6 border-t border-gray-100">
                  <p className="text-sm text-gray-500 mb-3">or reach us directly</p>
                  <button
                    onClick={handleWhatsApp}
                    className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold transition-colors"
                    data-testid="form-whatsapp-link"
                  >
                    <MessageCircle size={20} />
                    Chat with us on WhatsApp
                  </button>
                </div>
                </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-light mb-6">
            One referral can change someone's electricity bill forever.
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            And earn you a commission while you're at it.
          </p>
          <a href="#join-form">
            <Button size="lg" variant="secondary" className="h-14 px-10 text-lg">
              Start earning today
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default ReferEarn;
