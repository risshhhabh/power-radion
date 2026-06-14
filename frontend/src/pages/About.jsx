import React from 'react';
import { Award, Target, Users, Zap, Shield, TrendingUp } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
  const values = [
    {
      icon: <Shield size={32} />,
      title: "Trust & Transparency",
      description: "We believe in honest communication and transparent pricing. No hidden costs, no surprises."
    },
    {
      icon: <Award size={32} />,
      title: "Quality First",
      description: "We work only with TATA Power Solar — India's most trusted name in solar — and maintain the highest installation standards."
    },
    {
      icon: <Users size={32} />,
      title: "Customer Focused",
      description: "Your satisfaction is our priority. We provide lifetime support for all installations."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Innovation",
      description: "We stay updated with the latest solar technology and government policies to serve you better."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4" data-testid="about-hero-badge">About Us</Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              Powering India with Clean, Renewable Energy
            </h1>
            <p className="text-base md:text-xl text-muted-foreground">
              Radion Power is India's trusted solar EPC partner, committed to making solar energy accessible, affordable, and hassle-free for every home and business across the country.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1668097613572-40b7c11c8727?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Solar Installation"
                className="rounded-lg shadow-xl w-full h-72 md:h-[500px] object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6">
                Our Story
              </h2>
              <div className="space-y-3 md:space-y-4 text-muted-foreground text-base md:text-lg">
                <p>
                  Founded with a vision to transform India into a solar-powered nation, Radion Power has been at the forefront of the renewable energy revolution for over three decades.
                </p>
                <p>
                  What started as a small team of passionate engineers has grown into one of India's most trusted solar EPC companies. We've completed thousands of installations across residential, commercial, and industrial sectors — from metros to small towns.
                </p>
                <p>
                  As an authorised partner of TATA Power Solar, we bring you world-class products backed by India's most respected industrial brand — supported by our own expert installation and lifetime service team.
                </p>
                <p>
                  We are UPNEDA-registered and PM Surya Ghar approved, fully equipped to help you access central and state government subsidies — making solar energy more affordable than ever across every state and DISCOM in India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <Card className="border-t-4 border-t-primary">
              <CardContent className="p-6 md:p-8">
                <Target className="text-primary mb-4" size={40} />
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To make clean, renewable solar energy accessible and affordable to every home and business across India. We strive to deliver exceptional quality, service, and value in every project we undertake — from metro cities to remote villages.
                </p>
              </CardContent>
            </Card>
            <Card className="border-t-4 border-t-primary">
              <CardContent className="p-6 md:p-8">
                <Zap className="text-primary mb-4" size={40} />
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be India's leading solar energy solutions provider, recognised for our commitment to quality, innovation, and customer satisfaction. We envision a future where every rooftop in India generates clean, sustainable power.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-12">
            <Badge className="mb-4">Our Values</Badge>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
              What Drives Us
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              Our core values guide every decision we make and every project we undertake.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-5 md:p-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 text-primary mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
