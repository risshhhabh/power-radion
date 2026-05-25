import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import './SolarSystemIllustrations.css';

const Home = () => {
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.fade-in-up');
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          el.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reusable Sun component
  const SunIllustration = () => (
    <div className="sun-illustration">
      <div className="sun-core"></div>
      <div className="sun-ray sun-ray-1"></div>
      <div className="sun-ray sun-ray-2"></div>
      <div className="sun-ray sun-ray-3"></div>
      <div className="sun-ray sun-ray-4"></div>
    </div>
  );

  // Reusable Solar Panels component
  const SolarPanels = () => (
    <div className="solar-panels-3d">
      <div className="panel panel-1"></div>
      <div className="panel panel-2"></div>
      <div className="panel panel-3"></div>
      <div className="component-label">Solar Panels</div>
    </div>
  );

  // Animated flow line with arrow
  const FlowLine = ({ direction = 'right', color = 'blue', label, dual = false }) => {
    const colorMap = {
      blue: { bg: '#3b82f6', shadow: 'rgba(59, 130, 246, 0.5)' },
      green: { bg: '#22c55e', shadow: 'rgba(34, 197, 94, 0.5)' },
      orange: { bg: '#f97316', shadow: 'rgba(249, 115, 22, 0.5)' }
    };
    const c = colorMap[color];
    
    return (
      <div className={`flow-line-container flow-${direction}`}>
        {label && (
          <div className="flow-label-bubble" style={{ color: c.bg, borderColor: c.bg }}>
            {label}
          </div>
        )}
        <div className="flow-track">
          <div className="flow-arrow-particle" style={{ background: c.bg, boxShadow: `0 0 12px ${c.shadow}` }}></div>
          <div className="flow-arrow-particle" style={{ background: c.bg, boxShadow: `0 0 12px ${c.shadow}`, animationDelay: '0.5s' }}></div>
          <div className="flow-arrow-particle" style={{ background: c.bg, boxShadow: `0 0 12px ${c.shadow}`, animationDelay: '1s' }}></div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?crop=entropy&cs=srgb&fm=jpg&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="mb-6 inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              <span className="text-white text-sm font-medium">No.1 Renewable Energy</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Make the switch to
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                solar energy
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl">
              Harness the sun's potential and reduce your carbon footprint. Discover affordable, sustainable solar solutions designed for a brighter tomorrow.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact">
                <Button size="lg" className="h-14 px-8 text-lg bg-white text-primary hover:bg-gray-100">
                  Get Started
                  <ChevronRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link to="/calculator">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white text-white hover:bg-white/10">
                  Calculate Savings
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* System Types Section - All 3 Stacked Vertically */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 fade-in-up">
            <span className="text-sm uppercase tracking-wider text-primary font-semibold mb-4 block">(03)</span>
            <h2 className="text-4xl md:text-6xl font-light mb-6 text-gray-900">
              We offer smart solar solutions.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the perfect system for your energy needs
            </p>
          </div>

          {/* ON-GRID SYSTEM */}
          <div className="max-w-7xl mx-auto mb-32 fade-in-up">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-8">
                <div className="lg:col-span-1">
                  <div className="text-sm text-primary font-semibold mb-3">/01</div>
                  <h3 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                    On-Grid Solar System
                  </h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Connected directly to the power grid. Excess energy is fed back to the grid through net metering, reducing your bills to near zero.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">₹</div>
                      <div>
                        <div className="font-semibold text-gray-900">Lowest Cost</div>
                        <div className="text-sm text-gray-600">No battery needed</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">↻</div>
                      <div>
                        <div className="font-semibold text-gray-900">Net Metering</div>
                        <div className="text-sm text-gray-600">Earn from excess</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold">90%</div>
                      <div>
                        <div className="font-semibold text-gray-900">Bill Savings</div>
                        <div className="text-sm text-gray-600">Drastic reduction</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <div className="system-illustration ongrid-illustration">
                    <SunIllustration />
                    
                    <div className="system-stage stage-1">
                      <SolarPanels />
                    </div>

                    <FlowLine direction="right" color="blue" label="DC" />

                    <div className="system-stage stage-2">
                      <div className="inverter-3d">
                        <div className="inverter-body">
                          <div className="inverter-screen">
                            <div className="screen-line"></div>
                            <div className="screen-line"></div>
                            <div className="screen-line"></div>
                          </div>
                          <div className="inverter-text">INVERTER</div>
                          <div className="inverter-indicator active"></div>
                        </div>
                        <div className="component-label">Inverter</div>
                      </div>
                    </div>

                    <FlowLine direction="right" color="green" label="AC" />

                    <div className="system-stage stage-3">
                      <div className="home-3d">
                        <div className="home-roof"></div>
                        <div className="home-body">
                          <div className="home-window"></div>
                          <div className="home-window"></div>
                          <div className="home-door"></div>
                        </div>
                        <div className="home-light active"></div>
                        <div className="component-label">Your Home</div>
                      </div>
                    </div>

                    {/* Bottom row - Grid connection */}
                    <div className="grid-connection-row">
                      <FlowLine direction="down-curve" color="green" label="Net Metering" />
                      <div className="power-grid-3d">
                        <div className="grid-tower">
                          <div className="grid-line"></div>
                          <div className="grid-line"></div>
                          <div className="grid-line"></div>
                        </div>
                        <div className="grid-pulse"></div>
                        <div className="component-label">Power Grid</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* OFF-GRID SYSTEM */}
          <div className="max-w-7xl mx-auto mb-32 fade-in-up">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-8">
                <div className="lg:col-span-2 lg:order-1 order-2">
                  <div className="system-illustration offgrid-illustration">
                    <SunIllustration />
                    
                    <div className="system-stage stage-1">
                      <SolarPanels />
                    </div>

                    <FlowLine direction="right" color="blue" label="DC" />

                    <div className="system-stage stage-2">
                      <div className="charge-controller-3d">
                        <div className="controller-body">
                          <div className="controller-display">
                            <div className="display-digit">8</div>
                            <div className="display-digit">8</div>
                            <div className="display-digit">%</div>
                          </div>
                          <div className="controller-text">MPPT</div>
                        </div>
                        <div className="component-label">Controller</div>
                      </div>
                    </div>

                    <FlowLine direction="right" color="orange" label="DC" />

                    <div className="system-stage stage-3">
                      <div className="battery-bank-3d">
                        <div className="battery battery-1">
                          <div className="battery-terminal plus">+</div>
                          <div className="battery-body">
                            <div className="battery-level"></div>
                          </div>
                          <div className="battery-terminal minus">−</div>
                        </div>
                        <div className="battery battery-2">
                          <div className="battery-terminal plus">+</div>
                          <div className="battery-body">
                            <div className="battery-level"></div>
                          </div>
                          <div className="battery-terminal minus">−</div>
                        </div>
                        <div className="battery battery-3">
                          <div className="battery-terminal plus">+</div>
                          <div className="battery-body">
                            <div className="battery-level"></div>
                          </div>
                          <div className="battery-terminal minus">−</div>
                        </div>
                        <div className="component-label">Battery Bank</div>
                      </div>
                    </div>

                    {/* Bottom row - Inverter to Appliances */}
                    <div className="bottom-row">
                      <div className="inverter-3d small-inverter">
                        <div className="inverter-body">
                          <div className="inverter-screen">
                            <div className="screen-line"></div>
                            <div className="screen-line"></div>
                          </div>
                          <div className="inverter-text">INV</div>
                          <div className="inverter-indicator active"></div>
                        </div>
                        <div className="component-label">Inverter</div>
                      </div>
                      
                      <FlowLine direction="right" color="green" label="AC" />

                      <div className="appliances-3d">
                        <div className="appliance fridge"></div>
                        <div className="appliance light-bulb">
                          <div className="bulb"></div>
                          <div className="bulb-glow"></div>
                        </div>
                        <div className="appliance ac-unit"></div>
                        <div className="component-label">Appliances</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-1 lg:order-2 order-1">
                  <div className="text-sm text-primary font-semibold mb-3">/02</div>
                  <h3 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                    Off-Grid Solar System
                  </h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Complete energy independence with battery storage. Perfect for remote locations or areas with unreliable power supply.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold">⚡</div>
                      <div>
                        <div className="font-semibold text-gray-900">100% Independent</div>
                        <div className="text-sm text-gray-600">No grid needed</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">24</div>
                      <div>
                        <div className="font-semibold text-gray-900">24/7 Backup</div>
                        <div className="text-sm text-gray-600">Always powered</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">📍</div>
                      <div>
                        <div className="font-semibold text-gray-900">Remote Ready</div>
                        <div className="text-sm text-gray-600">Anywhere works</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* HYBRID SYSTEM */}
          <div className="max-w-7xl mx-auto fade-in-up">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-8">
                <div className="lg:col-span-1">
                  <div className="text-sm text-primary font-semibold mb-3">/03</div>
                  <h3 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                    Hybrid Solar System
                  </h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Best of both worlds — combines grid connection with battery backup for maximum efficiency and reliability.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold">★</div>
                      <div>
                        <div className="font-semibold text-gray-900">Best of Both</div>
                        <div className="text-sm text-gray-600">Grid + Battery</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">🧠</div>
                      <div>
                        <div className="font-semibold text-gray-900">Smart Control</div>
                        <div className="text-sm text-gray-600">AI optimized</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">✓</div>
                      <div>
                        <div className="font-semibold text-gray-900">Max Reliability</div>
                        <div className="text-sm text-gray-600">Never lose power</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <div className="system-illustration hybrid-illustration">
                    <SunIllustration />
                    
                    <div className="system-stage stage-1">
                      <SolarPanels />
                    </div>

                    <FlowLine direction="right" color="blue" label="DC" />

                    <div className="system-stage stage-2 stage-center">
                      <div className="hybrid-inverter-3d">
                        <div className="hybrid-body">
                          <div className="hybrid-screen">
                            <div className="hybrid-icon">⚡</div>
                            <div className="hybrid-status">SMART</div>
                          </div>
                          <div className="hybrid-text">HYBRID</div>
                          <div className="hybrid-ports">
                            <div className="port-indicator active"></div>
                            <div className="port-indicator active"></div>
                            <div className="port-indicator active"></div>
                          </div>
                        </div>
                        <div className="component-label">Hybrid Inverter</div>
                      </div>
                    </div>

                    <FlowLine direction="right" color="green" label="AC" />

                    <div className="system-stage stage-3">
                      <div className="home-3d">
                        <div className="home-roof"></div>
                        <div className="home-body">
                          <div className="home-window"></div>
                          <div className="home-window"></div>
                          <div className="home-door"></div>
                        </div>
                        <div className="home-light active"></div>
                        <div className="component-label">Your Home</div>
                      </div>
                    </div>

                    {/* Bottom row - Battery and Grid */}
                    <div className="bottom-row-hybrid">
                      <div className="battery-bank-3d compact">
                        <div className="battery battery-1">
                          <div className="battery-terminal plus">+</div>
                          <div className="battery-body">
                            <div className="battery-level"></div>
                          </div>
                          <div className="battery-terminal minus">−</div>
                        </div>
                        <div className="battery battery-2">
                          <div className="battery-terminal plus">+</div>
                          <div className="battery-body">
                            <div className="battery-level"></div>
                          </div>
                          <div className="battery-terminal minus">−</div>
                        </div>
                        <div className="component-label">Battery</div>
                      </div>

                      <div className="power-grid-3d compact-grid">
                        <div className="grid-tower">
                          <div className="grid-line"></div>
                          <div className="grid-line"></div>
                          <div className="grid-line"></div>
                        </div>
                        <div className="grid-pulse"></div>
                        <div className="component-label">Grid</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Large Image Split Section */}
      <section className="relative min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
          <div 
            className="relative h-96 lg:h-auto bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/16427010/pexels-photo-16427010.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940')`
            }}
          >
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          
          <div className="flex items-center justify-center p-8 md:p-16 bg-gray-50">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-light mb-8 text-gray-900">
                Through solar energy. We're here to guide you every step of the way
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                — from consultation to installation and beyond.
              </p>
              <Link to="/about">
                <Button size="lg">
                  Learn About Us
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-light mb-8">
            Ready to start saving?
          </h2>
          <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto opacity-90">
            Get a free consultation and customized solar proposal today.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/calculator">
              <Button size="lg" variant="secondary" className="h-16 px-10 text-lg">
                Calculate Savings
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="h-16 px-10 text-lg border-white text-white hover:bg-white hover:text-primary">
                Get Free Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .fade-in-up {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .fade-in-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
};

export default Home;
