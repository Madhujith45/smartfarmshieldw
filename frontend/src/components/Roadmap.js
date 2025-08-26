import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, MapPin, Users, Rocket, CheckCircle, Clock, Eye } from "lucide-react";

const Roadmap = () => {
  const [selectedPhase, setSelectedPhase] = useState(0);

  const timelineData = [
    {
      year: 2025,
      phase: "Prototype Development",
      status: "current",
      icon: "🛠️",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "from-emerald-50 to-emerald-100",
      description: "Complete system development and testing in Tamil Nadu farming communities",
      milestones: [
        "AI model training and optimization",
        "Hardware integration and testing", 
        "Field trials with 3 farmers",
        "Performance validation and refinement"
      ],
      location: "Tamil Nadu, India",
      budget: "₹10,000 (TNSCST Grant)",
      timeline: "Jan - Dec 2025"
    },
    {
      year: 2026,
      phase: "Pilot Deployment",
      status: "planned",
      icon: "🌾",
      color: "from-blue-500 to-blue-600", 
      bgColor: "from-blue-50 to-blue-100",
      description: "Scale deployment to 10 villages across different agricultural regions",
      milestones: [
        "Partnership with agricultural cooperatives",
        "Installation in 10 diverse farms",
        "Data collection and impact analysis",
        "Farmer training and support programs"
      ],
      location: "Multi-state deployment",
      budget: "₹5,00,000 (Seed funding)",
      timeline: "Jan - Dec 2026"
    },
    {
      year: 2027,
      phase: "Startup Incubation",
      status: "planned",
      icon: "🚀", 
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
      description: "Business incorporation, patent filing, and commercial production setup",
      milestones: [
        "Company incorporation and IP protection",
        "Series A funding and investor onboarding",
        "Manufacturing partnerships and supply chain",
        "Go-to-market strategy and sales team"
      ],
      location: "Pan-India operations",
      budget: "₹2 Crore (Series A)",
      timeline: "Jan - Dec 2027"
    },
    {
      year: 2030,
      phase: "Smart Village Integration",
      status: "vision",
      icon: "🏡",
      color: "from-amber-500 to-orange-500",
      bgColor: "from-amber-50 to-orange-50", 
      description: "Integration with Digital India Smart Village initiatives for nationwide adoption",
      milestones: [
        "Government partnership and policy integration",
        "Smart village ecosystem development",
        "International expansion planning",
        "Advanced AI and sustainability features"
      ],
      location: "National & International",
      budget: "₹10 Crore+ (Growth funding)",
      timeline: "2030 and beyond"
    }
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'current': return <Clock className="h-5 w-5 text-emerald-600" />;
      case 'planned': return <Calendar className="h-5 w-5 text-blue-600" />;
      case 'vision': return <Eye className="h-5 w-5 text-purple-600" />;
      default: return <CheckCircle className="h-5 w-5 text-gray-400" />;
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-amber-100 text-amber-700 border-amber-200">
            Vision Timeline
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Roadmap to Impact - 2025 to 2030
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Strategic progression from prototype to nationwide smart farming integration, 
            aligned with Digital India and sustainable development goals.
          </p>
        </div>

        {/* Timeline Overview */}
        <div className="flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-8 mb-16">
          {timelineData.map((phase, index) => (
            <div key={index} className="flex flex-col items-center">
              <Card 
                className={`w-full max-w-xs cursor-pointer transition-all duration-300 ${
                  selectedPhase === index 
                    ? 'ring-4 ring-emerald-200 shadow-xl scale-105' 
                    : 'hover:shadow-lg hover:scale-102'
                }`}
                onClick={() => setSelectedPhase(index)}
              >
                <CardContent className={`p-6 text-center bg-gradient-to-br ${phase.bgColor}`}>
                  <div className="text-4xl mb-3">{phase.icon}</div>
                  <div className="flex items-center justify-center mb-2">
                    {getStatusIcon(phase.status)}
                    <span className="ml-2 font-bold text-2xl text-gray-900">{phase.year}</span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {phase.phase}
                  </h3>
                  <Badge className={`bg-gradient-to-r ${phase.color} text-white border-0`}>
                    {phase.status.toUpperCase()}
                  </Badge>
                </CardContent>
              </Card>
              
              {index < timelineData.length - 1 && (
                <div className="hidden lg:block w-16 h-1 bg-gradient-to-r from-gray-300 to-gray-400 mt-4"></div>
              )}
            </div>
          ))}
        </div>

        {/* Detailed Phase Information */}
        <Card className="bg-white shadow-xl border-0 mb-12">
          <CardContent className="p-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center mb-6">
                  <div className="text-4xl mr-4">{timelineData[selectedPhase].icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {timelineData[selectedPhase].year} - {timelineData[selectedPhase].phase}
                    </h3>
                    <p className="text-gray-600">{timelineData[selectedPhase].description}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <h4 className="font-bold text-gray-900 text-lg">Key Milestones:</h4>
                  {timelineData[selectedPhase].milestones.map((milestone, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{milestone}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-lg">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      <div>
                        <span className="font-semibold text-gray-900">Location: </span>
                        <span className="text-gray-700">{timelineData[selectedPhase].location}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Users className="h-5 w-5 text-green-600" />
                      <div>
                        <span className="font-semibold text-gray-900">Budget: </span>
                        <span className="text-gray-700">{timelineData[selectedPhase].budget}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-purple-600" />
                      <div>
                        <span className="font-semibold text-gray-900">Timeline: </span>
                        <span className="text-gray-700">{timelineData[selectedPhase].timeline}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phase-specific highlights */}
                <Card className={`bg-gradient-to-r ${timelineData[selectedPhase].bgColor} border-0`}>
                  <CardContent className="p-6">
                    <h4 className="font-bold text-gray-900 mb-3">Phase Highlights:</h4>
                    {selectedPhase === 0 && (
                      <p className="text-gray-700 text-sm">TNSCST 2025 funded research project with focus on technical validation and farmer acceptance testing.</p>
                    )}
                    {selectedPhase === 1 && (
                      <p className="text-gray-700 text-sm">Multi-village deployment to validate scalability and gather comprehensive usage data across diverse agricultural conditions.</p>
                    )}
                    {selectedPhase === 2 && (
                      <p className="text-gray-700 text-sm">Commercial venture establishment with patent protection, manufacturing partnerships, and sustainable business model development.</p>
                    )}
                    {selectedPhase === 3 && (
                      <p className="text-gray-700 text-sm">Integration with national digital infrastructure supporting Smart Villages and contributing to India's agricultural transformation.</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Success Metrics */}
        <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Expected Impact by 2030</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-bold text-indigo-600 mb-2">1000+</div>
                <p className="text-gray-700">Farms Protected</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-600 mb-2">50%</div>
                <p className="text-gray-700">Crop Loss Reduction</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">₹100Cr</div>
                <p className="text-gray-700">Farmer Income Saved</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
                <p className="text-gray-700">Humane Solutions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Roadmap;