import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Handshake, Heart, Rocket, Mail, Phone, MapPin } from "lucide-react";

const CallToAction = () => {
  const actionCards = [
    {
      icon: <Handshake className="h-8 w-8" />,
      title: "Partner With Us",
      description: "Join our mission to revolutionize agriculture through AI and IoT. We're seeking agricultural institutions, technology companies, and research organizations.",
      buttonText: "Become a Partner",
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100"
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Support Innovation",
      description: "Support sustainable farming innovation that protects both crops and wildlife. Help us scale this solution to reach thousands of farmers.",
      buttonText: "Support Our Mission",
      color: "from-emerald-500 to-emerald-600", 
      bgColor: "from-emerald-50 to-emerald-100"
    },
    {
      icon: <Rocket className="h-8 w-8" />,
      title: "Pilot Project",
      description: "Ready to implement our solution on your farm or research facility? Join our pilot program and be among the first to experience the technology.",
      buttonText: "Join Pilot Program",
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100"
    }
  ];

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      value: "wordsonjayakumara@gmail.com",
      action: "mailto:wordsonjayakumara@gmail.com"
    },
    {
      icon: <Phone className="h-5 w-5" />,
      label: "Phone", 
      value: "+91 98765 43210",
      action: "tel:+919876543210"
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      label: "Location",
      value: "Tamil Nadu, India",
      action: null
    }
  ];

  return (
    <section id="cta" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-indigo-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">
            Join the Movement
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Together, Let's Build{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Safer, Smarter Farms
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Be part of the agricultural revolution that protects crops, preserves wildlife, 
            and empowers farmers across India. Your partnership can help us scale this 
            innovation to create nationwide impact.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {actionCards.map((card, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 bg-white/10 backdrop-blur-md border border-white/20">
              <CardContent className="p-8 text-center">
                <div className={`w-16 h-16 bg-gradient-to-br ${card.color} rounded-2xl flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {card.title}
                </h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  {card.description}
                </p>
                <Button 
                  size="lg"
                  className={`w-full bg-gradient-to-r ${card.color} hover:shadow-lg transition-all duration-300`}
                >
                  {card.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Research Impact Statement */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20 mb-12">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Research-to-Impact Vision
            </h3>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-6">
              "Our research goes beyond academic publication. We're committed to translating 
              innovation into real-world solutions that transform farmers' lives, protect wildlife, 
              and contribute to sustainable agriculture. Every partnership, every pilot project, 
              and every line of code brings us closer to a future where technology and nature 
              coexist harmoniously."
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 mt-8">
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-lg p-3">
                Research Excellence
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-lg p-3">
                Real-world Impact
              </Badge>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-lg p-3">
                Sustainable Innovation
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="bg-white/5 backdrop-blur-md border border-white/10">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">{info.label}</p>
                        {info.action ? (
                          <a 
                            href={info.action}
                            className="text-white hover:text-emerald-400 transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-white">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-6">Quick Links</h3>
                <div className="space-y-3">
                  <a href="#problem" className="block text-gray-300 hover:text-white transition-colors">
                    Research Problem
                  </a>
                  <a href="#methodology" className="block text-gray-300 hover:text-white transition-colors">
                    Technical Approach
                  </a>
                  <a href="#team" className="block text-gray-300 hover:text-white transition-colors">
                    Meet the Team
                  </a>
                  <a href="https://customer-assets.emergentagent.com/job_49724bca-0144-4f78-a477-52f21195e174/artifacts/2wbufyz1_TNSCST-SPS-2025-WNJ.pdf" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="block text-gray-300 hover:text-white transition-colors">
                    Download Research Paper
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CallToAction;