import React, { useState } from 'react';
import { Calculator as CalcIcon, Sun, Zap, TrendingDown, IndianRupee } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const Calculator = () => {
  const [formData, setFormData] = useState({
    monthlyBill: '',
    systemType: 'ongrid',
    roofArea: '',
    pincode: ''
  });

  const [results, setResults] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (value) => {
    setFormData({ ...formData, systemType: value });
  };

  const calculateSavings = () => {
    const monthlyBill = parseFloat(formData.monthlyBill) || 0;
    
    // Average unit rate in UP (₹6-7 per unit)
    const avgRate = 6.5;
    const monthlyUnits = monthlyBill / avgRate;
    const dailyUnits = monthlyUnits / 30;
    
    // System size calculation (considering 4-5 units per kW per day)
    const systemSizeKW = Math.ceil(dailyUnits / 4.5);
    
    // Cost calculations
    const costPerKW = formData.systemType === 'ongrid' ? 65000 : 85000;
    const totalCost = systemSizeKW * costPerKW;
    
    // Subsidy calculation (PM Surya Ghar Yojana)
    let subsidy = 0;
    if (systemSizeKW <= 2) {
      subsidy = systemSizeKW * 30000;
    } else if (systemSizeKW <= 3) {
      subsidy = (2 * 30000) + ((systemSizeKW - 2) * 18000);
    } else {
      subsidy = (2 * 30000) + (1 * 18000) + ((systemSizeKW - 3) * 18000);
      if (subsidy > 108000) subsidy = 108000;
    }
    
    const netCost = totalCost - subsidy;
    
    // Savings calculations
    const annualSavings = monthlyBill * 12 * 0.85; // 85% bill reduction
    const paybackPeriod = (netCost / annualSavings).toFixed(1);
    const savings25Years = (annualSavings * 25) - netCost;
    
    setResults({
      systemSizeKW,
      totalCost,
      subsidy,
      netCost,
      annualSavings: Math.round(annualSavings),
      monthlySavings: Math.round(annualSavings / 12),
      paybackPeriod,
      savings25Years: Math.round(savings25Years)
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Savings Calculator</Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Calculate Your Solar Savings
            </h1>
            <p className="text-xl text-muted-foreground">
              Find out how much you can save with solar energy. Get instant estimates on system size, costs, subsidies, and payback period.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Input Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalcIcon className="text-primary" size={24} />
                    Enter Your Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="monthlyBill" className="text-base">Monthly Electricity Bill (₹) *</Label>
                    <Input
                      id="monthlyBill"
                      name="monthlyBill"
                      type="number"
                      placeholder="e.g., 3000"
                      value={formData.monthlyBill}
                      onChange={handleInputChange}
                      className="mt-2 text-lg h-12"
                    />
                    <p className="text-sm text-muted-foreground mt-1">Your average monthly electricity bill</p>
                  </div>

                  <div>
                    <Label htmlFor="systemType" className="text-base">System Type *</Label>
                    <Select value={formData.systemType} onValueChange={handleSelectChange}>
                      <SelectTrigger className="mt-2 h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ongrid">On-Grid (With Net Metering)</SelectItem>
                        <SelectItem value="offgrid">Off-Grid (With Battery)</SelectItem>
                        <SelectItem value="hybrid">Hybrid (Grid + Battery)</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-muted-foreground mt-1">Choose based on your requirements</p>
                  </div>

                  <div>
                    <Label htmlFor="roofArea" className="text-base">Available Roof Area (sq ft)</Label>
                    <Input
                      id="roofArea"
                      name="roofArea"
                      type="number"
                      placeholder="e.g., 300"
                      value={formData.roofArea}
                      onChange={handleInputChange}
                      className="mt-2 text-lg h-12"
                    />
                    <p className="text-sm text-muted-foreground mt-1">Approx. 100 sq ft needed per kW</p>
                  </div>

                  <div>
                    <Label htmlFor="pincode" className="text-base">Pincode</Label>
                    <Input
                      id="pincode"
                      name="pincode"
                      type="text"
                      placeholder="e.g., 201001"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="mt-2 text-lg h-12"
                    />
                    <p className="text-sm text-muted-foreground mt-1">For location-based calculations</p>
                  </div>

                  <Button
                    onClick={calculateSavings}
                    disabled={!formData.monthlyBill}
                    className="w-full h-12 text-lg"
                  >
                    Calculate Savings
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    * Required fields. Calculations are approximate and may vary based on actual site conditions.
                  </p>
                </CardContent>
              </Card>

              {/* Results Display */}
              {results ? (
                <div className="space-y-4">
                  <Card className="border-t-4 border-t-primary">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Sun className="text-primary" size={24} />
                        Recommended System
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-4xl font-bold text-primary mb-2">
                        {results.systemSizeKW} kW
                      </div>
                      <p className="text-muted-foreground">Solar System Size</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <div className="flex justify-between items-center pb-3 border-b">
                        <span className="text-muted-foreground">Total System Cost</span>
                        <span className="text-lg font-semibold">₹{results.totalCost.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center pb-3 border-b">
                        <span className="text-muted-foreground flex items-center gap-2">
                          Government Subsidy
                          <Badge variant="secondary">PM Surya Ghar</Badge>
                        </span>
                        <span className="text-lg font-semibold text-green-600">-₹{results.subsidy.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center pt-2">
                        <span className="font-semibold">Net Cost</span>
                        <span className="text-2xl font-bold text-primary">₹{results.netCost.toLocaleString()}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-50 border-green-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-green-700">
                        <TrendingDown size={24} />
                        Your Savings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Monthly Savings</span>
                        <span className="text-xl font-bold text-green-700">₹{results.monthlySavings.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Annual Savings</span>
                        <span className="text-xl font-bold text-green-700">₹{results.annualSavings.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t border-green-200">
                        <span className="font-semibold">25-Year Savings</span>
                        <span className="text-2xl font-bold text-green-700">₹{results.savings25Years.toLocaleString()}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground mb-1">Payback Period</p>
                          <p className="text-3xl font-bold text-primary">{results.paybackPeriod} Years</p>
                        </div>
                        <Zap className="text-primary" size={48} />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary text-white">
                    <CardContent className="p-6 text-center">
                      <p className="text-lg mb-4">Ready to start saving?</p>
                      <Button variant="secondary" size="lg" className="w-full">
                        Get Detailed Proposal
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card className="flex items-center justify-center h-full">
                  <CardContent className="text-center py-20">
                    <CalcIcon className="mx-auto text-muted-foreground mb-4" size={64} />
                    <h3 className="text-xl font-semibold mb-2">Enter Your Details</h3>
                    <p className="text-muted-foreground">
                      Fill in the form to calculate your solar savings instantly
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Understanding Your Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">System Size</h3>
                  <p className="text-sm text-muted-foreground">
                    Calculated based on your monthly consumption. 1 kW system generates approximately 4-5 units per day in NCR region.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Government Subsidy</h3>
                  <p className="text-sm text-muted-foreground">
                    Under PM Surya Ghar Yojana: ₹30,000/kW for first 2kW, then ₹18,000/kW up to maximum ₹1,08,000.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Payback Period</h3>
                  <p className="text-sm text-muted-foreground">
                    Time to recover your investment through electricity bill savings. Typically 3-5 years with subsidy.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">25-Year Savings</h3>
                  <p className="text-sm text-muted-foreground">
                    Total savings over panel warranty period. Includes electricity bill savings minus initial investment.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Calculator;