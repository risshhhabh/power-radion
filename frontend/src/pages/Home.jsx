import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import './SolarSystemIllustrations.css';

const Home = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeSystem, setActiveSystem] = useState('ongrid');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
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

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section - Full Screen Split Design */}
      <section className="relative h-screen flex items-center">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?crop=entropy&cs=srgb&fm=jpg&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `translateY(${scrollY * 0.5}px)`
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

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* System Types with Beautiful 3D Illustrations */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in-up">
            <span className="text-sm uppercase tracking-wider text-primary font-semibold mb-4 block">(03)</span>
            <h2 className="text-4xl md:text-6xl font-light mb-6">
              We offer smart solar solutions.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect system for your energy needs
            </p>
          </div>

          {/* System Selector */}
          <div className="flex justify-center gap-4 mb-16 flex-wrap">
            <button
              onClick={() => setActiveSystem('ongrid')}
              className={`px-8 py-3 rounded-full text-lg font-medium transition-all ${
                activeSystem === 'ongrid'
                  ? 'bg-primary text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              On-Grid System
            </button>
            <button
              onClick={() => setActiveSystem('offgrid')}
              className={`px-8 py-3 rounded-full text-lg font-medium transition-all ${
                activeSystem === 'offgrid'
                  ? 'bg-primary text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              Off-Grid System
            </button>
            <button
              onClick={() => setActiveSystem('hybrid')}
              className={`px-8 py-3 rounded-full text-lg font-medium transition-all ${
                activeSystem === 'hybrid'
                  ? 'bg-primary text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              Hybrid System
            </button>
          </div>

          {/* On-Grid System Illustration */}
          {activeSystem === 'ongrid' && (
            <div className="max-w-6xl mx-auto fade-in-up">
              <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
                <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
                  On-Grid Solar System
                </h3>
                
                <div className="solar-system-container">
                  {/* Sun */}
                  <div className="sun-illustration">
                    <div className="sun-core"></div>
                    <div className="sun-ray sun-ray-1"></div>
                    <div className="sun-ray sun-ray-2"></div>
                    <div className="sun-ray sun-ray-3"></div>
                    <div className="sun-ray sun-ray-4"></div>
                  </div>

                  {/* Solar Panels */}
                  <div className="solar-panels-3d">
                    <div className="panel panel-1"></div>
                    <div className="panel panel-2"></div>
                    <div className="panel panel-3"></div>
                    <div className="panel-label">Solar Panels</div>
                  </div>

                  {/* Energy Flow Line - DC */}
                  <div className="energy-flow flow-dc">
                    <div className="flow-particle"></div>
                    <div className="flow-particle" style={{ animationDelay: '0.5s' }}></div>
                    <div className="flow-particle" style={{ animationDelay: '1s' }}></div>
                    <span className="flow-label">DC</span>
                  </div>

                  {/* Inverter */}
                  <div className="inverter-3d">
                    <div className="inverter-body">
                      <div className="inverter-screen">
                        <div className="screen-line"></div>
                        <div className="screen-line"></div>
                        <div className="screen-line"></div>
                      </div>
                      <div className="inverter-text">INVERTER</div>
                      <div className="inverter-indicator"></div>
                    </div>
                    <div className="inverter-label">Inverter</div>
                  </div>

                  {/* Energy Flow Line - AC */}
                  <div className="energy-flow flow-ac">
                    <div className="flow-particle-green"></div>
                    <div className="flow-particle-green" style={{ animationDelay: '0.5s' }}></div>
                    <div className="flow-particle-green" style={{ animationDelay: '1s' }}></div>
                    <span className="flow-label-green">AC</span>
                  </div>

                  {/* Distribution Box */}
                  <div className="distribution-box">
                    <div className="box-body">
                      <div className="box-switch"></div>
                      <div className="box-switch"></div>
                      <div className="box-switch"></div>
                    </div>
                    <div className="box-label">Distribution</div>
                  </div>

                  {/* Connection to Home */}
                  <div className="energy-flow flow-to-home">
                    <div className="flow-particle-green"></div>
                    <div className="flow-particle-green" style={{ animationDelay: '0.7s' }}></div>
                  </div>

                  {/* Home Illustration */}
                  <div className="home-3d">
                    <div className="home-roof"></div>
                    <div className="home-body">
                      <div className="home-window"></div>
                      <div className="home-window"></div>
                      <div className="home-door"></div>
                    </div>
                    <div className="home-light"></div>
                    <div className="home-label">Your Home</div>
                  </div>

                  {/* Connection to Grid */}
                  <div className="energy-flow flow-to-grid">
                    <div className="flow-particle-green"></div>
                    <div className="flow-particle-green" style={{ animationDelay: '0.5s' }}></div>
                    <span className="flow-label-green">Net Metering</span>
                  </div>

                  {/* Power Grid */}
                  <div className="power-grid-3d">
                    <div className="grid-tower">
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                    </div>
                    <div className="grid-pulse"></div>
                    <div className="grid-label">Power Grid</div>
                  </div>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-blue-50 rounded-xl">
                    <div className="text-2xl font-bold text-blue-600 mb-2">Lowest Cost</div>
                    <p className="text-sm text-gray-600">No battery required</p>
                  </div>
                  <div className="text-center p-6 bg-green-50 rounded-xl">
                    <div className="text-2xl font-bold text-green-600 mb-2">Net Metering</div>
                    <p className="text-sm text-gray-600">Earn from excess power</p>
                  </div>
                  <div className="text-center p-6 bg-purple-50 rounded-xl">
                    <div className="text-2xl font-bold text-purple-600 mb-2">90% Savings</div>
                    <p className="text-sm text-gray-600">On electricity bills</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Off-Grid System Illustration */}
          {activeSystem === 'offgrid' && (
            <div className="max-w-6xl mx-auto fade-in-up">
              <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
                <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
                  Off-Grid Solar System
                </h3>
                
                <div className="solar-system-container offgrid-layout">
                  {/* Sun */}
                  <div className="sun-illustration">
                    <div className="sun-core"></div>
                    <div className="sun-ray sun-ray-1"></div>
                    <div className="sun-ray sun-ray-2"></div>
                    <div className="sun-ray sun-ray-3"></div>
                    <div className="sun-ray sun-ray-4"></div>
                  </div>

                  {/* Solar Panels */}
                  <div className="solar-panels-3d">
                    <div className="panel panel-1"></div>
                    <div className="panel panel-2"></div>
                    <div className="panel panel-3"></div>
                    <div className="panel-label">Solar Panels</div>
                  </div>

                  {/* Energy Flow - DC */}
                  <div className="energy-flow flow-dc-offgrid">
                    <div className="flow-particle"></div>
                    <div className="flow-particle" style={{ animationDelay: '0.5s' }}></div>
                    <span className="flow-label">DC</span>
                  </div>

                  {/* Charge Controller */}
                  <div className="charge-controller-3d">
                    <div className="controller-body">
                      <div className="controller-display">
                        <div className="display-digit">8</div>
                        <div className="display-digit">8</div>
                        <div className="display-digit">%</div>
                      </div>
                      <div className="controller-text">MPPT</div>
                    </div>
                    <div className="controller-label">Charge Controller</div>
                  </div>

                  {/* Flow to Battery */}
                  <div className="energy-flow flow-to-battery">
                    <div className="flow-particle-orange"></div>
                    <div className="flow-particle-orange" style={{ animationDelay: '0.6s' }}></div>
                  </div>

                  {/* Battery Bank */}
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
                    <div className="battery-label">Battery Bank</div>
                  </div>

                  {/* Flow to Inverter */}
                  <div className="energy-flow flow-battery-inverter">
                    <div className="flow-particle"></div>
                    <div className="flow-particle" style={{ animationDelay: '0.5s' }}></div>
                  </div>

                  {/* Inverter */}
                  <div className="inverter-3d offgrid-inverter">
                    <div className="inverter-body">
                      <div className="inverter-screen">
                        <div className="screen-line"></div>
                        <div className="screen-line"></div>
                        <div className="screen-line"></div>
                      </div>
                      <div className="inverter-text">INVERTER</div>
                      <div className="inverter-indicator active"></div>
                    </div>
                    <div className="inverter-label">Inverter</div>
                  </div>

                  {/* Flow to Appliances */}
                  <div className="energy-flow flow-to-appliances">
                    <div className="flow-particle-green"></div>
                    <div className="flow-particle-green" style={{ animationDelay: '0.7s' }}></div>
                    <span className="flow-label-green">AC</span>
                  </div>

                  {/* Home Appliances */}
                  <div className="appliances-3d">
                    <div className="appliance fridge">
                      <div className="fridge-body"></div>
                      <div className="fridge-door"></div>
                    </div>
                    <div className="appliance light-bulb">
                      <div className="bulb"></div>
                      <div className="bulb-glow"></div>
                    </div>
                    <div className="appliance ac-unit">
                      <div className="ac-body"></div>
                    </div>
                    <div className="appliances-label">Electrical Appliances</div>
                  </div>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-orange-50 rounded-xl">
                    <div className="text-2xl font-bold text-orange-600 mb-2">100% Independent</div>
                    <p className="text-sm text-gray-600">No grid connection needed</p>
                  </div>
                  <div className="text-center p-6 bg-blue-50 rounded-xl">
                    <div className="text-2xl font-bold text-blue-600 mb-2">24/7 Power</div>
                    <p className="text-sm text-gray-600">Battery backup always</p>
                  </div>
                  <div className="text-center p-6 bg-green-50 rounded-xl">
                    <div className="text-2xl font-bold text-green-600 mb-2">Remote Areas</div>
                    <p className="text-sm text-gray-600">Perfect for off-grid locations</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Hybrid System Illustration */}
          {activeSystem === 'hybrid' && (
            <div className="max-w-6xl mx-auto fade-in-up">
              <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
                <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
                  Hybrid Solar System
                </h3>
                
                <div className="solar-system-container hybrid-layout">
                  {/* Sun */}
                  <div className="sun-illustration">
                    <div className="sun-core"></div>
                    <div className="sun-ray sun-ray-1"></div>
                    <div className="sun-ray sun-ray-2"></div>
                    <div className="sun-ray sun-ray-3"></div>
                    <div className="sun-ray sun-ray-4"></div>
                  </div>

                  {/* Solar Panels */}
                  <div className="solar-panels-3d">
                    <div className="panel panel-1"></div>
                    <div className="panel panel-2"></div>
                    <div className="panel panel-3"></div>
                    <div className="panel-label">Solar Panels</div>
                  </div>

                  {/* Flow to Hybrid Inverter */}
                  <div className="energy-flow flow-dc-hybrid">
                    <div className="flow-particle"></div>
                    <div className="flow-particle" style={{ animationDelay: '0.5s' }}></div>
                    <span className="flow-label">DC</span>
                  </div>

                  {/* Hybrid Inverter */}
                  <div className="hybrid-inverter-3d">
                    <div className="hybrid-body">
                      <div className="hybrid-screen">
                        <div className="hybrid-icon">⚡</div>
                        <div className="hybrid-status">SMART</div>
                      </div>
                      <div className="hybrid-text">HYBRID INVERTER</div>
                      <div className="hybrid-ports">
                        <div className="port-indicator active"></div>
                        <div className="port-indicator active"></div>
                        <div className="port-indicator active"></div>
                      </div>
                    </div>
                    <div className="hybrid-label">Hybrid Inverter</div>
                  </div>

                  {/* Flow to Battery */}
                  <div className="energy-flow flow-hybrid-battery">
                    <div className="flow-particle-orange"></div>
                    <div className="flow-particle-orange" style={{ animationDelay: '0.6s' }}></div>
                  </div>

                  {/* Battery */}
                  <div className="battery-bank-3d hybrid-battery">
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
                    <div className="battery-label">Battery Backup</div>
                  </div>

                  {/* Flow to Grid */}
                  <div className="energy-flow flow-hybrid-grid">
                    <div className="flow-particle-green"></div>
                    <div className="flow-particle-green" style={{ animationDelay: '0.5s' }}></div>
                  </div>

                  {/* Power Grid */}
                  <div className="power-grid-3d hybrid-grid">
                    <div className="grid-tower">
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                      <div className="grid-line"></div>
                    </div>
                    <div className="grid-pulse"></div>
                    <div className="grid-label">Power Grid</div>
                  </div>

                  {/* Flow to Home */}
                  <div className="energy-flow flow-hybrid-home">
                    <div className="flow-particle-green"></div>
                    <div className="flow-particle-green" style={{ animationDelay: '0.7s' }}></div>
                    <span className="flow-label-green">AC</span>
                  </div>

                  {/* Home */}
                  <div className="home-3d hybrid-home">
                    <div className="home-roof"></div>
                    <div className="home-body">
                      <div className="home-window"></div>
                      <div className="home-window"></div>
                      <div className="home-door"></div>
                    </div>
                    <div className="home-light active"></div>
                    <div className="home-label">Your Home</div>
                  </div>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-purple-50 rounded-xl">
                    <div className="text-2xl font-bold text-purple-600 mb-2">Best of Both</div>
                    <p className="text-sm text-gray-600">Grid + Battery backup</p>
                  </div>
                  <div className="text-center p-6 bg-blue-50 rounded-xl">
                    <div className="text-2xl font-bold text-blue-600 mb-2">Smart Control</div>
                    <p className="text-sm text-gray-600">Intelligent power management</p>
                  </div>
                  <div className="text-center p-6 bg-green-50 rounded-xl">
                    <div className="text-2xl font-bold text-green-600 mb-2">Maximum Reliability</div>
                    <p className="text-sm text-gray-600">Never run out of power</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Large Image Split Section */}
      <section className="relative h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          <div 
            className="relative h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/16427010/pexels-photo-16427010.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940')`
            }}
          >
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          
          <div className="flex items-center justify-center p-8 md:p-16 bg-gray-50">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-light mb-8">
                Through solar energy. We're here to guide you every step of the way
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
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
