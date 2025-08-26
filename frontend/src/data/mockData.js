// Mock data for the research website
export const cropLossStats = {
  totalLoss: 100, // in crores
  animalTypes: [
    { name: "Wild Boars", percentage: 40, trend: "increasing" },
    { name: "Elephants", percentage: 25, trend: "increasing" }, 
    { name: "Deer", percentage: 20, trend: "stable" },
    { name: "Birds", percentage: 15, trend: "decreasing" }
  ]
};

export const budgetBreakdown = {
  total: 10000,
  categories: [
    { name: "Materials", amount: 6000, percentage: 60, items: ["Raspberry Pi 4", "Camera Module", "ESP32"] },
    { name: "Consumables", amount: 2500, percentage: 25, items: ["Sensors", "Relays", "Repellents", "Wires"] },
    { name: "Miscellaneous", amount: 1500, percentage: 15, items: ["Battery", "Casing", "Assembly"] }
  ]
};

export const timelineData = [
  { year: 2025, phase: "Prototype", description: "Development and testing in Tamil Nadu", status: "current" },
  { year: 2026, phase: "Pilot", description: "Deployment in 10 villages", status: "planned" },
  { year: 2027, phase: "Startup", description: "Business incubation and scaling", status: "planned" },
  { year: 2030, phase: "Integration", description: "Smart Village integration under Digital India", status: "vision" }
];

export const industryStats = {
  agriTechGrowth: 18, // CAGR percentage
  marketSize: 3.5, // in billions USD
  year: 2027,
  segments: [
    { name: "Precision Farming", percentage: 35 },
    { name: "Livestock Monitoring", percentage: 25 },
    { name: "Supply Chain", percentage: 20 },
    { name: "Weather Analytics", percentage: 12 },
    { name: "Crop Protection", percentage: 8 }
  ]
};

export const sdgAlignment = [
  { 
    sdg: 2, 
    title: "Zero Hunger", 
    description: "Reducing crop loss to ensure food security",
    icon: "🌾"
  },
  { 
    sdg: 13, 
    title: "Climate Action", 
    description: "Sustainable farming practices and solar energy adoption",
    icon: "🌍"
  },
  { 
    sdg: 15, 
    title: "Life on Land", 
    description: "Non-lethal wildlife protection and habitat preservation",
    icon: "🦌"
  }
];

export const researchMetrics = {
  detectionAccuracy: 95,
  powerConsumption: 50, // watts
  responseTime: 2, // seconds
  coverageArea: 5, // acres per unit
  operationalHours: 24 // hours per day
};