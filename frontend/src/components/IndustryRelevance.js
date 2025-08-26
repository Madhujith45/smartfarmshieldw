import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { TrendingUp, Building2, Users, Globe2, PieChart } from "lucide-react";

const IndustryRelevance = () => {
  const [selectedSegment, setSelectedSegment] = useState(null);

  const industryData = {
    growth: 18, // CAGR %
    marketSize: 3.5, // Billion USD
    segments: [
      { name: "Precision Farming", percentage: 35, color: "bg-emerald-500", description: "AI-driven crop monitoring and optimization" },
      { name: "Livestock Monitoring", percentage: 25, color: "bg-blue-500", description: "IoT-based animal health tracking" },
      { name: "Supply Chain", percentage: 20, color: "bg-amber-500", description: "Farm-to-fork traceability" },
      { name: "Weather Analytics", percentage: 12, color: "bg-purple-500", description: "Climate prediction and adaptation" },
      { name: "Crop Protection", percentage: 8, color: "bg-red-500", description: "Our focus area - wildlife conflict management" }
    ]
  };

  const societalImpacts = [
    {
      icon: <Users className="h-8 w-8" />,
      title: "Farmer Migration Reduction",
      description: "Wildlife conflict is a leading cause of farmer distress and rural-to-urban migration",
      source: "The Hindu 2023",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: "Economic Stability",
      description: "Preserving agricultural income and rural employment opportunities",
      source: "Economic Survey 2023",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <Globe2 className="h-8 w-8" />,
      title: "Policy Alignment",
      description: "Supporting Digital India, Smart Villages, and Viksit Bharat 2047 initiatives",
      source: "Govt. of India",
      color: "from-blue-500 to-blue-600"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-purple-100 text-purple-700 border-purple-200">
            Market & Society Impact
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Industry & Societal Relevance
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Positioned at the intersection of rapid AgriTech growth and critical societal needs, 
            our solution addresses both market opportunities and humanitarian challenges.
          </p>
        </div>

        {/* Market Growth Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
            <CardContent className="p-8">
              <TrendingUp className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <div className="text-4xl font-bold text-emerald-600 mb-2">{industryData.growth}%</div>
              <p className="text-gray-700 font-semibold">CAGR Growth</p>
              <p className="text-sm text-gray-600 mt-2">Indian AgriTech Market</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-8">
              <PieChart className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <div className="text-4xl font-bold text-blue-600 mb-2">${industryData.marketSize}B</div>
              <p className="text-gray-700 font-semibold">Market Size</p>
              <p className="text-sm text-gray-600 mt-2">AI+IoT by 2027</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
            <CardContent className="p-8">
              <Building2 className="h-12 w-12 text-amber-600 mx-auto mb-4" />
              <div className="text-4xl font-bold text-amber-600 mb-2">NASSCOM</div>
              <p className="text-gray-700 font-semibold">2023 Report</p>
              <p className="text-sm text-gray-600 mt-2">Market Research Source</p>
            </CardContent>
          </Card>
        </div>

        {/* AgriTech Market Segments */}
        <Card className="mb-16 bg-white shadow-xl border-0">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              AgriTech Market Segments (2027 Projection)
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Interactive Pie Chart */}
              <div className="space-y-4">
                {industryData.segments.map((segment, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                      selectedSegment === index 
                        ? 'bg-gray-50 shadow-md scale-105' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedSegment(selectedSegment === index ? null : index)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full ${segment.color}`}></div>
                        <span className="font-semibold text-gray-900">{segment.name}</span>
                      </div>
                      <span className="font-bold text-lg text-gray-900">{segment.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                      <div 
                        className={`h-3 rounded-full transition-all duration-500 ${segment.color}`}
                        style={{ 
                          width: selectedSegment === index ? `${segment.percentage}%` : '0%' 
                        }}
                      ></div>
                    </div>
                    {selectedSegment === index && (
                      <p className="text-sm text-gray-600 mt-2 animate-fadeIn">
                        {segment.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Market Insights */}
              <div className="space-y-6">
                <h4 className="text-xl font-bold text-gray-900">Market Position</h4>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 p-4 rounded-lg border-l-4 border-emerald-500">
                    <p className="text-gray-700">
                      <strong>Crop Protection (8%)</strong> - Our target segment with significant 
                      growth potential in wildlife conflict management solutions.
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
                    <p className="text-gray-700">
                      <strong>Innovation Gap:</strong> Limited solutions exist for automated, 
                      species-specific animal repelling systems in Indian agriculture.
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border-l-4 border-purple-500">
                    <p className="text-gray-700">
                      <strong>Scalability:</strong> Raspberry Pi + IoT approach enables 
                      cost-effective deployment across diverse farm sizes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Societal Impact */}
        <div className="grid md:grid-cols-3 gap-8">
          {societalImpacts.map((impact, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className={`w-16 h-16 bg-gradient-to-br ${impact.color} rounded-2xl flex items-center justify-center mx-auto mb-6 text-white`}>
                  {impact.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {impact.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {impact.description}
                </p>
                <Badge variant="outline" className="text-xs bg-gray-50">
                  Source: {impact.source}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Policy Alignment */}
        <Card className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Policy & Initiative Alignment</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-white font-bold">DI</span>
                </div>
                <h4 className="font-bold text-gray-900">Digital India</h4>
                <p className="text-sm text-gray-600">Technology-driven rural development</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-white font-bold">SV</span>
                </div>
                <h4 className="font-bold text-gray-900">Smart Villages</h4>
                <p className="text-sm text-gray-600">IoT-enabled agricultural communities</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-white font-bold">VB</span>
                </div>
                <h4 className="font-bold text-gray-900">Viksit Bharat 2047</h4>
                <p className="text-sm text-gray-600">Developed India vision alignment</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default IndustryRelevance;