import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Camera, Brain, Wifi, Zap, Smartphone, ChevronRight, PlayCircle } from "lucide-react";

const Methodology = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const methodologySteps = [
    {
      id: 1,
      icon: <Camera className="h-8 w-8" />,
      title: "Camera Captures Activity",
      description: "High-resolution camera continuously monitors farm perimeter, capturing real-time footage of animal activity with night vision capabilities.",
      details: "Raspberry Pi Camera Module v2, 8MP resolution, automatic day/night switching",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      icon: <Brain className="h-8 w-8" />,
      title: "AI Model Identification",
      description: "YOLOv8 Nano with TensorFlow Lite processes images in real-time to identify specific animal species and their behavior patterns.",
      details: "Species detection: Boar, Elephant, Deer, Birds with 95%+ accuracy",
      color: "from-emerald-500 to-emerald-600"
    },
    {
      id: 3,
      icon: <Wifi className="h-8 w-8" />,
      title: "IoT Controller Processing",
      description: "ESP32 microcontroller with relay modules receives AI detection data and selects appropriate repellent mechanism based on animal type.",
      details: "ESP32 with WiFi/Bluetooth, 16-channel relay control, sensor integration",
      color: "from-amber-500 to-amber-600"
    },
    {
      id: 4,
      icon: <Zap className="h-8 w-8" />,
      title: "Species-Specific Repellent",
      description: "Automated deployment of humane repellents: ultrasonic sounds for boars, LED strobes for elephants, water spray for deer.",
      details: "Non-lethal, adaptive responses based on animal behavior research",
      color: "from-red-500 to-red-600"
    },
    {
      id: 5,
      icon: <Smartphone className="h-8 w-8" />,
      title: "Farmer Alert System",
      description: "Instant notifications sent to farmer's mobile device with animal type, location, and action taken via web/mobile dashboard.",
      details: "Real-time alerts, SMS backup, data logging and analytics",
      color: "from-purple-500 to-purple-600"
    }
  ];

  const playDemo = () => {
    setIsPlaying(true);
    setCurrentStep(0);
    
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= methodologySteps.length - 1) {
          clearInterval(interval);
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 2000);
  };

  return (
    <section id="methodology" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-emerald-100 text-emerald-700 border-emerald-200">
            System Architecture
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How Our System Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive 5-step process from detection to action, powered by 
            cutting-edge AI and IoT technology.
          </p>
        </div>

        {/* Interactive Demo Button */}
        <div className="text-center mb-12">
          <Button 
            onClick={playDemo}
            disabled={isPlaying}
            size="lg"
            className="bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700"
          >
            <PlayCircle className="h-5 w-5 mr-2" />
            {isPlaying ? "Playing Demo..." : "Play Interactive Demo"}
          </Button>
        </div>

        {/* Flow Chart */}
        <div className="mb-16">
          <div className="flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-4">
            {methodologySteps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <Card 
                  className={`w-full max-w-sm transition-all duration-500 transform ${
                    currentStep === index 
                      ? 'scale-105 shadow-xl ring-4 ring-emerald-200' 
                      : 'hover:scale-102 shadow-lg'
                  }`}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4 text-white transition-transform duration-300 ${
                      currentStep === index ? 'animate-pulse' : ''
                    }`}>
                      {step.icon}
                    </div>
                    <div className="mb-2">
                      <Badge variant="outline" className="text-xs mb-2">
                        Step {step.id}
                      </Badge>
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      {step.description}
                    </p>
                    <p className="text-xs text-gray-500 italic">
                      {step.details}
                    </p>
                  </CardContent>
                </Card>
                
                {index < methodologySteps.length - 1 && (
                  <div className="hidden lg:flex items-center mx-2">
                    <ChevronRight className={`h-8 w-8 transition-colors duration-500 ${
                      currentStep >= index ? 'text-emerald-500' : 'text-gray-300'
                    }`} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Power & Connectivity
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Grid + Battery backup (Solar-ready future)</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>WiFi/4G connectivity for remote monitoring</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Low power consumption (less than 50W)</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Weather-resistant IP65 enclosure</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                AI & Detection Specs
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>YOLOv8 Nano (3MB model size)</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>95%+ detection accuracy</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Real-time processing (30 FPS)</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Night vision capability</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Methodology;