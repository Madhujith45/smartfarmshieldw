import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Brain, Wifi, Smartphone, Sun, Globe } from "lucide-react";

const Objectives = () => {
  const objectives = [
    {
      icon: <Brain className="h-8 w-8" />,
      title: "AI-Powered Recognition",
      description: "Develop an AI-powered animal recognition system deployable on Raspberry Pi using YOLOv8 Nano and TensorFlow Lite for real-time detection.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Wifi className="h-8 w-8" />,
      title: "IoT Integration", 
      description: "Integrate IoT-based adaptive repellent mechanisms including sound, water spray, and LED lights controlled by ESP32 microcontroller.",
      color: "from-emerald-500 to-emerald-600"
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Farmer Dashboard",
      description: "Create a real-time farmer dashboard (web + mobile) accessible on low-cost networks with instant alerts and monitoring capabilities.",
      color: "from-amber-500 to-amber-600"
    },
    {
      icon: <Sun className="h-8 w-8" />,
      title: "Sustainable Design",
      description: "Ensure the system is non-lethal, solar-ready, and farmer-friendly with low power consumption and weather-resistant design.",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "SDG Alignment",
      description: "Align with UN Sustainable Development Goals (SDG 2: Zero Hunger, SDG 13: Climate Action, SDG 15: Life on Land).",
      color: "from-green-500 to-green-600"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">
            Research Objectives
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Project Goals & Objectives
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive approach to solving agricultural wildlife conflicts through 
            innovative technology and sustainable practices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {objectives.map((objective, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg"
            >
              <CardContent className="p-8">
                <div className={`w-16 h-16 bg-gradient-to-br ${objective.color} rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                  {objective.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {objective.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {objective.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Icons Summary */}
        <Card className="bg-gradient-to-r from-blue-50 to-emerald-50 border-blue-200">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Mission Components</h3>
              <div className="flex flex-wrap justify-center items-center gap-8">
                <div className="flex items-center space-x-2">
                  <div className="text-3xl">🧠</div>
                  <span className="text-lg font-semibold text-gray-700">AI</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-3xl">📡</div>
                  <span className="text-lg font-semibold text-gray-700">IoT</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-3xl">📱</div>
                  <span className="text-lg font-semibold text-gray-700">Mobile</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-3xl">☀️</div>
                  <span className="text-lg font-semibold text-gray-700">Solar</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-3xl">🌍</div>
                  <span className="text-lg font-semibold text-gray-700">Global</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Objectives;