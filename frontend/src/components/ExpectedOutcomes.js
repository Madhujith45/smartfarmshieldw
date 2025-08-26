import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { TrendingDown, DollarSign, Clock, Heart, Award, BarChart3 } from "lucide-react";

const ExpectedOutcomes = () => {
  const [selectedOutcome, setSelectedOutcome] = useState(0);

  const outcomes = [
    {
      icon: <TrendingDown className="h-8 w-8" />,
      title: "50% Reduction in Crop Loss",
      description: "Significant decrease in animal-related crop damage through early detection and effective repelling mechanisms.",
      metric: "50%",
      unit: "Loss Reduction",
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100"
    },
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: "₹10,000 Savings per Acre",
      description: "Farmers save substantial income per season, with the system paying back its investment within one farming season.",
      metric: "₹10,000",
      unit: "per Acre/Season", 
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Reduced Farmer Stress",
      description: "Automated monitoring allows farmers to sleep peacefully without overnight crop protection duties.",
      metric: "24/7",
      unit: "Protection",
      color: "from-purple-500 to-purple-600", 
      bgColor: "from-purple-50 to-purple-100"
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Humane Solution",
      description: "Non-lethal, environmentally friendly approach that protects both crops and wildlife without harm.",
      metric: "100%",
      unit: "Non-lethal",
      color: "from-pink-500 to-pink-600",
      bgColor: "from-pink-50 to-pink-100"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Research Impact",
      description: "Scope for patent filing and IEEE paper publication, contributing to academic and commercial innovation.",
      metric: "Patent",
      unit: "+ IEEE Paper",
      color: "from-amber-500 to-amber-600",
      bgColor: "from-amber-50 to-amber-100"
    }
  ];

  const beforeAfterData = {
    before: { loss: 20000, stress: "High", sleep: "Disturbed", method: "Manual" },
    after: { loss: 10000, stress: "Low", sleep: "Peaceful", method: "Automated" }
  };

  return (
    <section id="outcomes" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-emerald-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-emerald-100 text-emerald-700 border-emerald-200">
            Expected Impact
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Expected Outcomes & Benefits
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Measurable impact on farmer livelihoods, crop protection, and agricultural sustainability 
            through our innovative technology solution.
          </p>
        </div>

        {/* Interactive Outcomes Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {outcomes.map((outcome, index) => (
            <Card 
              key={index}
              className={`group cursor-pointer transition-all duration-300 transform hover:-translate-y-2 ${
                selectedOutcome === index 
                  ? 'ring-4 ring-emerald-200 shadow-xl scale-105' 
                  : 'shadow-lg hover:shadow-xl'
              }`}
              onClick={() => setSelectedOutcome(index)}
            >
              <CardContent className={`p-8 bg-gradient-to-br ${outcome.bgColor} border-0`}>
                <div className={`w-16 h-16 bg-gradient-to-br ${outcome.color} rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                  {outcome.icon}
                </div>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {outcome.metric}
                  </div>
                  <div className="text-sm text-gray-600">
                    {outcome.unit}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {outcome.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {outcome.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Before/After Comparison Chart */}
        <Card className="bg-white shadow-xl border-0 mb-12">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 mr-2 text-emerald-600" />
                Before vs After Impact Analysis
              </h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Before */}
              <div className="text-center">
                <Badge className="mb-4 bg-red-100 text-red-700 border-red-200">
                  Before Implementation
                </Badge>
                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-600 mb-1">₹{beforeAfterData.before.loss.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Annual Loss per Acre</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-lg font-semibold text-red-600 mb-1">{beforeAfterData.before.stress}</div>
                    <div className="text-sm text-gray-600">Farmer Stress Level</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-lg font-semibold text-red-600 mb-1">{beforeAfterData.before.sleep}</div>
                    <div className="text-sm text-gray-600">Sleep Quality</div>
                  </div>
                </div>
              </div>

              {/* After */}
              <div className="text-center">
                <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
                  After Implementation
                </Badge>
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">₹{beforeAfterData.after.loss.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Annual Loss per Acre</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-lg font-semibold text-green-600 mb-1">{beforeAfterData.after.stress}</div>
                    <div className="text-sm text-gray-600">Farmer Stress Level</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-lg font-semibold text-green-600 mb-1">{beforeAfterData.after.sleep}</div>
                    <div className="text-sm text-gray-600">Sleep Quality</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Badge className="bg-gradient-to-r from-emerald-100 to-blue-100 text-emerald-700 text-lg p-3">
                System Pays Back Investment in 1 Season
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Success Stories with Real Images */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-48">
              <img 
                src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxmYXJtZXJzfGVufDB8fHx8MTc1NjE1NjU0OHww&ixlib=rb-4.1.0&q=85"
                alt="Happy farmers in protected fields"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-bold">Happy Farmers</h4>
                <p className="text-sm">Protected crops, peaceful nights</p>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-48">
              <img 
                src="https://images.unsplash.com/photo-1725338281767-5bbd183e5b54?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGFncmljdWx0dXJlJTIwdGVjaG5vbG9neXxlbnwwfHx8fDE3NTYxNTY1Mjl8MA&ixlib=rb-4.1.0&q=85"
                alt="Technology integrated farming"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-bold">Smart Technology</h4>
                <p className="text-sm">IoT & AI working 24/7</p>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-48">
              <img 
                src="https://images.unsplash.com/photo-1601593748611-3639718a6b0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxjcm9wJTIwcHJvdGVjdGlvbiUyMHN1Y2Nlc3N8ZW58MHx8fHwxNzU2MTU2NTQxfDA&ixlib=rb-4.1.0&q=85"
                alt="Successful crop protection"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-bold">Protected Crops</h4>
                <p className="text-sm">50% reduction in losses</p>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-48">
              <img 
                src="https://images.unsplash.com/photo-1731361183753-92449577ad30?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxzbWFydCUyMGZhcm1pbmclMjBJb1R8ZW58MHx8fHwxNzU2MTU2NTM1fDA&ixlib=rb-4.1.0&q=85"
                alt="Precision agriculture with technology"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-bold">Sustainable Future</h4>
                <p className="text-sm">Eco-friendly solutions</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Source Attribution */}
        <div className="text-center">
          <p className="text-sm text-gray-500">
            Economic impact data based on <span className="font-semibold">Economic Times 2023</span> agricultural loss reports
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExpectedOutcomes;