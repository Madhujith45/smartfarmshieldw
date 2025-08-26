import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, Linkedin, Globe, Mail } from "lucide-react";

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Wordson Jayakumar",
      role: "Team Leader & AI Specialist",
      image: "https://customer-assets.emergentagent.com/job_49724bca-0144-4f78-a477-52f21195e174/artifacts/zpgco5s0_Wordson%20plane%20Background.jpg",
      bio: "Lead researcher specializing in AI/ML algorithms, computer vision, and embedded systems. Expertise in YOLOv8 implementation and neural network optimization for edge devices.",
      skills: ["YOLOv8", "TensorFlow Lite", "Computer Vision", "Raspberry Pi", "Python"],
      profileUrl: "https://embedded-innovator.preview.emergentagent.com/",
      linkType: "portfolio"
    },
    {
      name: "Ruthiskumar D",
      role: "IoT & Hardware Integration Engineer", 
      image: "https://customer-assets.emergentagent.com/job_49724bca-0144-4f78-a477-52f21195e174/artifacts/9nb74qwb_Ruthiskumar%20D.jpg",
      bio: "Hardware specialist focusing on IoT device integration, ESP32 microcontroller programming, and sensor network design. Expert in low-power electronics and wireless communication.",
      skills: ["ESP32", "IoT Architecture", "Sensor Networks", "PCB Design", "C++"],
      profileUrl: "https://www.linkedin.com/in/ruthiskumar-d-942886334/",
      linkType: "linkedin"
    },
    {
      name: "Kiruthika P",
      role: "Data Analyst & Dashboard Developer",
      image: "https://customer-assets.emergentagent.com/job_49724bca-0144-4f78-a477-52f21195e174/artifacts/pbawc882_Kiruthika.jpg", 
      bio: "Full-stack developer and data analyst specializing in real-time dashboard development, data visualization, and mobile application design for agricultural monitoring systems.",
      skills: ["React", "Node.js", "Data Analytics", "Mobile Dev", "MongoDB"],
      profileUrl: "https://www.linkedin.com/in/kiruthika-p-5a2887292/",
      linkType: "linkedin"
    }
  ];

  const handleProfileClick = (member) => {
    window.open(member.profileUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="team" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">
            Research Team
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meet Our Innovation Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A multidisciplinary team of researchers combining expertise in AI, IoT, and 
            agricultural technology to revolutionize smart farming solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {teamMembers.map((member, index) => (
            <Card 
              key={index}
              className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white border-0 shadow-lg overflow-hidden"
            >
              <div className="relative">
                <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    style={{ objectPosition: 'center top' }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-emerald-200 font-medium">
                    {member.role}
                  </p>
                </div>
              </div>
              
              <CardContent className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Expertise:</h4>
                  <div className="flex flex-wrap gap-1">
                    {member.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex}
                        variant="outline"
                        className="text-xs bg-gradient-to-r from-emerald-50 to-blue-50 text-emerald-700"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button 
                  onClick={() => handleProfileClick(member)}
                  className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700"
                >
                  {member.linkType === 'portfolio' ? (
                    <>
                      <Globe className="h-4 w-4 mr-2" />
                      View Portfolio
                    </>
                  ) : (
                    <>
                      <Linkedin className="h-4 w-4 mr-2" />
                      View LinkedIn
                    </>
                  )}
                  <ExternalLink className="h-3 w-3 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Team Stats */}
        <Card className="bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-emerald-600 mb-2">3</div>
                <p className="text-gray-700 font-medium">Team Members</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">5+</div>
                <p className="text-gray-700 font-medium">Years Combined Experience</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-amber-600 mb-2">10+</div>
                <p className="text-gray-700 font-medium">Technologies Mastered</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">1</div>
                <p className="text-gray-700 font-medium">Innovative Solution</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Research Collaboration Note */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-blue-50 to-emerald-50 border-blue-200 max-w-4xl mx-auto">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Open to Collaboration
              </h3>
              <p className="text-gray-600">
                Our team is actively seeking partnerships with agricultural institutions, 
                technology companies, and research organizations to scale this innovation 
                and create widespread impact in smart farming solutions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;