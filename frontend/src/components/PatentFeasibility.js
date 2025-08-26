import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { FileText, Shield, Lightbulb, Award } from "lucide-react";

const PatentFeasibility = () => {
  const patentAspects = [
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Novelty Factors",
      description: "Species-specific AI recognition combined with adaptive IoT repelling mechanisms integrated with solar power capability",
      color: "from-yellow-500 to-orange-500",
      highlights: [
        "Multi-species AI detection algorithm",
        "Adaptive repellent selection logic", 
        "Solar-ready IoT architecture",
        "Farmer-friendly mobile interface"
      ]
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Patent Claim Draft",
      description: "A non-lethal AI-IoT system for farmland animal intrusion detection and species-specific repelling with real-time farmer notification",
      color: "from-blue-500 to-blue-600",
      highlights: [
        "System architecture patent",
        "AI algorithm innovation",
        "Hardware integration method",
        "User interface design"
      ]
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "IPC Classification",
      description: "International Patent Classification under A01M - Agricultural protective devices and pest control apparatus",
      color: "from-green-500 to-emerald-600",
      highlights: [
        "A01M - Agricultural devices",
        "G06V - Image/video recognition",
        "H04L - Data transmission",
        "G05B - Control systems"
      ]
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Publication Scope",
      description: "IEEE paper potential focusing on AI-IoT integration for agricultural wildlife management and sustainability",
      color: "from-purple-500 to-indigo-600",
      highlights: [
        "IEEE Computer Society",
        "Agricultural Engineering journals",
        "IoT & AI conferences",
        "Sustainability publications"
      ]
    }
  ];

  const competitiveAnalysis = [
    { aspect: "AI Species Detection", existing: "Generic motion detection", ours: "Species-specific YOLOv8", advantage: "95% accuracy vs 60%" },
    { aspect: "Repellent Mechanism", existing: "Single-type scaring", ours: "Adaptive multi-modal", advantage: "Species-appropriate response" },
    { aspect: "Power Management", existing: "Grid-dependent", ours: "Solar-ready design", advantage: "Off-grid capability" },
    { aspect: "User Interface", existing: "Basic alerts", ours: "Comprehensive dashboard", advantage: "Real-time analytics" }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-indigo-100 text-indigo-700 border-indigo-200">
            Intellectual Property
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Patent Feasibility & Research Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Strong potential for intellectual property protection and academic publication 
            through novel integration of AI, IoT, and sustainable agriculture technologies.
          </p>
        </div>

        {/* Patent Aspects */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {patentAspects.map((aspect, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white border-0 shadow-lg">
              <CardContent className="p-8">
                <div className={`w-16 h-16 bg-gradient-to-br ${aspect.color} rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                  {aspect.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {aspect.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {aspect.description}
                </p>
                <div className="space-y-2">
                  {aspect.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Competitive Analysis */}
        <Card className="mb-12 bg-gradient-to-br from-gray-50 to-blue-50 border-blue-200">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Competitive Advantage Analysis
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 font-bold text-gray-900">Aspect</th>
                    <th className="text-left py-4 px-4 font-bold text-gray-900">Existing Solutions</th>
                    <th className="text-left py-4 px-4 font-bold text-gray-900">Our Innovation</th>
                    <th className="text-left py-4 px-4 font-bold text-gray-900">Advantage</th>
                  </tr>
                </thead>
                <tbody>
                  {competitiveAnalysis.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-white transition-colors">
                      <td className="py-4 px-4 font-semibold text-gray-900">{item.aspect}</td>
                      <td className="py-4 px-4 text-gray-600">{item.existing}</td>
                      <td className="py-4 px-4 text-emerald-700 font-medium">{item.ours}</td>
                      <td className="py-4 px-4">
                        <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                          {item.advantage}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Patent Strategy */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <FileText className="h-6 w-6 mr-2 text-blue-600" />
                Patent Filing Strategy
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Provisional Patent</h4>
                    <p className="text-sm text-gray-600">File provisional application to establish priority date</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Complete Specification</h4>
                    <p className="text-sm text-gray-600">Submit detailed technical specifications and claims</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">International Filing</h4>
                    <p className="text-sm text-gray-600">PCT application for global protection</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="h-6 w-6 mr-2 text-purple-600" />
                Research Publication Plan
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Conference Paper</h4>
                    <p className="text-sm text-gray-600">IEEE International Conference on IoT & AI</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Journal Publication</h4>
                    <p className="text-sm text-gray-600">IEEE Transactions on Agricultural Engineering</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Case Study</h4>
                    <p className="text-sm text-gray-600">Field deployment results and impact analysis</p>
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

export default PatentFeasibility;