import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, ChevronLeft, ChevronRight as ChevRight, Phone, User, Mail, MapPin, Home as HomeIcon, Send, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { testimonials } from '../mock';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner';
import { submitToSheets } from '../lib/submitToSheets';
import './SolarSystemIllustrations.css';
import './HomeEditorial.css';

// State → cities mapping. Cities are filtered by selected state.
const STATE_CITIES = {
  'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Tirupati', 'Rajahmundry', 'Kakinada', 'Anantapur', 'Other'],
  'Arunachal Pradesh': ['Itanagar', 'Naharlagun', 'Pasighat', 'Tawang', 'Other'],
  'Assam': ['Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat', 'Tezpur', 'Nagaon', 'Tinsukia', 'Other'],
  'Bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga', 'Purnia', 'Bihar Sharif', 'Ara', 'Other'],
  'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Durg', 'Rajnandgaon', 'Other'],
  'Delhi': ['New Delhi', 'Delhi (NCT)', 'Dwarka', 'Rohini', 'Saket', 'Karol Bagh', 'Other'],
  'Goa': ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda', 'Other'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Gandhinagar', 'Junagadh', 'Anand', 'Other'],
  'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Karnal', 'Rohtak', 'Hisar', 'Sonipat', 'Panchkula', 'Other'],
  'Himachal Pradesh': ['Shimla', 'Dharamshala', 'Solan', 'Mandi', 'Kullu', 'Manali', 'Other'],
  'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh', 'Deoghar', 'Other'],
  'Karnataka': ['Bengaluru', 'Mysuru', 'Hubballi', 'Mangaluru', 'Belagavi', 'Tumakuru', 'Davangere', 'Ballari', 'Other'],
  'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Kannur', 'Alappuzha', 'Palakkad', 'Other'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Rewa', 'Other'],
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Thane', 'Solapur', 'Kolhapur', 'Navi Mumbai', 'Amravati', 'Other'],
  'Manipur': ['Imphal', 'Thoubal', 'Bishnupur', 'Other'],
  'Meghalaya': ['Shillong', 'Tura', 'Jowai', 'Other'],
  'Mizoram': ['Aizawl', 'Lunglei', 'Champhai', 'Other'],
  'Nagaland': ['Kohima', 'Dimapur', 'Mokokchung', 'Other'],
  'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur', 'Puri', 'Balasore', 'Other'],
  'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali', 'Pathankot', 'Other'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner', 'Alwar', 'Bharatpur', 'Sikar', 'Other'],
  'Sikkim': ['Gangtok', 'Namchi', 'Geyzing', 'Other'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Tiruppur', 'Erode', 'Vellore', 'Other'],
  'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Other'],
  'Tripura': ['Agartala', 'Udaipur (Tripura)', 'Dharmanagar', 'Other'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Ghaziabad', 'Agra', 'Varanasi', 'Meerut', 'Allahabad (Prayagraj)', 'Bareilly', 'Aligarh', 'Moradabad', 'Noida', 'Gorakhpur', 'Other'],
  'Uttarakhand': ['Dehradun', 'Haridwar', 'Rishikesh', 'Roorkee', 'Nainital', 'Haldwani', 'Other'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Bardhaman', 'Malda', 'Other'],
  'Chandigarh': ['Chandigarh', 'Other'],
  'Jammu & Kashmir': ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Other'],
  'Ladakh': ['Leh', 'Kargil', 'Other'],
  'Puducherry': ['Puducherry', 'Karaikal', 'Yanam', 'Other'],
  'Andaman & Nicobar': ['Port Blair', 'Other'],
  'Dadra & Nagar Haveli and Daman & Diu': ['Silvassa', 'Daman', 'Diu', 'Other'],
  'Lakshadweep': ['Kavaratti', 'Other'],
};

const INDIAN_STATES = Object.keys(STATE_CITIES).sort();

// Animated counter that ticks from 0 → target the first time it enters the viewport.
const SavingsCounter = ({ target, className }) => {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || startedRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            const duration = 2200;
            const start = performance.now();
            const tick = (now) => {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              // ease-out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.round(eased * target));
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  // Indian number format (lakhs, crores)
  const formatted = value.toLocaleString('en-IN');

  return (
    <span ref={ref} className={className} data-testid="cta-savings-counter">
      {formatted}
    </span>
  );
};

const PROPERTY_TYPES = [
  'Residential (House / Villa)',
  'Apartment / Society',
  'Commercial Shop / Office',
  'Industrial / Factory',
  'Agricultural / Farm',
  'Educational Institution',
  'Other'
];

const Home = () => {
  const [activeSystem, setActiveSystem] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    state: '',
    propertyType: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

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

  // Auto-rotate the mobile testimonials carousel every 5 s.
  // Pauses while the user is mid-swipe (touchStartX is set).
  const touchStartXRef = useRef(null);
  const touchDeltaXRef = useRef(0);
  useEffect(() => {
    const id = setInterval(() => {
      if (touchStartXRef.current === null) {
        setTestimonialIdx((i) => (i + 1) % testimonials.length);
      }
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const goTestimonial = (delta) =>
    setTestimonialIdx((i) => (i + delta + testimonials.length) % testimonials.length);

  const onTestimonialTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchDeltaXRef.current = 0;
  };
  const onTestimonialTouchMove = (e) => {
    if (touchStartXRef.current === null) return;
    touchDeltaXRef.current = e.touches[0].clientX - touchStartXRef.current;
  };
  const onTestimonialTouchEnd = () => {
    const d = touchDeltaXRef.current;
    if (Math.abs(d) > 40) {
      goTestimonial(d < 0 ? 1 : -1);
    }
    touchStartXRef.current = null;
    touchDeltaXRef.current = 0;
  };

  // ============ 3D ILLUSTRATION SUB-COMPONENTS ============
  const SunIllustration = () => (
    <div className="sun-illustration">
      <div className="sun-core"></div>
      <div className="sun-ray sun-ray-1"></div>
      <div className="sun-ray sun-ray-2"></div>
      <div className="sun-ray sun-ray-3"></div>
      <div className="sun-ray sun-ray-4"></div>
    </div>
  );

  const SolarPanels = () => (
    <div className="solar-panels-3d">
      <div className="panel panel-1"></div>
      <div className="panel panel-2"></div>
      <div className="panel panel-3"></div>
      <div className="component-label">Solar Panels</div>
    </div>
  );

  const HFlow = ({ color = 'blue', label, direction = 'right' }) => {
    const colorMap = { blue: '#3b82f6', green: '#22c55e', orange: '#f97316' };
    return (
      <div className={`h-flow h-flow-${direction}`}>
        {label && (
          <div className="h-flow-label" style={{ color: colorMap[color], borderColor: colorMap[color] }}>{label}</div>
        )}
        <div className="h-flow-track">
          <div className="h-flow-particle" style={{ background: colorMap[color], boxShadow: `0 0 10px ${colorMap[color]}` }}></div>
          <div className="h-flow-particle" style={{ background: colorMap[color], boxShadow: `0 0 10px ${colorMap[color]}`, animationDelay: '0.7s' }}></div>
          <div className="h-flow-particle" style={{ background: colorMap[color], boxShadow: `0 0 10px ${colorMap[color]}`, animationDelay: '1.4s' }}></div>
        </div>
      </div>
    );
  };

  const VFlow = ({ color = 'blue', label, bidirectional = false, direction = 'down' }) => {
    const colorMap = { blue: '#3b82f6', green: '#22c55e', orange: '#f97316' };
    return (
      <div className={`v-flow ${bidirectional ? 'v-flow-bi' : ''} v-flow-${direction}`}>
        {label && (
          <div className="v-flow-label" style={{ color: colorMap[color], borderColor: colorMap[color] }}>{label}</div>
        )}
        <div className="v-flow-track">
          <div className="v-flow-particle" style={{ background: colorMap[color], boxShadow: `0 0 10px ${colorMap[color]}` }}></div>
          <div className="v-flow-particle" style={{ background: colorMap[color], boxShadow: `0 0 10px ${colorMap[color]}`, animationDelay: '0.7s' }}></div>
        </div>
        {bidirectional && (
          <div className="v-flow-track v-flow-track-reverse">
            <div className="v-flow-particle v-flow-particle-reverse" style={{ background: colorMap[color], boxShadow: `0 0 10px ${colorMap[color]}`, opacity: 0.5 }}></div>
            <div className="v-flow-particle v-flow-particle-reverse" style={{ background: colorMap[color], boxShadow: `0 0 10px ${colorMap[color]}`, animationDelay: '0.7s', opacity: 0.5 }}></div>
          </div>
        )}
      </div>
    );
  };

  const UtilityMeter = ({ label = 'Power Grid' }) => (
    <div className="utility-meter-3d">
      <div className="meter-body">
        <div className="meter-display">
          <div className="meter-screen">
            <div className="meter-digit">2</div>
            <div className="meter-digit">4</div>
            <div className="meter-digit">7</div>
            <div className="meter-unit">kWh</div>
          </div>
        </div>
        <div className="meter-label-text">GRID</div>
        <div className="meter-indicator-row">
          <div className="meter-led active"></div>
          <div className="meter-led active"></div>
        </div>
      </div>
      <div className="component-label">{label}</div>
    </div>
  );

  const Inverter = ({ label = 'Inverter' }) => (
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
      <div className="component-label">{label}</div>
    </div>
  );

  const Home3D = () => (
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
  );

  const Battery = ({ count = 3, label = 'Battery Bank' }) => (
    <div className="battery-bank-3d">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="battery">
          <div className="battery-terminal plus">+</div>
          <div className="battery-body"><div className="battery-level"></div></div>
          <div className="battery-terminal minus">−</div>
        </div>
      ))}
      <div className="component-label">{label}</div>
    </div>
  );

  // ============ SYSTEM SLIDES ============
  const systems = [
    {
      key: 'ongrid',
      number: '01',
      title: 'On-Grid',
      subtitle: 'Grid-tied with net metering',
      description: 'Connected directly to the power grid. Excess energy is fed back through net metering — you generate, you save, you earn.',
      accent: '#3b82f6',
      perks: [
        { label: 'Lowest Upfront Cost', sub: 'No battery required', mark: '₹' },
        { label: 'Net Metering Credits', sub: 'Sell back to grid', mark: '↻' },
        { label: 'Up to 90% Bill Cut', sub: 'Massive reduction', mark: '90%' },
      ],
      diagram: (
        <div className="system-diagram ongrid-grid">
          <SunIllustration />
          <div className="diagram-cell" style={{ gridArea: 'panels' }}><SolarPanels /></div>
          <div className="diagram-cell" style={{ gridArea: 'flow1' }}><HFlow color="blue" label="DC" /></div>
          <div className="diagram-cell" style={{ gridArea: 'inverter' }}><Inverter /></div>
          <div className="diagram-cell" style={{ gridArea: 'flow2' }}><HFlow color="green" label="AC" /></div>
          <div className="diagram-cell" style={{ gridArea: 'home' }}><Home3D /></div>
          <div className="diagram-cell" style={{ gridArea: 'vflow' }}><VFlow color="green" label="Net Metering ↕" bidirectional={true} /></div>
          <div className="diagram-cell" style={{ gridArea: 'grid' }}><UtilityMeter label="Power Grid" /></div>
        </div>
      ),
    },
    {
      key: 'offgrid',
      number: '02',
      title: 'Off-Grid',
      subtitle: 'Complete energy independence',
      description: 'Total freedom from the grid. Battery storage powers your home 24/7 — perfect for remote sites, farms and zero-outage zones.',
      accent: '#f97316',
      perks: [
        { label: '100% Independent', sub: 'No grid required', mark: '⚡' },
        { label: '24/7 Battery Backup', sub: 'Always powered', mark: '24' },
        { label: 'Remote-Site Ready', sub: 'Anywhere in India', mark: '📍' },
      ],
      diagram: (
        <div className="system-diagram offgrid-grid">
          <SunIllustration />
          <div className="diagram-cell" style={{ gridArea: 'panels' }}><SolarPanels /></div>
          <div className="diagram-cell" style={{ gridArea: 'flow1' }}><HFlow color="blue" label="DC" /></div>
          <div className="diagram-cell" style={{ gridArea: 'mppt' }}>
            <div className="charge-controller-3d">
              <div className="controller-body">
                <div className="controller-display">
                  <div className="display-digit">8</div>
                  <div className="display-digit">8</div>
                  <div className="display-digit">%</div>
                </div>
                <div className="controller-text">MPPT</div>
              </div>
              <div className="component-label">MPPT Controller</div>
            </div>
          </div>
          <div className="diagram-cell" style={{ gridArea: 'flow2' }}><HFlow color="orange" label="DC" /></div>
          <div className="diagram-cell" style={{ gridArea: 'battery' }}><Battery count={3} label="Battery Bank" /></div>
          <div className="diagram-cell" style={{ gridArea: 'vflow' }}><VFlow color="orange" label="DC" /></div>
          <div className="diagram-cell" style={{ gridArea: 'inv2' }}><Inverter /></div>
          <div className="diagram-cell" style={{ gridArea: 'flow3' }}><HFlow color="green" label="AC" direction="left" /></div>
          <div className="diagram-cell" style={{ gridArea: 'appliances' }}>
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
      ),
    },
    {
      key: 'hybrid',
      number: '03',
      title: 'Hybrid',
      subtitle: 'Best of both worlds',
      description: 'A smart inverter blends solar, battery and grid intelligently. Maximum reliability, zero downtime — even during blackouts.',
      accent: '#7c3aed',
      perks: [
        { label: 'Grid + Battery', sub: 'Dual safety net', mark: '★' },
        { label: 'AI-Optimised Flow', sub: 'Smart switching', mark: '⚙' },
        { label: 'Blackout Proof', sub: 'Never lose power', mark: '✓' },
      ],
      diagram: (
        <div className="system-diagram hybrid-grid">
          <SunIllustration />
          <div className="diagram-cell" style={{ gridArea: 'panels' }}><SolarPanels /></div>
          <div className="diagram-cell" style={{ gridArea: 'flow1' }}><HFlow color="blue" label="DC" /></div>
          <div className="diagram-cell" style={{ gridArea: 'inverter' }}>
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
          <div className="diagram-cell" style={{ gridArea: 'flow2' }}><HFlow color="green" label="AC" /></div>
          <div className="diagram-cell" style={{ gridArea: 'home' }}><Home3D /></div>
          <div className="diagram-cell" style={{ gridArea: 'vflow_battery' }}><VFlow color="orange" label="Charge ↕" bidirectional={true} /></div>
          <div className="diagram-cell" style={{ gridArea: 'vflow_grid' }}><VFlow color="green" label="Import/Export ↕" bidirectional={true} /></div>
          <div className="diagram-cell" style={{ gridArea: 'battery' }}><Battery count={2} label="Battery" /></div>
          <div className="diagram-cell" style={{ gridArea: 'grid' }}><UtilityMeter label="Power Grid" /></div>
        </div>
      ),
    },
  ];

  const goPrev = () => setActiveSystem((p) => (p === 0 ? systems.length - 1 : p - 1));
  const goNext = () => setActiveSystem((p) => (p === systems.length - 1 ? 0 : p + 1));

  // ============ 8 SOLAR BENEFITS - EDITORIAL ============
  const benefits = [
    { n: '01', kicker: 'Pure savings', title: 'Up to 90% off your power bill', detail: 'A 3 kW rooftop system can erase ₹3,000–₹4,500 from your monthly bill — from day one.', metric: '₹54k/yr', accent: '#22c55e' },
    { n: '02', kicker: 'Long horizon', title: '25+ years of free energy', detail: 'Panels carry a 25-year linear performance warranty. Payback in 3–4 years, profit for two decades after that.', metric: '25 yrs', accent: '#3b82f6' },
    { n: '03', kicker: 'PM Surya Ghar', title: '₹78,000 government subsidy', detail: 'Central subsidy direct-to-bank under the Pradhan Mantri Surya Ghar Muft Bijli Yojana — we handle the paperwork.', metric: '₹78,000', accent: '#f97316' },
    { n: '04', kicker: 'Real estate', title: 'Property value jumps 4–6%', detail: 'Solar-equipped homes sell faster and command a verifiable premium across Tier 1 and Tier 2 Indian cities.', metric: '+6%', accent: '#a855f7' },
    { n: '05', kicker: 'Planet', title: 'Offset 4 tonnes of CO₂ a year', detail: 'A standard residential install neutralises the emissions of two cars. Real climate action, on your roof.', metric: '4 t CO₂', accent: '#10b981' },
    { n: '06', kicker: 'Net metering', title: 'Get paid for surplus power', detail: 'Excess units flow back to the DISCOM grid and credit your account. Generate by day, draw by night — for free.', metric: '↕ grid', accent: '#06b6d4' },
    { n: '07', kicker: 'Resilience', title: 'Blackout-proof your home', detail: 'Hybrid systems keep your lights, fans, fridge and Wi-Fi running through grid failures. Energy that doesn’t flinch.', metric: '0 outage', accent: '#ef4444' },
    { n: '08', kicker: 'Low touch', title: 'Practically maintenance-free', detail: 'No moving parts, weather-sealed glass, IP67 inverters. A wipe-down twice a year is all it asks for.', metric: '<2 hr/yr', accent: '#eab308' },
  ];

  // ============ WHY RADION POWER - 8 POINTS ============
  const whyPoints = [
    { num: '01', title: '1000+ rooftops energised', detail: 'A decade of installs across 14 Indian states, from Mumbai high-rises to Rajasthan farms.' },
    { num: '02', title: 'In-house engineering team', detail: 'No middlemen. Our own electrical, civil and design engineers handle every project end-to-end.' },
    { num: '03', title: 'TATA Power Solar panels', detail: 'Authorised TATA Power Solar partner — Bloomberg-rated Tier 1 modules backed by the Tata legacy. Never imitation.' },
    { num: '04', title: '25-year manufacturer warranty', detail: 'Linear performance warranty on panels, 10-year product warranty on inverters, written into every contract.' },
    { num: '05', title: 'Pan-India service network', detail: 'On-ground support across 40+ cities. Average response time under 24 hours for service tickets.' },
    { num: '06', title: 'Free site survey & design', detail: 'A senior engineer visits, evaluates your roof, shadow profile and consumption — zero obligation.' },
    { num: '07', title: 'PM Surya Ghar subsidy desk', detail: 'We file the National Portal application, coordinate the DISCOM inspection and chase the subsidy disbursal.' },
    { num: '08', title: '24/7 monitoring + app', detail: 'Watch every kWh in real time from your phone. We get alerts before you do — and dispatch before you ask.' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.city || !form.state || !form.propertyType) {
      toast.error('Please fill all required fields (Name, Phone, City, State, Property Type).');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s|-/g, ''))) {
      toast.error('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setSubmitting(true);
    // Fire-and-forget POST to Google Sheets — success card still shows even if this fails.
    submitToSheets('lead', {
      name: form.name,
      phone: form.phone,
      email: form.email,
      state: form.state,
      city: form.city,
      propertyType: form.propertyType,
    });
    setTimeout(() => {
      setSubmitting(false);
      const firstName = form.name.split(' ')[0];
      setSubmittedName(firstName);
      toast.success('Thanks ' + firstName + '! Our solar advisor will call you within 24 hours.');
      setForm({ name: '', phone: '', email: '', city: '', state: '', propertyType: '' });
    }, 800);
  };

  const resetSubmitted = () => setSubmittedName('');

  const active = systems[activeSystem];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* ============ HERO ============ */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?crop=entropy&cs=srgb&fm=jpg&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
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
              <a href="#lead-form">
                <Button data-testid="hero-get-started-btn" size="lg" className="h-14 px-8 text-lg bg-white text-primary hover:bg-gray-100">
                  Get Started
                  <ChevronRight className="ml-2" size={20} />
                </Button>
              </a>
              <Link to="/calculator">
                <Button data-testid="hero-calculate-btn" size="lg" variant="outline" className="h-14 px-8 text-lg border-white text-white hover:bg-white/10">
                  Calculate Savings
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SYSTEM CAROUSEL ============ */}
      <section className="py-12 md:py-20 lg:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in-up">
            <span className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-4 block">(03 Systems)</span>
            <h2 className="text-4xl md:text-6xl font-light text-gray-900">
              We offer <span className="italic font-serif">smart</span> solar solutions.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">
              Slide through the three architectures and pick the one that fits your roof.
            </p>
          </div>

          <div className="max-w-7xl mx-auto fade-in-up">
            <div className="system-carousel relative">
              {/* Carousel arrows */}
              <button
                data-testid="system-carousel-prev"
                onClick={goPrev}
                aria-label="Previous system"
                className="carousel-arrow carousel-arrow-left"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                data-testid="system-carousel-next"
                onClick={goNext}
                aria-label="Next system"
                className="carousel-arrow carousel-arrow-right"
              >
                <ChevRight size={28} />
              </button>

              {/* Slide */}
              <div className="carousel-slide bg-white rounded-3xl shadow-2xl p-4 sm:p-8 md:p-12 border border-gray-100" key={active.key}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
                  <div className="lg:col-span-1">
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="text-sm font-semibold" style={{ color: active.accent }}>/{active.number}</span>
                      <span className="text-xs uppercase tracking-widest text-gray-400">{active.subtitle}</span>
                    </div>
                    <h3 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900 leading-[0.95]">
                      {active.title}
                      <span className="block text-gray-400 font-light text-2xl md:text-3xl mt-2">Solar System</span>
                    </h3>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">{active.description}</p>
                    <div className="space-y-3">
                      {active.perks.map((perk, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: `${active.accent}15` }}>
                          <div className="w-10 h-10 rounded-full text-white flex items-center justify-center font-bold flex-shrink-0" style={{ background: active.accent }}>{perk.mark}</div>
                          <div>
                            <div className="font-semibold text-gray-900">{perk.label}</div>
                            <div className="text-sm text-gray-600">{perk.sub}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-2">
                    {active.diagram}
                  </div>
                </div>
              </div>

              {/* Dots */}
              <div className="carousel-dots">
                {systems.map((s, i) => (
                  <button
                    key={s.key}
                    data-testid={`system-carousel-dot-${i}`}
                    onClick={() => setActiveSystem(i)}
                    aria-label={`Show ${s.title}`}
                    className={`carousel-dot ${i === activeSystem ? 'active' : ''}`}
                  >
                    <span className="dot-label">{s.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ LEAD FORM ============ */}
      <section id="lead-form" className="py-14 md:py-24 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-blue-300/25 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-emerald-300/25 blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            {/* Left pitch */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <span className="text-xs uppercase tracking-[0.4em] text-primary font-semibold mb-4 block">(Free consultation)</span>
              <h2 className="text-5xl md:text-6xl font-light leading-[1.0] text-gray-900 mb-6">
                Tell us about your roof.<br />
                <span className="italic font-serif">We'll do</span><br />
                the rest.
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-md leading-relaxed">
                A senior solar advisor will call you within 24 hours with a custom system design, accurate ROI numbers and your eligible PM Surya Ghar subsidy — at no cost, no obligation.
              </p>

              <div className="lead-promises">
                <div className="lead-promise"><span>✦</span>Free on-site survey worth ₹2,500</div>
                <div className="lead-promise"><span>✦</span>End-to-end subsidy paperwork</div>
                <div className="lead-promise"><span>✦</span>25-year performance warranty</div>
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-7">
              {submittedName ? (
                <div
                  className="lead-form bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-white text-center"
                  data-testid="home-lead-form-success"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 animate-scale-in">
                    <CheckCircle2 size={44} strokeWidth={2.2} />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-light text-gray-900 mb-3">
                    Thanks <span className="italic font-serif text-emerald-600">{submittedName}</span>!
                  </h3>
                  <p className="text-gray-600 text-base md:text-lg mb-2">
                    Your consultation request has been received.
                  </p>
                  <p className="text-gray-500 text-sm md:text-base mb-8 max-w-md mx-auto">
                    A senior solar advisor from Radion Power will call you within <strong>24 hours</strong> with your custom system design and PM Surya Ghar subsidy estimate.
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    <Button
                      variant="outline"
                      onClick={resetSubmitted}
                      data-testid="lead-form-submit-another"
                      className="rounded-xl"
                    >
                      Submit another enquiry
                    </Button>
                    <Link to="/calculator">
                      <Button data-testid="lead-form-goto-calculator" className="rounded-xl">
                        See my savings estimate
                        <ArrowRight className="ml-2" size={16} />
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
              <form onSubmit={handleSubmit} className="lead-form bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-white" data-testid="home-lead-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="lf-name" className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-2">
                      <User size={12} /> Full Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="lf-name"
                      data-testid="lead-form-name"
                      placeholder="Rahul Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="h-12 rounded-xl border-gray-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lf-phone" className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-2">
                      <Phone size={12} /> Phone <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="lf-phone"
                      data-testid="lead-form-phone"
                      type="tel"
                      placeholder="98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="h-12 rounded-xl border-gray-200"
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="lf-email" className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-2">
                      <Mail size={12} /> Email <span className="text-gray-400 normal-case tracking-normal text-[10px]">(optional)</span>
                    </Label>
                    <Input
                      id="lf-email"
                      data-testid="lead-form-email"
                      type="email"
                      placeholder="rahul@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="h-12 rounded-xl border-gray-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-2">
                      <MapPin size={12} /> State <span className="text-red-500">*</span>
                    </Label>
                    <Select value={form.state} onValueChange={(v) => setForm({ ...form, state: v, city: '' })}>
                      <SelectTrigger data-testid="lead-form-state" className="h-12 rounded-xl border-gray-200">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent className="max-h-60">
                        {INDIAN_STATES.map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-2">
                      <MapPin size={12} /> City <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={form.city}
                      onValueChange={(v) => setForm({ ...form, city: v })}
                      disabled={!form.state}
                    >
                      <SelectTrigger
                        data-testid="lead-form-city"
                        className="h-12 rounded-xl border-gray-200 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <SelectValue placeholder={form.state ? 'Select your city' : 'Select state first'} />
                      </SelectTrigger>
                      <SelectContent className="max-h-60">
                        {(STATE_CITIES[form.state] || []).map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-2">
                      <HomeIcon size={12} /> Property Type <span className="text-red-500">*</span>
                    </Label>
                    <Select value={form.propertyType} onValueChange={(v) => setForm({ ...form, propertyType: v })}>
                      <SelectTrigger data-testid="lead-form-property" className="h-12 rounded-xl border-gray-200">
                        <SelectValue placeholder="What kind of property?" />
                      </SelectTrigger>
                      <SelectContent>
                        {PROPERTY_TYPES.map((p) => (
                          <SelectItem key={p} value={p}>{p}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  data-testid="lead-form-submit"
                  type="submit"
                  disabled={submitting}
                  size="lg"
                  className="w-full mt-8 h-14 text-base font-semibold rounded-xl bg-gray-900 hover:bg-gray-800 text-white"
                >
                  {submitting ? 'Sending…' : (
                    <>
                      Request Free Consultation
                      <Send className="ml-2" size={18} />
                    </>
                  )}
                </Button>

                <p className="text-xs text-gray-500 mt-4 text-center">
                  By submitting, you agree to be contacted by Radion Power. We never spam.
                </p>
              </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 8 BENEFITS - EDITORIAL ============ */}
      <section className="benefits-editorial py-14 md:py-24 lg:py-32 bg-[#0b1a30] text-white relative overflow-hidden">
        <div className="benefits-grain"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20 fade-in-up">
            <div>
              <h2 className="text-5xl md:text-7xl font-light leading-[0.95] max-w-3xl">
                Why a Radion rooftop<br />
                is the <span className="italic font-serif text-cyan-300">smartest</span> rupee<br />
                you'll spend this decade.
              </h2>
            </div>
            <div className="text-slate-400 text-sm max-w-xs md:text-right">
              Scroll through. No grids, no clichés — just eight uncompromising arguments for solar.
            </div>
          </div>

          <div className="benefits-list">
            {benefits.map((b, idx) => (
              <article
                key={b.n}
                className={`benefit-row fade-in-up ${idx % 2 === 0 ? 'benefit-row-left' : 'benefit-row-right'}`}
                data-testid={`benefit-${b.n}`}
                style={{ '--accent': b.accent }}
              >
                <span className="benefit-number" aria-hidden="true">{b.n}</span>
                <div className="benefit-content">
                  <span className="benefit-kicker">— {b.kicker}</span>
                  <h3 className="benefit-title">{b.title}</h3>
                  <p className="benefit-detail">{b.detail}</p>
                </div>
                <div className="benefit-metric">
                  <span className="metric-bar" style={{ background: b.accent }}></span>
                  <span className="metric-value">{b.metric}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS — REAL CUSTOMERS ============ */}
      <section className="testimonials-section py-14 md:py-24 lg:py-32 bg-gradient-to-b from-white via-slate-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-xs uppercase tracking-[0.4em] text-primary font-semibold mb-4 block">
              (Real customers)
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
              Stories from <span className="italic font-serif text-emerald-600">real rooftops</span>.
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mt-3 md:mt-4">
              Six families and businesses across India who&apos;ve already made the switch.
            </p>
          </div>

          {/* Desktop / tablet grid (md+) */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-6xl mx-auto">
            {testimonials.map((t) => (
              <article
                key={t.id}
                data-testid={`testimonial-${t.id}`}
                className="testimonial-card relative bg-white rounded-2xl p-6 md:p-7 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="absolute -top-3 -left-2 text-6xl md:text-7xl text-emerald-100 font-serif leading-none select-none" aria-hidden>“</div>

                <div className="relative">
                  <div className="flex items-center gap-1 mb-3" aria-label={`${t.rating} out of 5`}>
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} size={14} fill="#f59e0b" stroke="#f59e0b" />
                    ))}
                  </div>

                  <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-5 md:mb-6">
                    {t.comment}
                  </p>

                  <div className="pt-4 border-t border-gray-100 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-semibold text-gray-900 text-sm md:text-base truncate">{t.name}</div>
                      <div className="text-xs md:text-sm text-gray-500 truncate">{t.location}</div>
                    </div>
                    {t.system && (
                      <span className="flex-shrink-0 inline-block px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] md:text-xs font-semibold uppercase tracking-wider">
                        {t.system}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile swipeable carousel (< md) */}
          <div className="md:hidden max-w-md mx-auto">
            <div
              className="testimonial-mobile-track relative overflow-hidden rounded-2xl"
              onTouchStart={onTestimonialTouchStart}
              onTouchMove={onTestimonialTouchMove}
              onTouchEnd={onTestimonialTouchEnd}
              data-testid="testimonial-mobile-carousel"
            >
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${testimonialIdx * 100}%)` }}
              >
                {testimonials.map((t) => (
                  <article
                    key={t.id}
                    className="testimonial-card relative w-full flex-shrink-0 bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                  >
                    <div className="absolute -top-3 -left-2 text-6xl text-emerald-100 font-serif leading-none select-none" aria-hidden>“</div>
                    <div className="relative">
                      <div className="flex items-center gap-1 mb-3" aria-label={`${t.rating} out of 5`}>
                        {Array.from({ length: t.rating || 5 }).map((_, i) => (
                          <Star key={i} size={14} fill="#f59e0b" stroke="#f59e0b" />
                        ))}
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed mb-5 min-h-[10rem]">
                        {t.comment}
                      </p>
                      <div className="pt-4 border-t border-gray-100 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="font-semibold text-gray-900 text-sm truncate">{t.name}</div>
                          <div className="text-xs text-gray-500 truncate">{t.location}</div>
                        </div>
                        {t.system && (
                          <span className="flex-shrink-0 inline-block px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold uppercase tracking-wider">
                            {t.system}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Controls: arrows + dots */}
            <div className="flex items-center justify-center gap-4 mt-5">
              <button
                onClick={() => goTestimonial(-1)}
                data-testid="testimonial-prev"
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 active:scale-95 transition shadow-sm"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2" aria-label="Carousel position">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTestimonialIdx(i)}
                    data-testid={`testimonial-dot-${i}`}
                    aria-label={`Show testimonial ${i + 1}`}
                    className={`transition-all rounded-full ${
                      i === testimonialIdx
                        ? 'w-6 h-2 bg-emerald-500'
                        : 'w-2 h-2 bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => goTestimonial(1)}
                data-testid="testimonial-next"
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 active:scale-95 transition shadow-sm"
              >
                <ChevRight size={18} />
              </button>
            </div>

            <p className="text-center text-[10px] uppercase tracking-[0.3em] text-gray-400 mt-3">
              Swipe · {testimonialIdx + 1} of {testimonials.length}
            </p>
          </div>
        </div>
      </section>

      {/* ============ WHY RADION POWER - 8 POINTS ============ */}
      <section className="why-radion py-14 md:py-24 lg:py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Sticky heading */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 self-start">
              <span className="text-xs uppercase tracking-[0.4em] text-primary font-semibold mb-4 block">(Why us)</span>
              <h2 className="text-5xl md:text-7xl font-light leading-[0.95] text-gray-900 mb-6">
                Why <span className="italic font-serif">Radion</span><br />
                Power?
              </h2>
              <div className="w-20 h-[2px] bg-gray-900 mb-6"></div>
              <p className="text-lg text-gray-600 leading-relaxed max-w-md">
                We don't sell panels. We engineer outcomes — measured in rupees, kilowatt-hours and quiet weekends with the lights on.
              </p>
            </div>

            {/* Stream of points */}
            <div className="lg:col-span-7">
              <ol className="why-list">
                {whyPoints.map((p, i) => (
                  <li key={p.num} className="why-row fade-in-up" data-testid={`why-point-${p.num}`}>
                    <div className="why-row-meta">
                      <span className="why-num">{p.num}</span>
                      <span className="why-bar"></span>
                    </div>
                    <div className="why-row-body">
                      <h3 className="why-title">{p.title}</h3>
                      <p className="why-detail">{p.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      {/* ============ FINAL CTA — Editorial with 3D Solar Panel Array ============ */}
      <section className="final-cta relative overflow-hidden bg-[#0b1a30] text-white py-16 md:py-32">
        {/* Background grain + radial glow */}
        <div className="cta-grain"></div>
        <div className="cta-glow"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-center">
            {/* Left: pitch */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <span className="text-xs uppercase tracking-[0.4em] text-cyan-300 font-semibold mb-4 block">
                (The numbers)
              </span>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-light leading-[1] mb-5 md:mb-8">
                Ready to start <span className="cta-underline">saving</span>?
              </h2>

              <div className="cta-counter-block mb-6 md:mb-10">
                <div className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-1">
                  Estimated lifetime savings
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl md:text-5xl font-light text-amber-300">₹</span>
                  <SavingsCounter target={675000} className="text-5xl md:text-7xl font-bold text-amber-300 tracking-tight" />
                </div>
                <div className="text-xs md:text-sm text-slate-400 mt-1">
                  on a typical 3 kW home over 25 years*
                </div>
              </div>

              <p className="text-base md:text-xl mb-6 md:mb-10 max-w-xl opacity-90">
                Get a free consultation and a custom proposal — with PM Surya Ghar subsidy paperwork done for you.
              </p>

              <div className="flex flex-wrap gap-3 md:gap-4">
                <Link to="/calculator">
                  <Button
                    data-testid="cta-calculate-btn"
                    size="lg"
                    className="h-12 md:h-14 px-6 md:px-8 text-sm md:text-base bg-amber-300 hover:bg-amber-200 text-[#0b1a30] font-semibold rounded-full"
                  >
                    Run my numbers
                    <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
                <a href="#lead-form">
                  <Button
                    data-testid="cta-quote-btn"
                    size="lg"
                    variant="outline"
                    className="h-12 md:h-14 px-6 md:px-8 text-sm md:text-base border-white/30 text-white hover:bg-white/10 rounded-full"
                  >
                    Talk to an expert
                  </Button>
                </a>
              </div>

              <p className="text-[10px] md:text-xs text-slate-500 mt-5 max-w-md">
                *Indicative figure based on 2026 average tariffs and 5% annual tariff inflation. Your actual savings depend on roof, DISCOM and consumption.
              </p>
            </div>

            {/* Right: 3D solar panel array illustration */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
              <div className="cta-solar-scene" aria-hidden="true">
                <div className="cta-sun">
                  <div className="cta-sun-core"></div>
                  <div className="cta-sun-ring"></div>
                </div>
                <div className="cta-panel-array">
                  <div className="cta-panel"></div>
                  <div className="cta-panel"></div>
                  <div className="cta-panel"></div>
                  <div className="cta-panel"></div>
                  <div className="cta-panel"></div>
                  <div className="cta-panel"></div>
                </div>
                <div className="cta-panel-pole"></div>
                <div className="cta-panel-base"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee strip */}
        <div className="cta-marquee mt-10 md:mt-16">
          <div className="cta-marquee-track">
            {[
              'Free site survey',
              '₹78,000 PM Surya Ghar subsidy',
              '₹30,000 UPNEDA top-up · UP',
              '25–30 year warranty',
              'TATA Power Solar panels',
              'Pan-India service',
              '24/7 monitoring app',
              'Net metering done for you',
            ]
              .concat([
                'Free site survey',
                '₹78,000 PM Surya Ghar subsidy',
                '₹30,000 UPNEDA top-up · UP',
                '25–30 year warranty',
                'TATA Power Solar panels',
                'Pan-India service',
                '24/7 monitoring app',
                'Net metering done for you',
              ])
              .map((item, i) => (
                <span key={i} className="cta-marquee-item">
                  <span className="cta-marquee-dot">✦</span>
                  {item}
                </span>
              ))}
          </div>
        </div>
      </section>

      <style>{`
        .fade-in-up { opacity: 0; transform: translateY(30px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .fade-in-up.visible { opacity: 1; transform: translateY(0); }
      `}</style>
    </div>
  );
};

export default Home;
