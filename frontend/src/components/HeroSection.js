import React from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Zap, Leaf, Smartphone, Sun } from "lucide-react";

const HeroSection = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-gradient-to-r from-emerald-100 to-blue-100 text-emerald-700 border-emerald-200">
            Research Innovation Project
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            AI & IoT-Based{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Animal Recognition
            </span>{" "}
            and Repelling System for{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              Smart Farming
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Revolutionizing agriculture through intelligent animal detection and humane repelling technology. 
            Protecting crops, preserving wildlife, and empowering farmers across India.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 px-8 py-3"
              onClick={() => scrollToSection('methodology')}
            >
              Explore Technology
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-3"
              onClick={() => scrollToSection('problem')}
            >
              View Research
            </Button>
          </div>

          {/* Mission Icons */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-200 bg-white/80 backdrop-blur-sm">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">AI Powered</h3>
              <p className="text-sm text-gray-600">YOLOv8 Detection</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-200 bg-white/80 backdrop-blur-sm">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">IoT Ready</h3>
              <p className="text-sm text-gray-600">ESP32 Control</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-200 bg-white/80 backdrop-blur-sm">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Smartphone className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Mobile App</h3>
              <p className="text-sm text-gray-600">Real-time Alerts</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-200 bg-white/80 backdrop-blur-sm">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Sun className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Solar Ready</h3>
              <p className="text-sm text-gray-600">Sustainable Power</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-200 bg-white/80 backdrop-blur-sm">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="text-white text-lg">🌍</div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">SDG Aligned</h3>
              <p className="text-sm text-gray-600">Global Impact</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;