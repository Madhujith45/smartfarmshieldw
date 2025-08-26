import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { IndianRupee, PieChart, CheckCircle, AlertCircle } from "lucide-react";

const Budget = () => {
  const [selectedCategory, setSelectedCategory] = useState(0);

  const budgetData = {
    total: 10000,
    categories: [
      {
        name: "Materials",
        amount: 6000,
        percentage: 60,
        color: "bg-blue-500",
        items: [
          { item: "Raspberry Pi 4 (4GB)", cost: 4500 },
          { item: "Pi Camera Module v2 (8MP)", cost: 1200 },
          { item: "ESP32 DevKit", cost: 300 }
        ]
      },
      {
        name: "Consumables", 
        amount: 2500,
        percentage: 25,
        color: "bg-emerald-500",
        items: [
          { item: "Ultrasonic & Motion Sensors", cost: 600 },
          { item: "16-Channel Relay Module", cost: 350 },
          { item: "LED Strips & Sound Modules", cost: 900 },
          { item: "Wiring & Connectors", cost: 650 }
        ]
      },
      {
        name: "Miscellaneous",
        amount: 1500, 
        percentage: 15,
        color: "bg-amber-500",
        items: [
          { item: "12V Battery (7Ah)", cost: 1200 },
          { item: "Weatherproof Casing (IP65)", cost: 300 }
        ]
      }
    ]
  };

  const compliancePoints = [
    "Total budget: ₹10,000 (within TNSCST 2025 grant guidelines)",
    "Cost-effective Raspberry Pi platform for scalability",
    "Locally sourced components where possible", 
    "Modular design for easy maintenance and upgrades"
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
            Project Budget
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Budget Breakdown - Within ₹10,000
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Optimized budget allocation ensuring cost-effectiveness while maintaining 
            high-quality components and meeting TNSCST 2025 grant requirements.
          </p>
        </div>

        {/* Budget Overview Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
            <CardContent className="p-6">
              <IndianRupee className="h-8 w-8 text-indigo-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-indigo-600 mb-1">₹{budgetData.total.toLocaleString()}</div>
              <p className="text-sm text-gray-600">Total Budget</p>
            </CardContent>
          </Card>

          {budgetData.categories.map((category, index) => (
            <Card 
              key={index}
              className={`text-center cursor-pointer transition-all duration-300 ${
                selectedCategory === index 
                  ? 'ring-4 ring-emerald-200 shadow-xl scale-105' 
                  : 'hover:shadow-lg hover:scale-102'
              }`}
              onClick={() => setSelectedCategory(index)}
            >
              <CardContent className="p-6">
                <div className={`w-8 h-8 ${category.color} rounded-full mx-auto mb-3`}></div>
                <div className="text-xl font-bold text-gray-900 mb-1">₹{category.amount.toLocaleString()}</div>
                <p className="text-sm text-gray-600">{category.name}</p>
                <Badge className="mt-2 bg-gray-100 text-gray-700">
                  {category.percentage}%
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Interactive Budget Breakdown */}
        <Card className="mb-12 bg-white shadow-xl border-0">
          <CardContent className="p-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Pie Chart Visualization */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <PieChart className="h-6 w-6 mr-2 text-emerald-600" />
                  Budget Distribution
                </h3>
                
                <div className="space-y-4">
                  {budgetData.categories.map((category, index) => (
                    <div 
                      key={index}
                      className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                        selectedCategory === index 
                          ? 'bg-emerald-50 shadow-md' 
                          : 'hover:bg-gray-50'
                      }`}
                      onClick={() => setSelectedCategory(index)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded-full ${category.color}`}></div>
                          <span className="font-semibold text-gray-900">{category.name}</span>
                        </div>
                        <span className="font-bold text-gray-900">₹{category.amount.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all duration-500 ${category.color}`}
                          style={{ 
                            width: selectedCategory === index ? `${category.percentage}%` : '0%' 
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  {budgetData.categories[selectedCategory].name} - Detailed Breakdown
                </h3>
                
                <div className="space-y-3">
                  {budgetData.categories[selectedCategory].items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">{item.item}</span>
                      <span className="font-semibold text-gray-900">₹{item.cost.toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg border-l-4 border-emerald-500">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900">Category Total:</span>
                    <span className="text-xl font-bold text-emerald-600">
                      ₹{budgetData.categories[selectedCategory].amount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compliance & Features */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <CheckCircle className="h-6 w-6 mr-2 text-green-600" />
                TNSCST 2025 Compliance
              </h3>
              <div className="space-y-4">
                {compliancePoints.map((point, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 text-sm">{point}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <AlertCircle className="h-6 w-6 mr-2 text-blue-600" />
                Cost Optimization Features
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Modular Design</h4>
                    <p className="text-sm text-gray-600">Easy component replacement and upgrades</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Scalable Architecture</h4>
                    <p className="text-sm text-gray-600">Single unit can protect up to 5 acres</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Low Maintenance</h4>
                    <p className="text-sm text-gray-600">Self-diagnostic capabilities and alerts</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">ROI in One Season</h4>
                    <p className="text-sm text-gray-600">Pays back investment through crop savings</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Budget;