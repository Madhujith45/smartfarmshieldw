import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, TrendingUp, IndianRupee } from "lucide-react";

const ProblemStatement = () => {
  const [selectedStat, setSelectedStat] = useState(0);

  const cropLossData = [
    { animal: "Wild Boars", percentage: 40, color: "bg-red-500", icon: "🐗" },
    { animal: "Elephants", percentage: 25, color: "bg-orange-500", icon: "🐘" },
    { animal: "Deer & Others", percentage: 20, color: "bg-yellow-500", icon: "🦌" },
    { animal: "Birds", percentage: 15, color: "bg-green-500", icon: "🐦" }
  ];

  const newsReports = [
    {
      source: "The Hindu",
      date: "2024",
      headline: "Wild boar damage in Tamil Nadu: Farmers in Palani region have reported severe crop destruction—especially millets and turmeric—by wild boars during night raids",
      url: "https://timesofindia.indiatimes.com/city/mysuru/wild-elephants-cause-crop-losses-and-fear-among-kodagu-farmers/articleshow/123437679.cms?utm_source=chatgpt.com"
    },
    {
      source: "Times of India",
      date: "2024", 
      headline: "Elephant disturbances in Kodagu, Karnataka: Wild elephants frequently invade plantations and fields, destroying crops like coffee, banana, and cassava",
      url: "https://timesofindia.indiatimes.com/city/mysuru/wild-elephants-cause-crop-losses-and-fear-among-kodagu-farmers/articleshow/123437679.cms?utm_source=chatgpt.com"
    },
    {
      source: "Times of India",
      date: "2024",
      headline: "Community unrest in Odisha: In G Udayagiri, a rogue elephant caused extensive crop damage, killed livestock and humans, triggering a bandh by local farmers",
      url: "https://timesofindia.indiatimes.com/city/bhubaneswar/bandh-over-elephant-depredation-hits-life-in-g-udayagiri/articleshow/123393534.cms?utm_source=chatgpt.com"
    },
    {
      source: "Hindustan Times",
      date: "2023",
      headline: "Policy response: The central government has expanded the PM Fasal Bima Yojana to cover crop losses due to animal damage—highlighting the problem's national scale",
      url: "https://www.hindustantimes.com/india-news/central-scheme-to-cover-crop-damage-by-animals-101738004052706.html?utm_source=chatgpt.com"
    },
    {
      source: "New Indian Express",
      date: "2022",
      headline: "Scale of economic damage: In Tamil Nadu's Virudhunagar, wild boar activity devastated around 500 acres of maize, costing farmers approximately ₹1 crore",
      url: "https://www.newindianexpress.com/states/tamil-nadu/2022/Dec/12/wild-boars-destroyed-maize-crops-on-over-500-acres-say-farmers-in-tns-virudhunagar-2527546.html?utm_source=chatgpt.com"
    }
  ];

  return (
    <section id="problem" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-red-100 text-red-700 border-red-200">
            Critical Agricultural Challenge
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            The Growing Crisis in Indian Agriculture
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            In India, agriculture is not just an occupation—it is survival for over 60% of the population. 
            Yet farmers today are facing devastating challenges not from climate alone, but from wild and 
            stray animal intrusions.
          </p>
          
          {/* Additional Problem Context */}
          <div className="max-w-4xl mx-auto mb-12 text-left bg-white p-8 rounded-lg shadow-lg">
            <p className="text-gray-700 leading-relaxed mb-4">
              Recent reports indicate that crop losses due to wild animals account for nearly 20–40% of 
              annual yield in vulnerable areas. In Tamil Nadu, farmers have raised concerns in newspapers 
              such as Business Standard and The Hindu, citing repeated damage by wild boars, deer, monkeys, 
              and stray cattle.
            </p>
            
            <blockquote className="border-l-4 border-red-500 pl-6 my-6 italic text-gray-800 bg-red-50 p-4 rounded-r-lg">
              "After working for 4 months, I lost half my crop in one night. Wild boars broke through 
              the fence. I cried helplessly." - Tamil Nadu Farmer
            </blockquote>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              Such losses do not just threaten livelihood—they push families into debt cycles. Studies by 
              the Wildlife Institute of India (2018) show that 71% of households near reserves suffer from 
              wildlife-related damages, yet existing compensation and crop insurance schemes rarely cover 
              animal intrusion.
            </p>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              Conventional deterrents—electric fencing, chemical sprays, and scarecrows—are either expensive, 
              ineffective, or harmful to animals and the environment. What society needs is a solution that 
              is intelligent, non-lethal, and cost-effective.
            </p>
            
            <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-6 rounded-lg border-l-4 border-emerald-500 mt-6">
              <p className="text-gray-800 font-medium">
                <strong>Our Promise:</strong> This project proposes to harness Artificial Intelligence (AI) 
                and the Internet of Things (IoT) to give farmers the power to see, detect, and repel 
                intruding animals in real time. This is not just a technical solution—it is an emotional 
                promise: that no farmer should lose months of labor overnight.
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Interactive Crop Loss Chart */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Crop Loss by Animal Type</h3>
            <div className="space-y-4">
              {cropLossData.map((item, index) => (
                <div 
                  key={index}
                  className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                    selectedStat === index ? 'bg-gray-50 shadow-md' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedStat(index)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-semibold text-gray-900">{item.animal}</span>
                    </div>
                    <span className="font-bold text-2xl text-gray-900">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all duration-500 ${item.color}`}
                      style={{ width: selectedStat === index ? `${item.percentage}%` : '0%' }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            <Card className="mt-6 bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-2">
                  <IndianRupee className="h-6 w-6 text-red-600" />
                  <span className="font-bold text-2xl text-red-600">₹100 Crore</span>
                </div>
                <p className="text-gray-700">Annual loss to Indian agriculture due to animal intrusions</p>
              </CardContent>
            </Card>
          </div>

          {/* News Reports */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Media Reports</h3>
            {newsReports.map((report, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="outline" className="text-xs">
                      {report.source}
                    </Badge>
                    <span className="text-sm text-gray-500">{report.date}</span>
                  </div>
                  <p className="text-gray-800 mb-4 font-medium leading-relaxed">
                    {report.headline}
                  </p>
                  <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 p-0">
                    <a href={report.url} target="_blank" rel="noopener noreferrer" className="flex items-center">
                      Read More <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Emotional Impact Section */}
        <Card className="bg-gradient-to-r from-blue-50 to-emerald-50 border-blue-200">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Behind Every Number is a Farmer's Story
            </h3>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
              💡 Behind every headline are farmers losing sleep, income, and hope. Our project is designed 
              to protect their livelihoods with smart, non-lethal technology that works around the clock, 
              giving farmers the peace of mind they deserve.
            </p>
            <div className="mt-6 flex justify-center">
              <TrendingUp className="h-8 w-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ProblemStatement;