import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Leaf, Github, Linkedin, Mail, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const teamSocials = [
    {
      name: "Wordson Jayakumar",
      role: "AI Specialist",
      link: "https://embedded-innovator.preview.emergentagent.com/",
      icon: <ExternalLink className="h-4 w-4" />
    },
    {
      name: "Ruthiskumar D", 
      role: "IoT Engineer",
      link: "https://www.linkedin.com/in/ruthiskumar-d-942886334/",
      icon: <Linkedin className="h-4 w-4" />
    },
    {
      name: "Kiruthika P",
      role: "Dashboard Developer", 
      link: "https://www.linkedin.com/in/kiruthika-p-5a2887292/",
      icon: <Linkedin className="h-4 w-4" />
    }
  ];

  const quickLinks = [
    { name: "Research Problem", href: "#problem" },
    { name: "Methodology", href: "#methodology" },
    { name: "Expected Outcomes", href: "#outcomes" },
    { name: "Team", href: "#team" }
  ];

  const resources = [
    { 
      name: "TNSCST Research Paper", 
      href: "https://customer-assets.emergentagent.com/job_49724bca-0144-4f78-a477-52f21195e174/artifacts/2wbufyz1_TNSCST-SPS-2025-WNJ.pdf",
      external: true 
    },
    { name: "Technical Specifications", href: "#methodology" },
    { name: "Budget Breakdown", href: "#budget" },
    { name: "Partnership Opportunities", href: "#cta" }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-slate-800 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center">
                <Leaf className="h-7 w-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Smart Farming Research</h3>
                <p className="text-gray-400 text-sm">AI & IoT Animal Recognition System</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Revolutionizing agriculture through intelligent animal detection and humane 
              repelling technology. Protecting crops, preserving wildlife, and empowering 
              farmers across India.
            </p>

            <div className="flex flex-wrap gap-3">
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                TNSCST 2025 Project
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                MIT-Level Research
              </Badge>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                SDG Aligned
              </Badge>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-emerald-400 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a 
                    href={resource.href}
                    target={resource.external ? "_blank" : undefined}
                    rel={resource.external ? "noopener noreferrer" : undefined}
                    className="text-gray-400 hover:text-emerald-400 transition-colors duration-200 flex items-center"
                  >
                    {resource.name}
                    {resource.external && <ExternalLink className="h-3 w-3 ml-1" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Team Section */}
        <Card className="bg-white/5 backdrop-blur-md border border-white/10 mb-8">
          <CardContent className="p-6">
            <h4 className="text-lg font-semibold text-white mb-4 text-center">Research Team</h4>
            <div className="grid md:grid-cols-3 gap-4">
              {teamSocials.map((member, index) => (
                <a
                  key={index}
                  href={member.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200 group"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    {member.icon}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{member.name}</p>
                    <p className="text-gray-400 text-xs">{member.role}</p>
                  </div>
                </a>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-gray-400 text-sm">
                © {currentYear} Smart Farming Research Project. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Funded by Tamil Nadu State Council for Science and Technology (TNSCST) 2025
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <p className="text-xs text-gray-500">Built with</p>
                <div className="flex items-center space-x-1">
                  <span className="text-red-400">♥</span>
                  <span className="text-gray-400 text-xs">for sustainable agriculture</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sustainability Message */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 px-6 py-3 rounded-full border border-emerald-500/30">
            <Leaf className="h-4 w-4 text-emerald-400" />
            <span className="text-sm text-gray-300">
              Technology for Sustainable Agriculture & Wildlife Conservation
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;