import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, Building2, Zap, TrendingDown, IndianRupee, Calendar, Leaf, Trees, ArrowRight, AlertCircle, MessageCircle } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { companyInfo } from '../mock';

// Constants from the calculator spec
const CONSTANTS = {
  tariffLow: 6.00,        // ₹/unit (low end)
  tariffHigh: 8.00,       // ₹/unit (high end)
  peakSunHours: 5.0,      // hrs/day
  performanceRatio: 0.80, // 80%
  systemCostLowPerKW: 65000,  // ₹/kW
  systemCostHighPerKW: 80000, // ₹/kW
  co2EmissionFactor: 0.82,    // kg CO2/unit
  treesCO2Absorption: 22,     // kg CO2/year/tree
  tariffInflationRate: 0.05,  // 5%/year
};

// Format number in Indian numbering system (Lakhs, Crores)
const formatIndianNumber = (num) => {
  if (isNaN(num) || num === null) return '--';
  let numStr = String(Math.round(num));
  let lastThree = numStr.slice(-3);
  let rest = numStr.slice(0, -3);
  if (rest) {
    lastThree = ',' + lastThree;
  }
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
};

const formatCurrency = (num) => {
  if (isNaN(num) || num === null) return '₹--';
  return '₹' + formatIndianNumber(num);
};

const formatLakhs = (num) => {
  if (isNaN(num) || num === null) return '-- lakh';
  return (num / 100000).toFixed(1) + ' lakh';
};

const Calculator = () => {
  const [monthlyBill, setMonthlyBill] = useState('');
  const [propertyType, setPropertyType] = useState('home'); // 'home' or 'commercial'
  const [showResults, setShowResults] = useState(false);

  const bill = parseFloat(monthlyBill);
  const isValidBill = !isNaN(bill) && bill >= 500;
  const isHome = propertyType === 'home';

  useEffect(() => {
    if (isValidBill) {
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  }, [isValidBill]);

  // Calculate all results using memoization
  const results = useMemo(() => {
    if (!isValidBill) return null;

    // System Size Calculation - returns a range
    const unitsPerMonthLow = bill / CONSTANTS.tariffHigh;  // Higher tariff = fewer units
    const dailyUnitsLow = unitsPerMonthLow / 30;
    const rawKWLow = dailyUnitsLow / (CONSTANTS.peakSunHours * CONSTANTS.performanceRatio);

    const unitsPerMonthHigh = bill / CONSTANTS.tariffLow;  // Lower tariff = more units
    const dailyUnitsHigh = unitsPerMonthHigh / 30;
    const rawKWHigh = dailyUnitsHigh / (CONSTANTS.peakSunHours * CONSTANTS.performanceRatio);

    // Round to nearest 0.5 kW, minimum 1 kW
    let systemSizeLow = Math.max(1, Math.round(rawKWLow / 0.5) * 0.5);
    let systemSizeHigh = Math.max(1, Math.round(rawKWHigh / 0.5) * 0.5);

    // Display sizes (before capping for subsidy)
    const displaySizeLow = systemSizeLow;
    const displaySizeHigh = systemSizeHigh;

    // Cap at 3kW for residential subsidy calculation
    let subsidySizeLow = systemSizeLow;
    let subsidySizeHigh = systemSizeHigh;
    if (isHome) {
      subsidySizeLow = Math.min(systemSizeLow, 3);
      subsidySizeHigh = Math.min(systemSizeHigh, 3);
    }

    // Gross System Cost
    const grossCostLow = displaySizeLow * CONSTANTS.systemCostLowPerKW;
    const grossCostHigh = displaySizeHigh * CONSTANTS.systemCostHighPerKW;

    // PM Surya Ghar Subsidy (residential only)
    const calculateSubsidy = (kW) => {
      if (kW <= 1) return kW * 30000;
      if (kW <= 2) return 30000 + (kW - 1) * 30000;
      if (kW <= 3) return 60000 + (kW - 2) * 18000;
      return 78000;
    };

    const subsidyLow = isHome ? calculateSubsidy(subsidySizeLow) : 0;
    const subsidyHigh = isHome ? calculateSubsidy(subsidySizeHigh) : 0;

    // Net Cost
    const netCostLow = grossCostLow - subsidyLow;
    const netCostHigh = grossCostHigh - subsidyHigh;

    // Annual Generation (use display sizes - actual system sizes)
    const annualGenLow = displaySizeLow * CONSTANTS.peakSunHours * 365 * CONSTANTS.performanceRatio;
    const annualGenHigh = displaySizeHigh * CONSTANTS.peakSunHours * 365 * CONSTANTS.performanceRatio;

    // Annual Savings
    const annualSavingsLow = annualGenLow * CONSTANTS.tariffLow;
    const annualSavingsHigh = annualGenHigh * CONSTANTS.tariffHigh;

    // Payback Period
    const paybackLow = netCostLow / annualSavingsHigh;
    const paybackHigh = netCostHigh / annualSavingsLow;

    // 25-Year Cumulative Savings with 5% inflation
    const calc25YearSavings = (annualSavings) => {
      let total = 0;
      let current = annualSavings;
      for (let year = 1; year <= 25; year++) {
        total += current;
        current *= (1 + CONSTANTS.tariffInflationRate);
      }
      return total;
    };

    const totalSavings25Low = calc25YearSavings(annualSavingsLow);
    const totalSavings25High = calc25YearSavings(annualSavingsHigh);

    // Net Gain (conservative pairing)
    const netGainLow = totalSavings25Low - netCostHigh;
    const netGainHigh = totalSavings25High - netCostLow;

    // Environmental Impact
    const avgSystemSize = (displaySizeLow + displaySizeHigh) / 2;
    const avgAnnualUnits = avgSystemSize * CONSTANTS.peakSunHours * 365 * CONSTANTS.performanceRatio;
    const annualCO2Avoided = avgAnnualUnits * CONSTANTS.co2EmissionFactor;
    const annualTrees = Math.round(annualCO2Avoided / CONSTANTS.treesCO2Absorption);

    return {
      displaySizeLow,
      displaySizeHigh,
      grossCostLow,
      grossCostHigh,
      subsidyLow,
      subsidyHigh,
      netCostLow,
      netCostHigh,
      annualSavingsLow,
      annualSavingsHigh,
      paybackLow,
      paybackHigh,
      netGainLow,
      netGainHigh,
      annualCO2Avoided,
      annualTrees,
      isLargeBill: bill > 500000,
    };
  }, [bill, isHome, isValidBill]);

  const handleWhatsApp = () => {
    if (!results) return;
    const phoneNumber = companyInfo.whatsapp.replace(/[^0-9]/g, '');
    const message = encodeURIComponent(
      `Hi! I checked the SRC Powertech Solar Calculator.\n` +
      `My monthly bill: ₹${bill}\n` +
      `Property: ${isHome ? 'Residential' : 'Commercial'}\n` +
      `Estimated system: ${results.displaySizeLow.toFixed(1)}–${results.displaySizeHigh.toFixed(1)} kW\n\n` +
      `Please send me a detailed quote.`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const formatRange = (low, high, formatter) => {
    if (low === high) return formatter(low);
    return `${formatter(low)} – ${formatter(high)}`;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-blue-50 via-cyan-50 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 -right-20 w-96 h-96 bg-blue-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 -left-20 w-96 h-96 bg-cyan-200 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Solar Savings Calculator</Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light mb-6 text-gray-900">
              Calculate your <span className="font-bold text-primary">solar savings</span>
            </h1>
            <p className="text-xl text-gray-600">
              Get instant estimates on system size, costs, government subsidy, payback period, and 25-year savings.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Input Section */}
            <Card className="mb-10 border-2 border-gray-100 shadow-xl">
              <CardContent className="p-8 md:p-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Monthly Bill Input */}
                  <div>
                    <Label htmlFor="monthly-bill" className="text-base font-semibold text-gray-900 mb-3 block">
                      Your average monthly electricity bill
                    </Label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-gray-400">₹</span>
                      <Input
                        id="monthly-bill"
                        type="number"
                        placeholder="e.g. 3500"
                        value={monthlyBill}
                        onChange={(e) => setMonthlyBill(e.target.value)}
                        className="h-14 pl-10 text-lg font-medium"
                        min="500"
                        max="5000000"
                        data-testid="monthly-bill-input"
                      />
                    </div>
                    {monthlyBill && !isValidBill && (
                      <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                        <AlertCircle size={14} />
                        Please enter a bill of at least ₹500
                      </div>
                    )}
                    <p className="text-sm text-gray-500 mt-2">Minimum ₹500</p>
                  </div>

                  {/* Property Type Toggle */}
                  <div>
                    <Label className="text-base font-semibold text-gray-900 mb-3 block">
                      Property Type
                    </Label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setPropertyType('home')}
                        data-testid="property-home-btn"
                        className={`h-14 px-4 rounded-lg border-2 font-semibold transition-all flex items-center justify-center gap-2 ${
                          isHome
                            ? 'bg-primary border-primary text-white shadow-md'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        <HomeIcon size={20} />
                        Residential
                      </button>
                      <button
                        onClick={() => setPropertyType('commercial')}
                        data-testid="property-commercial-btn"
                        className={`h-14 px-4 rounded-lg border-2 font-semibold transition-all flex items-center justify-center gap-2 ${
                          !isHome
                            ? 'bg-primary border-primary text-white shadow-md'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        <Building2 size={20} />
                        Commercial
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Results Section */}
            {showResults && results && (
              <div className="space-y-8 animate-fade-in">
                {/* Highlight: System Size */}
                <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-cyan-50 shadow-xl">
                  <CardContent className="p-8 md:p-12 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-semibold text-primary mb-4">
                      <Zap size={16} />
                      Recommended System
                    </div>
                    <div className="text-6xl md:text-8xl font-bold text-primary mb-2" data-testid="system-size-result">
                      {formatRange(results.displaySizeLow, results.displaySizeHigh, (n) => `${n.toFixed(1)}`)}
                    </div>
                    <div className="text-2xl text-gray-600 font-light">kW Solar System</div>
                    <p className="text-sm text-gray-500 mt-4 max-w-xl mx-auto">
                      Estimated solar system size based on your electricity usage
                    </p>
                  </CardContent>
                </Card>

                {/* Results Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Annual Savings */}
                  <Card className="hover:shadow-xl transition-shadow border-l-4 border-l-green-500">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                          <TrendingDown className="text-green-600" size={24} />
                        </div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Annual Savings</div>
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1" data-testid="annual-savings-result">
                        {formatRange(results.annualSavingsLow, results.annualSavingsHigh, formatCurrency)}
                      </div>
                      <p className="text-sm text-gray-500">Estimated savings per year</p>
                    </CardContent>
                  </Card>

                  {/* Payback Period */}
                  <Card className="hover:shadow-xl transition-shadow border-l-4 border-l-blue-500">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                          <Calendar className="text-blue-600" size={24} />
                        </div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Payback Period</div>
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1" data-testid="payback-period-result">
                        {results.paybackLow.toFixed(1)} – {results.paybackHigh.toFixed(1)} years
                      </div>
                      <p className="text-sm text-gray-500">Time to recover investment</p>
                      {(results.paybackLow > 10 || results.paybackHigh > 10) && (
                        <p className="text-xs text-gray-500 mt-3 italic bg-gray-50 p-2 rounded">
                          Longer payback likely due to lower consumption. Solar still recommended for long-term energy independence and rising tariffs.
                        </p>
                      )}
                    </CardContent>
                  </Card>

                  {/* System Cost */}
                  <Card className="hover:shadow-xl transition-shadow border-l-4 border-l-gray-500">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                          <IndianRupee className="text-gray-700" size={24} />
                        </div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">System Cost</div>
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1" data-testid="gross-cost-result">
                        {formatRange(results.grossCostLow, results.grossCostHigh, formatCurrency)}
                      </div>
                      <p className="text-sm text-gray-500">Before subsidy</p>
                    </CardContent>
                  </Card>

                  {/* Subsidy - Residential only */}
                  {isHome && (
                    <Card className="hover:shadow-xl transition-shadow border-l-4 border-l-amber-500">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center">
                            <span className="text-amber-600 text-xl font-bold">₹</span>
                          </div>
                          <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Govt Subsidy</div>
                        </div>
                        <div className="text-2xl md:text-3xl font-bold text-amber-600 mb-1" data-testid="subsidy-result">
                          {formatRange(results.subsidyLow, results.subsidyHigh, formatCurrency)}
                        </div>
                        <p className="text-sm text-gray-700 font-medium">PM Surya Ghar Muft Bijli Yojana</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Residential on-grid systems only via MNRE-approved vendors
                        </p>
                      </CardContent>
                    </Card>
                  )}

                  {/* Net Cost */}
                  <Card className="hover:shadow-xl transition-shadow border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Zap className="text-primary" size={24} />
                        </div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Net Cost</div>
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-primary mb-1" data-testid="net-cost-result">
                        {formatRange(results.netCostLow, results.netCostHigh, formatCurrency)}
                      </div>
                      <p className="text-sm text-gray-500">
                        {isHome ? 'After subsidy deduction' : 'Full system cost'}
                      </p>
                    </CardContent>
                  </Card>

                  {/* 25-Year Net Gain */}
                  <Card className="hover:shadow-xl transition-shadow border-l-4 border-l-emerald-500 bg-gradient-to-br from-emerald-50/50 to-white">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                          <TrendingDown className="text-emerald-600 rotate-180" size={24} />
                        </div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">25-Year Net Gain</div>
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-emerald-700 mb-1" data-testid="net-gain-result">
                        ₹{formatRange(results.netGainLow, results.netGainHigh, formatLakhs)}
                      </div>
                      <p className="text-sm text-gray-500">Total savings after recovering investment</p>
                    </CardContent>
                  </Card>

                  {/* Environmental Impact - spans full width */}
                  <Card className="md:col-span-2 lg:col-span-3 hover:shadow-xl transition-shadow border-l-4 border-l-green-600 bg-gradient-to-r from-green-50 to-emerald-50">
                    <CardContent className="p-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                            <Leaf className="text-green-600" size={32} />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">CO₂ Avoided</div>
                            <div className="text-3xl font-bold text-gray-900" data-testid="co2-avoided-result">
                              {formatIndianNumber(results.annualCO2Avoided)} kg
                            </div>
                            <p className="text-sm text-gray-500">per year</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                            <Trees className="text-emerald-600" size={32} />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Equivalent Trees Planted</div>
                            <div className="text-3xl font-bold text-gray-900" data-testid="trees-result">
                              {formatIndianNumber(results.annualTrees)}
                            </div>
                            <p className="text-sm text-gray-500">trees per year</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Large Bill Warning */}
                {results.isLargeBill && (
                  <Card className="border-2 border-amber-200 bg-amber-50">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
                        <p className="text-sm text-amber-900">
                          <strong>Large commercial system detected.</strong> A site assessment is strongly recommended for accurate sizing and tailored pricing.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* CTA Button */}
                <div className="text-center pt-4">
                  <button
                    onClick={handleWhatsApp}
                    data-testid="whatsapp-cta-btn"
                    className="inline-flex items-center gap-3 px-10 py-5 bg-green-600 hover:bg-green-700 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
                  >
                    <MessageCircle size={24} />
                    Get a Free Quote on WhatsApp
                    <ArrowRight size={20} />
                  </button>
                  <p className="text-sm text-gray-500 mt-4">Or call us directly at <a href={`tel:${companyInfo.phone}`} className="text-primary font-semibold hover:underline">{companyInfo.phone}</a></p>
                </div>

                {/* Disclaimer */}
                <div className="text-center pt-8 border-t border-gray-200">
                  <p className="text-xs text-gray-500 max-w-3xl mx-auto leading-relaxed">
                    <strong>Disclaimer:</strong> Figures are estimated ranges based on 2026 national average tariffs and MNRE solar irradiance data. Actual results vary by location, installer, roof type, and DISCOM rates. Consult an MNRE-empanelled installer for a detailed site assessment.
                  </p>
                </div>
              </div>
            )}

            {/* Empty state when no valid bill entered */}
            {!showResults && (
              <Card className="border-2 border-dashed border-gray-200 bg-gray-50">
                <CardContent className="p-12 md:p-16 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-md mb-6">
                    <Zap className="text-primary" size={40} />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    Enter Your Electricity Bill
                  </h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Enter your average monthly electricity bill above to see your personalized solar savings estimate.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">How It Works</Badge>
              <h2 className="text-3xl md:text-5xl font-light mb-4 text-gray-900">
                Understanding your results
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'System Size',
                  desc: 'Calculated based on your monthly consumption. 1 kW system generates approximately 4-5 units per day with 80% performance ratio.',
                  icon: <Zap size={20} />
                },
                {
                  title: 'Government Subsidy',
                  desc: 'Under PM Surya Ghar Yojana: ₹30,000/kW for first 2kW, then ₹18,000/kW. Maximum ₹78,000 for 3kW+ systems (residential only).',
                  icon: <span className="font-bold">₹</span>
                },
                {
                  title: 'Payback Period',
                  desc: 'Time required to recover your investment through electricity bill savings. Typically 3-5 years for residential systems with subsidy.',
                  icon: <Calendar size={20} />
                },
                {
                  title: '25-Year Net Gain',
                  desc: 'Total savings over the warranty period of solar panels, accounting for 5% annual electricity tariff inflation.',
                  icon: <TrendingDown size={20} />
                },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-light mb-6">
            Ready to start your solar journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Get a detailed proposal customized for your property with no hidden costs.
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="text-lg px-10 h-14">
              Request Detailed Quote
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Calculator;
