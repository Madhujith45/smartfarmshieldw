import React from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import ProblemStatement from "../components/ProblemStatement";
import Objectives from "../components/Objectives";
import Methodology from "../components/Methodology";
import ExpectedOutcomes from "../components/ExpectedOutcomes";
import IndustryRelevance from "../components/IndustryRelevance";
import PatentFeasibility from "../components/PatentFeasibility";
import Budget from "../components/Budget";
import Roadmap from "../components/Roadmap";
import TeamSection from "../components/TeamSection";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-amber-50">
      <Header />
      <main>
        <HeroSection />
        <ProblemStatement />
        <Objectives />
        <Methodology />
        <ExpectedOutcomes />
        <IndustryRelevance />
        <PatentFeasibility />
        <Budget />
        <Roadmap />
        <TeamSection />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;