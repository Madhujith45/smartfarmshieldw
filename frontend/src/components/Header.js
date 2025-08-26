import React, { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X, FileText, Users, Target } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-emerald-200 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">AI</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-gray-900">Smart Farming Research</h1>
              <p className="text-xs text-gray-600">AI & IoT Animal Recognition System</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('problem')}
              className="text-gray-700 hover:text-emerald-600 transition-colors duration-200"
            >
              Problem
            </button>
            <button 
              onClick={() => scrollToSection('methodology')}
              className="text-gray-700 hover:text-emerald-600 transition-colors duration-200"
            >
              Methodology
            </button>
            <button 
              onClick={() => scrollToSection('outcomes')}
              className="text-gray-700 hover:text-emerald-600 transition-colors duration-200"
            >
              Outcomes
            </button>
            <button 
              onClick={() => scrollToSection('team')}
              className="text-gray-700 hover:text-emerald-600 transition-colors duration-200"
            >
              Team
            </button>
            <Button 
              onClick={() => scrollToSection('cta')}
              className="bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700"
            >
              Partner With Us
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button 
              onClick={() => scrollToSection('problem')}
              className="block w-full text-left py-2 text-gray-700 hover:text-emerald-600"
            >
              Problem Statement
            </button>
            <button 
              onClick={() => scrollToSection('methodology')}
              className="block w-full text-left py-2 text-gray-700 hover:text-emerald-600"
            >
              Methodology
            </button>
            <button 
              onClick={() => scrollToSection('outcomes')}
              className="block w-full text-left py-2 text-gray-700 hover:text-emerald-600"
            >
              Expected Outcomes
            </button>
            <button 
              onClick={() => scrollToSection('team')}
              className="block w-full text-left py-2 text-gray-700 hover:text-emerald-600"
            >
              Team
            </button>
            <Button 
              onClick={() => scrollToSection('cta')}
              className="w-full bg-gradient-to-r from-emerald-600 to-blue-600"
            >
              Partner With Us
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;