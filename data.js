// Site content. Edit this file to update research areas, projects and publications.
// Project descriptions, topics, stars and update dates are refreshed live from the
// GitHub API by app.js; the values below are the fallback shown if that request fails.
window.PORTFOLIO = {
  githubUser: "rashedulislamenv",

  areas: [
    {
      id: "water",
      name: "Water and effluent treatment",
      text: "Reverse-osmosis treatment of industrial wastewater, effluent compliance, and solar-powered desalination."
    },
    {
      id: "air",
      name: "Air quality",
      text: "Monitoring with low-cost sensor networks: calibration, fault detection and short-term forecasting."
    },
    {
      id: "sites",
      name: "Contaminated sites",
      text: "Site assessment and plume delineation at petroleum hydrocarbon spill zones."
    },
    {
      id: "coastal",
      name: "Coastal carbon",
      text: "Carbon sequestration in coastal ecosystems and water-quality assessment."
    },
    {
      id: "textile",
      name: "Textiles and sustainability",
      text: "Sustainability auditing, circular textiles and fabric properties in the ready-made garment sector."
    }
  ],

  projects: [
    {
      repo: "ro-effluent-optimizer",
      area: "water",
      description: "Reverse-osmosis industrial wastewater toolkit: process simulator, ML surrogate, energy set-point optimizer and effluent compliance checker.",
      tools: ["simulate", "train / predict", "optimize", "compliance"],
      topics: ["reverse-osmosis", "wastewater-treatment", "machine-learning", "optimization"]
    },
    {
      repo: "plumetwin",
      area: "sites",
      description: "Lightweight digital-twin toolkit for hydrocarbon spill sites: analytical plume transport, kriging interpolation, plume delineation (GeoJSON) and monitoring-data assimilation.",
      tools: ["transport", "interpolate", "delineate", "assimilate"],
      topics: ["groundwater", "contaminant-transport", "digital-twin", "kriging"]
    },
    {
      repo: "aqsentinel",
      area: "air",
      description: "Urban air-quality monitoring toolkit for low-cost sensor networks: US EPA AQI, sensor calibration, fault/anomaly detection and short-term PM2.5 forecasting.",
      tools: ["aqi", "calibrate", "anomaly", "forecast"],
      topics: ["air-quality", "aqi", "pm25", "anomaly-detection"]
    },
    {
      repo: "solardesal",
      area: "water",
      description: "Solar desalination screening toolkit: solar-still thermal model, PV-RO sizing, levelised cost of water and multi-criteria comparison.",
      tools: ["still", "pvro", "lcow", "compare"],
      topics: ["desalination", "solar-energy", "solar-still", "techno-economic-analysis"]
    },
    {
      repo: "bluecarbon-wq",
      area: "coastal",
      description: "Coastal blue-carbon toolkit: soil carbon stock accounting, sequestration projection, ML soil-carbon predictor and CCME water quality index.",
      tools: ["stock", "sequester", "predict", "wqi"],
      topics: ["blue-carbon", "carbon-sequestration", "coastal-ecosystems", "water-quality"]
    }
  ],

  publications: [
    {
      year: 2026,
      area: "textile",
      title: "Sustainable and Circular Textiles: An Overview of Bangladesh's Ready-Made Garment Sector",
      authors: "A. B. Chowdhury, A. S. Asma, J. J. Mim, A. Rahman, M. R. Islam",
      venue: ""
    },
    {
      year: 2025,
      area: "coastal",
      title: "Carbon sequestration in coastal ecosystems: A review of modeling techniques and applications",
      authors: "F. Jahan, M. R. Islam",
      venue: "Available at SSRN 5139795, 1(01), 41-70",
      repo: "bluecarbon-wq"
    },
    {
      year: 2025,
      area: "water",
      title: "AI-Driven Water Purification Model Implementation in Smart Cities: Real-Time Solar Desalination and Effluent Treatment",
      authors: "M. R. Islam",
      venue: "International Journal of Business and Economics Insights 5(3), 270-293",
      repo: "solardesal"
    },
    {
      year: 2025,
      area: "coastal",
      title: "Modeling of an AI-Integrated Predictive Framework for Coastal Ecosystem Carbon Sequestration and Water Quality Assessment",
      authors: "M. R. Islam",
      venue: "Review of Applied Science and Technology 4(2), 669-696",
      repo: "bluecarbon-wq"
    },
    {
      year: 2025,
      area: "textile",
      title: "Comparative Study of Physical Properties of Cotton and Cotton-Lycra Single Jersey Knit Fabrics: Grey Stage vs. Finished Stage",
      authors: "A. B. Chowdhury, M. R. Islam",
      venue: "International Journal of Textile Science"
    },
    {
      year: 2024,
      area: "sites",
      title: "GIS-Integrated Digital Twin Framework for Dynamic Environmental Site Assessment and Contaminated Plume Delineation in Petroleum Hydrocarbon Spill Zones",
      authors: "A. Anokye, M. R. Islam",
      venue: "American Journal of Data Science and Analytics 5(12), 01-42",
      repo: "plumetwin"
    },
    {
      year: 2024,
      area: "air",
      title: "PRISMA Guided Review of AI Driven Automated Control Systems for Real Time Air Quality Monitoring in Smart Cities",
      authors: "A. Siddiki, M. Al-Arafat, I. Arif, M. R. Islam",
      venue: "",
      repo: "aqsentinel"
    },
    {
      year: 2024,
      area: "other",
      title: "MIS solutions during natural disaster management: a review on responsiveness coordination, and resource allocation",
      authors: "A. Rahman, M. R. Islam, R. S. Borna, R. R. Saha",
      venue: "Academic Journal on Innovation, Engineering & Emerging Technology 1(1), 159-173"
    },
    {
      year: 2024,
      area: "water",
      title: "Sustainable Water Purification Techniques: A Review of Solar-Based Desalination Methods",
      authors: "M. R. Islam, A. A. Abid, M. M. Islam, M. D. M. Hasan",
      venue: "Frontiers in Applied Engineering and Technology 1(1), 59-83",
      repo: "solardesal"
    },
    {
      year: 2023,
      area: "water",
      title: "Data-Driven Optimization of Reverse Osmosis Treatment Systems for Industrial Wastewater: A Machine Learning Approach to Effluent Compliance and Energy Reduction",
      authors: "A. Anokye, M. R. Islam",
      venue: "International Journal of Scientific Interdisciplinary Research 4(2), 68-111",
      repo: "ro-effluent-optimizer"
    }
  ]
};
