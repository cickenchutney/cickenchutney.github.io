// Single source of truth for Anantha Harikrishnan's portfolio content.
// Edit this file to update project cards, metrics, experience, and skills across the site.

window.PORTFOLIO_DATA = {
  profile: {
    name: "Anantha Harikrishnan",
    shortName: "Anantha H.",
    tagline: "Mechanical Engineer • Robotics • Full-Stack & Growth",
    headline: "Engineering hardware, software & real-world impact.",
    subheadline:
      "Mechanical Engineering student at Pennsylvania State University driven by hands-on curiosity across disciplines—from 670 bhp desert hill-climb powertrains and 3-DOF robotic arms to iPhone LiDAR pipelines, civic AI apps, and a 38-client marketing agency.",
    location: "Pennsylvania, USA",
    university: "Pennsylvania State University",
    degree: "B.S. in Mechanical Engineering",
    gpa: "3.20",
    gradWindow: "Aug 2023 – Dec 2026",
    email: "ananth2614@gmail.com",
    linkedin: "https://www.linkedin.com/in/awn-k",
    resumeUrl: "./resume.pdf",
    avatar: "./assets/img/avatar-sketch.jpg"
  },

  heroStats: [
    { value: "670 bhp", label: "Liwa Patrol Build", accent: "orange" },
    { value: "350 mm", label: "3-DOF Arm Reach", accent: "blue" },
    { value: "2–5 mm", label: "LiDAR TSDF Voxels", accent: "emerald" },
    { value: "38", label: "Agency Clients (4 Mo)", accent: "amber" }
  ],

  disciplines: [
    {
      id: "all",
      label: "All Disciplines",
      badge: "Multidisciplinary Engineering",
      blurb: "Bridging mechanical design, embedded hardware, software pipelines, and team leadership from concept to working prototype.",
      highlights: [
        "Concept-to-dyno & concept-to-print mechanical builds",
        "Embedded ESP32-S3, SwiftUI/ARKit & Python CV pipelines",
        "Proven client acquisition, partnerships & club growth"
      ]
    },
    {
      id: "mechanical",
      label: "Mechanical & Auto",
      badge: "Wrenches & CFD",
      blurb: "Powertrain boring, cooling loops, custom intake/exhaust flow, and rapid additive fixtures.",
      highlights: [
        "670 bhp / 800 lb-ft VTC 4800 hill-climb powertrain",
        "+28% intake airflow in SolidWorks & AutoCAD",
        "Same-day 3D-printed exam eyewear under deadline"
      ]
    },
    {
      id: "robotics",
      label: "Robotics & Hardware",
      badge: "CAD + Embedded",
      blurb: "Mechatronic assemblies, custom spur gears, sensor mounts, NFC hardware, and microcontroller code.",
      highlights: [
        "3-DOF Robotic Arm with ESP32-S3 & proximity sensing",
        "TE Connectivity Capstone: G3-PLC Smart Solar Monitoring",
        "Autonomous Bolt EV roof rack (-18% footprint, NDA-safe)"
      ]
    },
    {
      id: "software",
      label: "Software & AI",
      badge: "Code & Pipelines",
      blurb: "From mobile ARKit/LiDAR capture and Open3D reconstruction to civic-data anomaly detection.",
      highlights: [
        "ScanForge3D: iPhone LiDAR -> Open3D -> Google Drive",
        "Sherlock Homes: Pittsburgh civic-AI housing detective",
        "Python, Swift, MATLAB, FastAPI & Next.js"
      ]
    },
    {
      id: "growth",
      label: "Leadership & Growth",
      badge: "People & Revenue",
      blurb: "Engineering builds matter more when people adopt them—scaling clubs, partnerships, and businesses.",
      highlights: [
        "AR Marketing Agency Co-Founder: 38 clients in 4 months",
        ">=20% revenue lift for 80% of clients in Month 1",
        "Penn State Hyperloop membership up +40%"
      ]
    }
  ],

  projects: [
    {
      id: "hill-climb-racer",
      title: "Hill Climb Racer, Liwa",
      subtitle: "670 bhp Desert Nissan Patrol Safari Powertrain & Thermal Overhaul",
      location: "Abu Dhabi, UAE",
      category: "mechanical",
      categoryLabel: "Mechanical & Auto",
      featured: true,
      doodle: "turbo",
      accent: "orange",
      summary:
        "Modified a 2015 Nissan Patrol Safari (VTC 4800) for brutal desert hill climbs—boring the block to 4.91L, optimizing cooling by 10°C, testing 6 exhausts, and boosting intake airflow by 28%.",
      metrics: [
        { value: "670 bhp", label: "Peak Power" },
        { value: "800 lb-ft", label: "@ 4,500 RPM" },
        { value: "-10°C", label: "Engine Temp" },
        { value: "+28%", label: "Intake Airflow" }
      ],
      media: [
        {
          src: "./assets/img/hill-climb-sketch.jpg",
          caption: "Concept sketch of the Liwa-spec Y61 Patrol Safari climb setup (no race photos available)"
        }
      ],
      tags: ["SolidWorks", "AutoCAD", "Thermal Cooling", "Powertrain", "Exhaust Flow"],
      deepDive: {
        challenge:
          "Extreme ambient heat and sustained wide-open-throttle dune climbs in Liwa push modified inline-six powertrains to thermal and backpressure limits.",
        solution: [
          "Increased engine displacement from 4.8L to 4.91L via precision cylinder boring, producing 670 bhp and 800 lb-ft of torque at 4,500 RPM.",
          "Redesigned the VTC 4800 engine cooling system, cutting operating temperatures by 10°C and improving high-load durability.",
          "Engineered and evaluated 6 custom exhaust configurations to minimize backpressure.",
          "Designed and simulated a custom air intake in AutoCAD and SolidWorks, improving airflow by 28%."
        ]
      }
    },
    {
      id: "robotic-arm",
      title: "3-DOF Robotic Arm",
      subtitle: "3D-Printed Manipulator with Custom Spur Gears & ESP32-S3 Firmware",
      location: "Independent Project",
      category: "robotics",
      categoryLabel: "Robotics & Hardware",
      featured: true,
      doodle: "arm",
      accent: "blue",
      summary:
        "Designed, printed, and programmed a 3-degree-of-freedom robotic arm targeting a 350 mm reach and 0.5 kg payload, complete with custom CAD spur gears, gripper, and proximity sensing.",
      metrics: [
        { value: "350 mm", label: "Target Reach" },
        { value: "0.5 kg", label: "Target Payload" },
        { value: "3-DOF", label: "Articulation" },
        { value: "ESP32-S3", label: "MCU Firmware" }
      ],
      media: [
        {
          src: "./assets/img/robot-arm-side.jpg",
          caption: "Side profile of the 3D-printed 3-DOF robotic arm assembly and servo harness"
        },
        {
          src: "./assets/img/robot-arm-front.jpg",
          caption: "Front view highlighting the serrated gripper jaws and rotary base"
        }
      ],
      tags: ["CAD", "3D Printing", "Spur Gears", "ESP32-S3", "Proximity Sensing"],
      deepDive: {
        challenge:
          "Build a compact, desktop-printable articulated arm capable of handling 0.5 kg loads across a 350 mm envelope without sacrificing gear stiffness or gripper control.",
        solution: [
          "Designed custom spur gears, structural links, and serrated end-effector assemblies in CAD for rigid additive manufacturing.",
          "Wrote ESP32-S3 firmware driving coordinated servo motion and gripper actuation.",
          "Integrated proximity sensing for automated object detection and pick-and-place manipulation."
        ]
      }
    },
    {
      id: "scanforge3d",
      title: "ScanForge3D",
      subtitle: "Automated iPhone LiDAR-to-CAD & 3D Printing Pipeline",
      location: "Independent Project",
      category: "software",
      categoryLabel: "Software & AI",
      featured: true,
      doodle: "lidar",
      accent: "emerald",
      summary:
        "End-to-end 3D scanning pipeline: iPhone 15 Pro Max ARKit/SwiftUI capture streams over Wi-Fi to a local FastAPI + Open3D TSDF server, exporting watertight CAD/print meshes directly to Google Drive.",
      metrics: [
        { value: "2–5 mm", label: "TSDF Voxels" },
        { value: "2 Modes", label: "ARKit & RGB-D" },
        { value: "4 Formats", label: ".3mf .stl .obj .ply" },
        { value: "Zero-Touch", label: "Drive Upload" }
      ],
      media: [],
      customVisual: "scanforge",
      tags: ["SwiftUI", "ARKit", "Python", "FastAPI", "Open3D", "Trimesh"],
      deepDive: {
        challenge:
          "Raw phone LiDAR scans are noisy, mis-scaled, attached to floors/walls, and unprintable without tedious manual cleanup in Blender or MeshLab.",
        solution: [
          "Built a SwiftUI + ARKit/RealityKit iOS capture app featuring Mode 1 (real-time ARMeshAnchor with surface classification) and Mode 2 (smart-spaced RGB-D keyframes with depth confidence masks).",
          "Implemented Bonjour (_scanforge._tcp) and QR auto-discovery to stream scans wirelessly to a local Windows FastAPI + Open3D + PyMeshLab server.",
          "Automated Open3D ScalableTSDFVolume fusion (2.0–5.0 mm voxels), plane stripping, Taubin smoothing, watertightness repair, Z-up grounding, and CAD-tuned decimation for Fusion, SolidWorks, CATIA, and Bambu Studio.",
          "Integrated unattended OAuth2 Google Drive uploading with an offline retry queue."
        ]
      }
    },
    {
      id: "sherlock-homes",
      title: "Sherlock Homes",
      subtitle: "AI Housing Detective for Pittsburgh & Allegheny County",
      location: "Hackathon Project",
      category: "software",
      categoryLabel: "Software & AI",
      featured: true,
      doodle: "magnifier",
      accent: "amber",
      summary:
        "Civic housing-analytics web app that scans permits, property sales, foreclosures, transit, and school datasets—flagging statistical anomalies as structured 'case files' rather than passive charts.",
      metrics: [
        { value: "90", label: "Neighborhoods" },
        { value: "109", label: "ZIP Codes" },
        { value: "130", label: "Municipalities" },
        { value: "43", label: "School Districts" }
      ],
      media: [
        {
          src: "./assets/img/sherlock-homes.png",
          caption: "Interactive /investigate workspace with choropleth layers, ranked leads, and Ask Dr. John"
        }
      ],
      links: [
        {
          label: "Launch Live App",
          url: "https://sherlock-home.vercel.app/",
          primary: true
        }
      ],
      tags: ["Next.js", "Vercel", "Civic Data", "Z-Score Anomaly", "OpenStreetMap"],
      deepDive: {
        challenge:
          "Public housing dashboards dump raw tables without showing residents or journalists where trends diverge, what changed first, or where datasets disagree.",
        solution: [
          "Built a dual-mode Quick Brief / Full Dossier interface grounded in deterministic median/MAD z-score anomaly detection across 4 geographic layers.",
          "Cross-referenced Pittsburgh PLI permits, Allegheny County sales and foreclosures, PA Dept. of Education school stats, PRT GTFS transit feeds, and Zillow/Redfin benchmarks.",
          "Added natural-language query filtering, cosine-similarity case matching, conflicting-evidence callouts, and explicit 'What Sherlock doesn't know' transparency."
        ]
      }
    },
    {
      id: "tap-daddy",
      title: "Tap Daddy",
      subtitle: "NFC-Enabled Keychain Networking Device",
      location: "Independent Project",
      category: "robotics",
      categoryLabel: "Robotics & Hardware",
      featured: false,
      doodle: "nfc",
      accent: "orange",
      summary:
        "Compact, custom 3D-printed NFC keychain engineered for instant career-fair resume and LinkedIn sharing—combining custom CAD emblems, Penn State paw prototypes, and NDEF encoding.",
      metrics: [
        { value: "NDEF", label: "Tag Standard" },
        { value: "1-Tap", label: "Resume & LinkedIn" },
        { value: "iOS/Android", label: "Tested Cross-OS" }
      ],
      media: [
        {
          src: "./assets/img/tap-daddy-paw.jpg",
          caption: "Physical 3D-printed teal & purple paw-print NFC keychain prototype"
        },
        {
          src: "./assets/img/tap-daddy-top.jpg",
          caption: "Top-down CAD geometry of the custom geometric Tap Daddy emblem"
        },
        {
          src: "./assets/img/tap-daddy-iso.jpg",
          caption: "Isometric CAD render showing multi-depth extrusion and keyring loop"
        }
      ],
      tags: ["NFC / NDEF", "CAD", "3D Printing", "Product Design"],
      deepDive: {
        challenge:
          "Paper resumes get lost at noisy career fairs and QR codes take extra camera friction—I wanted a rugged physical keychain people actually remember.",
        solution: [
          "Modeled compact keychain enclosures in CAD balancing keyring durability with minimal NFC antenna attenuation.",
          "Prototyped multiple dual-color 3D-printed form factors, including a custom geometric crest and a Penn State paw-print medallion.",
          "Encoded NDEF payloads and validated reliable tap-to-open compatibility across iOS and Android devices at career fairs."
        ]
      }
    },
    {
      id: "exam-glasses",
      title: "Deadline Specs",
      subtitle: "Same-Day 3D-Printed Rescue Frames on Exam Morning",
      location: "Rapid Fabrication",
      category: "mechanical",
      categoryLabel: "Mechanical & Auto",
      featured: false,
      doodle: "spark",
      accent: "blue",
      summary:
        "Broke my prescription glasses on exam morning. Sourced an open-source frame STL, modified the lens dimensions to fit my exact lenses, printed it on a Bambu PEI plate, glued the lenses in, and took the exam.",
      metrics: [
        { value: "Same-Day", label: "Turnaround" },
        { value: "Bambu PEI", label: "Build Plate" },
        { value: "100%", label: "Exam Taken" }
      ],
      media: [
        {
          src: "./assets/img/exam-glasses-plate.jpg",
          caption: "Bambu Studio print layout on the Textured PEI plate ready for same-day fabrication"
        },
        {
          src: "./assets/img/exam-glasses-front.jpg",
          caption: "Front slicer profile after modifying lens dimensions to match my prescription lenses"
        }
      ],
      tags: ["Rapid Prototyping", "CAD Resizing", "Bambu Studio", "3D Printing", "Problem Solving"],
      deepDive: {
        challenge:
          "My glasses snapped right before an exam—no time to order replacements or visit an optometrist, and I needed clear vision immediately.",
        solution: [
          "Sourced an available frame design online, measured my salvaged prescription lenses, and adjusted the lens pocket dimensions and overall scaling to match my lenses.",
          "Sliced and printed the adapted frame directly on a Bambu Textured PEI plate for fast turnaround and reliable bed adhesion.",
          "Bonded the salvaged prescription lenses into the fresh print and made it to the exam without missing a beat."
        ]
      }
    },
    {
      id: "te-smart-solar",
      title: "TE Connectivity Capstone: Smart Solar Monitoring",
      subtitle: "Autonomous G3-PLC Data-Over-Power Telemetry System (200V Bus)",
      location: "TE Connectivity Sponsor · Penn State",
      category: "robotics",
      categoryLabel: "Robotics & Hardware",
      featured: true,
      doodle: "bolt",
      accent: "blue",
      summary:
        "5-engineer industry-sponsored capstone building battery-powered monitoring nodes that transmit irradiance, temperature, and SNR diagnostics directly over 110–220V solar power lines via G3-PLC.",
      metrics: [
        { value: "G3-PLC", label: "Data-over-Power" },
        { value: "5–12 W", label: "Active Load/Node" },
        { value: "5–12 hr", label: "74 Wh Runtime" },
        { value: "$1,250", label: "Project Budget" }
      ],
      media: [
        {
          src: "./assets/img/te-solar-box.png",
          caption: "Field-ready monitoring box integrating ADALM2000, Microchip PL460-EK, SAMD20-XPRO, Raspberry Pi 4B, and Omnicharge battery pack"
        },
        {
          src: "./assets/img/te-solar-snr.png",
          caption: "3D telemetry plot of per-carrier SNR across received G3-PLC packet sequences"
        }
      ],
      tags: ["G3-PLC", "Raspberry Pi 4B", "SAMD20 / PL460", "ADALM2000", "Power Budgeting", "Hardware Packaging"],
      deepDive: {
        challenge:
          "Utility-scale solar arrays need per-panel temperature, irradiance, and link-health diagnostics without running separate communication cabling alongside high-voltage DC/AC lines.",
        solution: [
          "Collaborated on a 5-member multidisciplinary team (MechE, CompE, CS, BioE) sponsored by TE Connectivity under a $1,250 BOM budget.",
          "Engineered dual autonomous monitoring nodes pairing Microchip PL460-EK + SAMD20-XPRO PLC hardware with Raspberry Pi 4B, ADALM2000 waveform/noise injection, DS18B20 temperature sensors, and MC4-to-XT60i interconnects.",
          "Performed component power-budgeting (5–12 W active load) and sized independent 20,000 mAh / 74 Wh (59 Wh usable) Omnicharge packs for 5–12 hours of field runtime inside ruggedized Mouser enclosures.",
          "Validated packet link quality, carrier-index SNR heatmaps/3D plots, and interference resilience ahead of 200V MorningStar Solar Home field testing."
        ]
      }
    },
    {
      id: "autonomous-bolt",
      title: "Autonomous Bolt EV",
      subtitle: "Roof Rack Miniaturization & Multi-Sensor Integration (NDA-Safe)",
      location: "Penn State Student Club",
      category: "robotics",
      categoryLabel: "Robotics & Hardware",
      featured: false,
      doodle: "shield",
      accent: "emerald",
      ndaSafe: true,
      summary:
        "Developed a Chevrolet Bolt EV autonomous vehicle platform—engineering an 18% smaller roof-rack mount and integrating LiDAR and cameras for a ~20% sensor efficiency gain. (Visuals withheld per NDA.)",
      metrics: [
        { value: "-18%", label: "Rack Footprint" },
        { value: "~20%", label: "Sensor Efficiency" },
        { value: "NDA", label: "Visuals Protected" }
      ],
      media: [],
      customVisual: "nda",
      tags: ["Autonomous Vehicles", "LiDAR", "Aerodynamics", "Mechanical Packaging"],
      deepDive: {
        challenge:
          "Heavy, oversized sensor racks degrade vehicle aerodynamics, payload budget, and field-of-view alignment on electric autonomous testbeds.",
        solution: [
          "Engineered a roof-rack mounting system 18% smaller than the prior assembly, boosting usable payload capacity and aerodynamics.",
          "Integrated LiDAR and camera arrays with tighter optical positioning, improving sensor efficiency by nearly 20%.",
          "All internal vehicle imagery and schematics are strictly omitted out of respect for team NDA requirements."
        ]
      }
    },
    {
      id: "growth-leadership",
      title: "Hyperloop & AR Marketing",
      subtitle: "Scaling Student Engineering & A 38-Client Growth Agency",
      location: "Penn State & Co-Founder",
      category: "growth",
      categoryLabel: "Leadership & Growth",
      featured: false,
      doodle: "rocket",
      accent: "amber",
      summary:
        "Beyond the workshop: grew Penn State Hyperloop membership by 40% as Director of Marketing & Outreach, and co-founded AR Marketing Agency—signing 38 clients in 4 months.",
      metrics: [
        { value: "38", label: "Clients in 4 Mo" },
        { value: "+20%", label: "Rev Lift (80% Clients)" },
        { value: "+40%", label: "Hyperloop Growth" }
      ],
      media: [],
      customVisual: "growth",
      tags: ["Partnerships", "Client Acquisition", "Digital Campaigns", "Leadership"],
      deepDive: {
        challenge:
          "Great engineering teams struggle without sponsors and talent, and small businesses struggle to turn digital presence into measurable first-month revenue.",
        solution: [
          "Penn State Hyperloop (Oct 2024 – Present): Grew club membership by 40%, built strategic industry partnerships, and ran targeted digital campaigns.",
          "AR Marketing Agency (Co-Founder): Acquired 38 clients within four months and delivered growth strategies that increased revenue by at least 20% for 80% of clients in their first month."
        ]
      }
    }
  ],

  timeline: [
    {
      period: "Oct 2024 – Present",
      role: "Director of Marketing & Outreach",
      org: "Penn State Hyperloop Development Club",
      location: "Pennsylvania, USA",
      bullets: [
        "Increased club membership by 40% and established strategic industry partnerships.",
        "Executed digital campaigns to strengthen club visibility and engagement."
      ]
    },
    {
      period: "2024 – Present",
      role: "Co-Founder",
      org: "AR Marketing Agency",
      location: "Entrepreneurship",
      bullets: [
        "Co-founded a marketing agency, acquiring 38 clients within four months.",
        "Developed growth strategies that increased revenue by at least 20% for 80% of clients within their first month."
      ]
    },
    {
      period: "Sep 2023 – Sep 2025",
      role: "Student Club Member (Autonomous Vehicle)",
      org: "The Pennsylvania State University",
      location: "Pennsylvania, USA",
      bullets: [
        "Developed a Chevrolet Bolt EV based autonomous vehicle.",
        "Engineered a roof rack mounting system 18% smaller, enhancing payload capacity and aerodynamics.",
        "Integrated LiDAR and cameras, improving sensor efficiency by nearly 20%."
      ]
    },
    {
      period: "Aug 2023 – Dec 2026",
      role: "B.S. in Mechanical Engineering (GPA 3.20)",
      org: "Pennsylvania State University",
      location: "Pennsylvania, USA",
      bullets: [
        "Coursework & applied projects spanning CAD/FEA, controls, embedded mechatronics, and fluid/thermal systems."
      ]
    }
  ],

  skills: [
    {
      group: "CAD, Simulation & Industrial",
      items: ["SolidWorks", "Autodesk Fusion", "CATIA", "AutoCAD", "Simulink", "Codesys", "ProjectLibre"]
    },
    {
      group: "Code, Vision & Embedded",
      items: ["Python", "MATLAB", "Swift / SwiftUI", "ARKit & RealityKit", "Open3D / Trimesh", "ESP32-S3", "FastAPI", "Next.js"]
    },
    {
      group: "Fabrication & Growth",
      items: ["3D Printing (Bambu)", "Powertrain & Cooling", "NDEF / NFC Hardware", "B2B Partnerships", "Client Acquisition"]
    }
  ]
};
