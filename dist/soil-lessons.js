lessons.push(...[
  {
    "id": "soil-water-content",
    "title": "Separate the water mass from the grains",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Water content and dry density",
    "prerequisites": [
      "soil-phases"
    ],
    "hook": "Two specimens have the same wet density. Does that mean they contain the same amount of solid material?",
    "explanation": "Imagine the soil as grains plus removable water. Drying removes water mass. Keeping the original specimen volume lets you compare how tightly grains were packed in the field.",
    "formula": "w = (M − Mₛ) / Mₛ",
    "relatedFormula": "ρd = ρ / (1 + w)",
    "variables": "M is the wet soil mass and Mₛ its oven-dry mass in the same units. Water content w is a decimal here. ρ and ρd are moist and dry mass per original bulk volume.",
    "application": "Use dry density when comparing field compaction. Subtract the tare from both weighings before using the equations.",
    "scenario": "A 250 cm³ specimen weighs 500 g wet and 425 g dry, excluding the container. Find water content and dry density.",
    "steps": [
      "Water mass is 500 − 425 = 75 g.",
      "w = 75/425 = 0.1765, or 17.65%.",
      "Use the original volume: ρd = 425/250 = 1.70 g/cm³."
    ],
    "pitfall": "Dividing by wet mass gives the water fraction of the wet mixture. Geotechnical water content uses dry solids mass.",
    "summary": "Write one mass balance before opening a formula sheet.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 1).pdf",
        "pages": [
          3,
          7
        ]
      },
      {
        "file": "SET B4 - Soil Properties and Classification.pdf",
        "pages": [
          2,
          3
        ]
      }
    ],
    "checks": [
      {
        "id": "soil-water-content-1",
        "prompt": "A moist sample has ρ = 1.98 Mg/m³ and w = 10%. Find ρd.",
        "options": [
          "1.98 Mg/m³",
          "1.80 Mg/m³",
          "2.18 Mg/m³"
        ],
        "answer": "1.80 Mg/m³",
        "explanation": "Dry density is 1.98/1.10. The wet measurement includes water mass."
      },
      {
        "id": "soil-water-content-2",
        "prompt": "A specimen shrinks during oven drying. Which volume belongs in its field dry-density calculation?",
        "options": [
          "Its final shrunken volume",
          "Only the solids volume",
          "Its original field volume"
        ],
        "answer": "Its original field volume",
        "explanation": "Field dry density measures dry solids mass per bulk volume occupied in the field."
      }
    ]
  },
  {
    "id": "pycnometer",
    "title": "Measure the specific gravity of soil grains",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Specific gravity of solids",
    "prerequisites": [
      "soil-water-content"
    ],
    "hook": "How can a bottle of water reveal the volume of irregular grains?",
    "explanation": "Dry grains displace water in a calibrated bottle filled to a common mark. Compare the two filled-bottle weighings to recover the water mass displaced by those grains. The ratio of dry solids mass to this displaced mass gives specific gravity.",
    "formula": "Gₛ = Mₛ / (Mₛ + Mᵦw − Mᵦsw)",
    "relatedFormula": "Vₛ = Mₛ / (Gₛρw)",
    "variables": "Mᵦw is bottle plus water mass. Mᵦsw is bottle plus soil and water at the same mark and temperature. Gₛ is dimensionless and ρw is water density at that temperature.",
    "application": "Use for grains that do not dissolve in water. Remove trapped air and maintain the same reference fill volume.",
    "scenario": "A bottle plus water weighs 650 g. Add 81 g of dry soil, refill to the mark, and measure 701 g. Find Gₛ.",
    "steps": [
      "The bottle would weigh 731 g if adding grains displaced no water.",
      "The measured 701 g means 731 − 701 = 30 g of water was displaced.",
      "Gₛ = 81/30 = 2.70."
    ],
    "pitfall": "A trapped bubble takes up some of the calibrated volume and biases the displaced water measurement.",
    "summary": "Compare the solids to an equal volume of water.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 1).pdf",
        "pages": [
          23,
          24
        ]
      }
    ],
    "checks": [
      {
        "id": "pycnometer-1",
        "prompt": "A specimen contains 52 g of dry grains that displace 20 g of water. Find Gₛ.",
        "options": [
          "0.385",
          "32.0",
          "2.60"
        ],
        "answer": "2.60",
        "explanation": "Divide the dry mass by the mass of the same volume of water."
      },
      {
        "id": "pycnometer-2",
        "prompt": "With an air bubble trapped among the grains, less water fits. What happens to calculated Gₛ?",
        "options": [
          "It is underestimated",
          "It is overestimated",
          "It stays unchanged"
        ],
        "answer": "It is underestimated",
        "explanation": "A smaller filled-bottle mass increases the calculated displaced mass, increasing the denominator."
      }
    ]
  },
  {
    "id": "soil-gradation",
    "title": "Read the grain-size curve",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Sieve analysis and gradation",
    "prerequisites": [
      "soil-phases"
    ],
    "hook": "Two sands can have the same median size and still pack differently. What does the rest of the curve tell you?",
    "explanation": "For each sieve, add all soil retained on that sieve and larger sieves. Subtract the cumulative retained fraction from one to get the passing fraction. On the semilog plot, D₁₀ is the diameter at 10% passing. D₃₀ and D₆₀ are read the same way.",
    "formula": "Cᵤ = D₆₀ / D₁₀",
    "relatedFormula": "C꜀ = D₃₀² / (D₁₀D₆₀)",
    "variables": "Use one length unit for all diameters. Both coefficients are dimensionless. The vertical axis is percent passing by dry mass.",
    "application": "Use the two coefficients together when classifying clean coarse soil. A sieve test by itself does not resolve the sizes of grains that all pass the smallest sieve.",
    "scenario": "A 600 g dry sand leaves 150 g cumulatively retained at a sieve. Its curve gives D₁₀ = 0.15 mm, D₃₀ = 0.45 mm and D₆₀ = 1.20 mm.",
    "steps": [
      "Passing = 100 × (600 − 150)/600 = 75%.",
      "Cᵤ = 1.20/0.15 = 8.00.",
      "C꜀ = 0.45²/(0.15 × 1.20) = 1.125."
    ],
    "pitfall": "A high Cᵤ shows a wide size range. A gap in intermediate sizes can still affect the curvature criterion.",
    "summary": "Compute passing cumulatively, then read the characteristic diameters.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 1).pdf",
        "pages": [
          25,
          30
        ]
      },
      {
        "file": "SET B4 - Soil Properties and Classification.pdf",
        "pages": [
          5,
          5
        ]
      }
    ],
    "checks": [
      {
        "id": "soil-gradation-1",
        "prompt": "D₆₀ = 0.72 mm and D₁₀ = 0.12 mm. Find Cᵤ.",
        "options": [
          "6.0",
          "0.60",
          "0.167"
        ],
        "answer": "6.0",
        "explanation": "Divide 0.72 by 0.12. The length units cancel."
      },
      {
        "id": "soil-gradation-2",
        "prompt": "A particle plots at D₃₀. What does the 30 signify?",
        "options": [
          "30% of the sample volume is retained",
          "30% of the sample mass is finer than that size",
          "30% of all particles were counted"
        ],
        "answer": "30% of the sample mass is finer than that size",
        "explanation": "The gradation curve reports cumulative dry mass passing at each particle size."
      }
    ]
  },
  {
    "id": "atterberg",
    "title": "Locate a soil on its plastic range",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Consistency and Atterberg limits",
    "prerequisites": [
      "soil-water-content"
    ],
    "hook": "A clay has a high liquid limit. Is it currently soft or stiff?",
    "explanation": "The liquid and plastic limits are water contents obtained from specific test procedures. Their difference measures the width of the plastic range. Locating the actual water content within that interval describes the sample’s present consistency. Below the shrinkage limit, further drying produces little further shrinkage.",
    "formula": "PI = LL − PL",
    "relatedFormula": "LI = (w − PL) / PI",
    "variables": "LL, PL and natural water content w are percentages of dry solids mass on the same scale. PI is their difference in percentage points. LI is dimensionless; CI = 1 − LI.",
    "application": "Use measured limits for a plastic soil. The plastic limit is found near the water content where rolled threads crumble. In a cup test the liquid limit corresponds to the prescribed closure at 25 blows.",
    "scenario": "A clay has LL = 54%, PL = 24%, and natural w = 36%. Find the plasticity and liquidity indices.",
    "extension": {
      "title": "Read a liquid limit from a laboratory curve",
      "source": "PRISM REVIEW (SOIL MECH - PART 2).pdf · pp. 4, 9–10",
      "steps": [
        "Identify the instrument and the target reading. The cup example uses 25 blows. The fall-cone example in these pages uses 20 mm penetration. Follow the specified apparatus and procedure when interpreting other tests.",
        "Suppose the local segment of the flow curve is straight when water content w is plotted against log of the reading x. For two bracketing points the fraction along the segment is f = ln(x/x₁) / ln(x₂/x₁). The interpolated water content is w₁ + f(w₂ − w₁).",
        "Cup example: 46% at 20 blows and 42% at 32 blows. At 25 blows, f = ln(25/20) / ln(32/20). The liquid limit is about 44.10%. The drier specimen takes more blows.",
        "Cone example: 40% at 16 mm and 48% at 25 mm. At 20 mm, f = 0.5 because 20² = 16 × 25. The liquid limit is 44%. The wetter specimen permits greater penetration. Use the specified fitted curve if the problem supplies one."
      ]
    },
    "steps": [
      "The plastic interval spans 54 − 24 = 30 percentage points.",
      "The present water content lies 36 − 24 = 12 points above the plastic limit.",
      "LI = 12/30 = 0.40. The consistency index is 0.60."
    ],
    "pitfall": "LI may lie outside 0–1. A nonplastic material has no measurable plastic interval for this ratio.",
    "summary": "PI gives the interval width. LI places the current water content in that interval.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 2).pdf",
        "pages": [
          2,
          10
        ]
      },
      {
        "file": "SET B4 - Soil Properties and Classification.pdf",
        "pages": [
          4,
          4
        ]
      }
    ],
    "checks": [
      {
        "id": "atterberg-1",
        "prompt": "LL = 48%, PL = 28%, and w = 53%. Find LI.",
        "options": [
          "0.25",
          "1.25",
          "0.80"
        ],
        "answer": "1.25",
        "explanation": "(53 − 28)/(48 − 28) = 25/20. The soil is wetter than its liquid limit."
      },
      {
        "id": "atterberg-2",
        "prompt": "What happens to PI when drying changes natural water content but the measured limits stay fixed?",
        "options": [
          "PI decreases with w",
          "PI becomes zero at PL",
          "PI stays fixed"
        ],
        "answer": "PI stays fixed",
        "explanation": "PI uses only LL and PL. It describes a material property under the specified tests."
      }
    ]
  },
  {
    "id": "soil-texture",
    "title": "Place sand, silt and clay on a texture triangle",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "USDA texture",
    "prerequisites": [
      "soil-gradation"
    ],
    "hook": "What happens to the reported texture when a sample includes gravel?",
    "explanation": "A USDA texture triangle describes the fine-earth portion below 2 mm. Separate gravel first. Within the fine earth, use sand from 2 to 0.05 mm, silt from 0.05 to 0.002 mm and clay below 0.002 mm. The three mass percentages must add to 100 before you locate their intersection.",
    "formula": "sand % = 100 Mₛₐₙd / Mf",
    "relatedFormula": "Mf = Mₛₐₙd + Mₛᵢₗₜ + M꜀ₗₐᵧ",
    "variables": "Mf is the dry mass of fine earth. Use the same mass unit for sand, silt and clay.",
    "application": "Read the texture chart for the fine-earth fraction. Texture comes from particle sizes; plastic behavior requires separate testing.",
    "scenario": "A dry sample contains 20 g gravel, 36 g sand, 32 g silt and 12 g clay. Find its USDA fine-earth texture.",
    "steps": [
      "Exclude gravel: fine-earth mass = 36 + 32 + 12 = 80 g.",
      "Sand = 45%, silt = 40%, clay = 15%. Check that their sum is 100%.",
      "The 45% sand and 15% clay lines intersect in loam. The 40% silt line crosses the same point."
    ],
    "pitfall": "Using the entire gravelly sample as the denominator moves the apparent point off the triangle.",
    "summary": "Normalize the three fine-earth fractions before using the chart.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 2).pdf",
        "pages": [
          11,
          14
        ]
      },
      {
        "file": "SET B4 - Soil Properties and Classification.pdf",
        "pages": [
          7,
          7
        ]
      }
    ],
    "checks": [
      {
        "id": "soil-texture-1",
        "prompt": "A sample contains 50 g gravel and 150 g fine earth including 30 g clay. Find its USDA clay percentage.",
        "options": [
          "15%",
          "60%",
          "20%"
        ],
        "answer": "20%",
        "explanation": "Divide 30 by 150 and multiply by 100. Gravel is excluded from the texture percentages."
      },
      {
        "id": "soil-texture-2",
        "prompt": "Which measurement belongs on the USDA triangle?",
        "options": [
          "Silt percentage by dry mass of fine earth",
          "Liquidity index",
          "Percent passing No. 200 alone"
        ],
        "answer": "Silt percentage by dry mass of fine earth",
        "explanation": "Texture requires three particle-size fractions. Plasticity and a single passing percentage cannot locate the point."
      }
    ]
  },
  {
    "id": "uscs",
    "title": "Choose a branch of the Unified Soil Classification System",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "USCS",
    "prerequisites": [
      "soil-gradation",
      "atterberg"
    ],
    "hook": "When does a gradation coefficient tell you the symbol, and when do you need the plasticity chart?",
    "explanation": "Start with the No. 200 sieve (0.075 mm). At least 50% passing leads to the fine-grained branch. For a coarse-grained soil, use the sand or gravel portion of the coarse fraction, then the fines percentage. Below 5% fines, clean sand needs Cᵤ ≥ 6 and 1 ≤ C꜀ ≤ 3 for SW; clean gravel needs Cᵤ ≥ 4 and the same C꜀ interval for GW. Between 5% and 12% fines use dual symbols. Above 12%, use fines plasticity to choose the modifier.",
    "formula": "PI on the A-line = 0.73(LL − 20)",
    "relatedFormula": "PI = LL − PL",
    "variables": "LL and PL are water contents in percent. For inorganic fine-grained samples away from borderline zones, LL below 50 gives L and LL of 50 or greater gives H. Above the A-line, high PI indicates clay behavior.",
    "application": "Use the USCS laboratory chart. Organic soils and low-PI borderline cases have separate branches.",
    "scenario": "An inorganic soil has 70% passing No. 200, LL = 56% and PL = 26%. Find its group.",
    "steps": [
      "70% passing places it in the fine-grained branch. LL = 56 places it on the high-liquid-limit side.",
      "PI = 56 − 26 = 30. At LL = 56 the A-line ordinate is 0.73 × 36 = 26.28.",
      "PI exceeds the A-line. This inorganic soil is high-plasticity clay, CH."
    ],
    "pitfall": "Determine the sand or gravel split within the coarse fraction. Percent gravel alone as a share of the entire specimen can point to the wrong branch.",
    "summary": "Choose the branch before choosing the formula.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 2).pdf",
        "pages": [
          19,
          22
        ]
      },
      {
        "file": "SET B4 - Soil Properties and Classification.pdf",
        "pages": [
          6,
          6
        ]
      }
    ],
    "checks": [
      {
        "id": "uscs-1",
        "prompt": "A clean sand has 2% fines, Cᵤ = 7.5 and C꜀ = 1.8. Which USCS symbol applies?",
        "options": [
          "SW",
          "SP",
          "SM"
        ],
        "answer": "SW",
        "explanation": "With less than 5% fines the clean-sand criteria apply. Both gradation limits for SW are satisfied."
      },
      {
        "id": "uscs-2",
        "prompt": "What is the A-line PI at LL = 40%?",
        "options": [
          "29.2",
          "14.6",
          "20.0"
        ],
        "answer": "14.6",
        "explanation": "0.73 × (40 − 20) = 14.6. Compare the measured PI to that ordinate."
      }
    ]
  },
  {
    "id": "aashto",
    "title": "Classify a highway subgrade with AASHTO",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "AASHTO grouping and group index",
    "prerequisites": [
      "atterberg",
      "soil-gradation"
    ],
    "hook": "What does a highway classification tell you beyond the percent fines?",
    "explanation": "Read the classification table from left to right and take the first group meeting all requirements. For more than 35% passing No. 200, group selection uses LL and PI of the test fraction passing No. 40. With LL above 40 and PI above 10 the group is A-7. Use PI ≤ LL − 30 for A-7-5 and PI > LL − 30 for A-7-6.",
    "formula": "GI = (F − 35)[0.2 + 0.005(LL − 40)] + 0.01(F − 15)(PI − 10)",
    "relatedFormula": "PI = LL − PL",
    "variables": "F is percent passing No. 200. Enter percentages as whole percentage numbers. GI is reported as a nonnegative whole number.",
    "application": "Use the full index for the A-7 case here. For A-2-6 and A-2-7 use the plasticity contribution alone. A group index is an empirical ranking within the classification framework.",
    "scenario": "A subgrade has F = 60, LL = 50 and PI = 25. Determine its group and GI.",
    "steps": [
      "F exceeds 35, LL exceeds 40 and PI exceeds 10: start with A-7.",
      "LL − 30 = 20. PI = 25 exceeds 20: subgroup A-7-6.",
      "GI = 25 × 0.25 + 0.01 × 45 × 15 = 13.00. Report A-7-6(13)."
    ],
    "pitfall": "The preliminary No. 200 division uses 35% in AASHTO and 50% in USCS. A sample can follow different branches in the two systems.",
    "summary": "Classify first, apply the appropriate group-index rule second.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 2).pdf",
        "pages": [
          15,
          18
        ]
      },
      {
        "file": "SET B4 - Soil Properties and Classification.pdf",
        "pages": [
          8,
          8
        ]
      }
    ],
    "checks": [
      {
        "id": "aashto-1",
        "prompt": "An A-7 soil has LL = 52 and PI = 19. Which subgroup applies?",
        "options": [
          "A-7-6",
          "A-7-5",
          "A-4"
        ],
        "answer": "A-7-5",
        "explanation": "LL − 30 = 22. The measured PI is below 22, so use A-7-5."
      },
      {
        "id": "aashto-2",
        "prompt": "For F = 55, LL = 50 and PI = 20, what is the full GI?",
        "options": [
          "5",
          "4",
          "9"
        ],
        "answer": "9",
        "explanation": "The fines term is 20 × 0.25 = 5 and the PI term is 0.01 × 40 × 10 = 4. Add both."
      }
    ]
  }
]);
lessons.push(...[
  {
    "id": "compaction",
    "title": "Track the grains from borrow pit to fill",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Relative compaction and earthwork",
    "prerequisites": [
      "soil-water-content",
      "soil-phases"
    ],
    "hook": "How can a truckload lose volume during rolling while keeping its solids mass?",
    "explanation": "For a given compactive effort, a moisture–dry-density curve has a peak at the optimum water content. Relative compaction compares the field dry density with that laboratory peak. For granular soils relative density instead locates the field void ratio between the loosest and densest measured states: Dᵣ = (eₘₐₓ − e)/(eₘₐₓ − eₘᵢₙ).",
    "formula": "R꜀ = ρd,field / ρd,max",
    "relatedFormula": "Vᵦρd,borrow = Vfρd,fill",
    "variables": "R꜀ is a fraction, reported as a percentage after multiplying by 100. ρd is dry mass per bulk volume in Mg/m³, and V is bulk volume in m³.",
    "application": "Use the specified reference compaction test. Conserve solids mass in borrow-to-fill calculations when hauling losses are negligible.",
    "scenario": "A fill requires 800 m³ at 95% of a laboratory maximum of 2.00 Mg/m³. The borrow has dry density 1.60 Mg/m³. Find the bank volume required.",
    "steps": [
      "Target fill dry density = 0.95 × 2.00 = 1.90 Mg/m³.",
      "Dry solids required = 1.90 × 800 = 1,520 Mg.",
      "Borrow volume = 1,520/1.60 = 950 m³."
    ],
    "pitfall": "A ratio of wet field density to maximum dry density mixes water with solids. Remove the water contribution first.",
    "summary": "Use dry mass as the quantity carried unchanged between borrow and fill.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 3).pdf",
        "pages": [
          2,
          6
        ]
      }
    ],
    "checks": [
      {
        "id": "compaction-1",
        "prompt": "An embankment has eₘₐₓ = 0.90, eₘᵢₙ = 0.50 and e = 0.60. Find relative density.",
        "options": [
          "60%",
          "75%",
          "25%"
        ],
        "answer": "75%",
        "explanation": "(0.90 − 0.60)/(0.90 − 0.50) = 0.75. This is a void-ratio index for granular soil."
      },
      {
        "id": "compaction-2",
        "prompt": "A crew adds water to loose borrow without losing solids. Which mass stays constant?",
        "options": [
          "Water mass",
          "Wet mass",
          "Dry solids mass"
        ],
        "answer": "Dry solids mass",
        "explanation": "The added water changes water and wet mass. Only dry solids carry through the operation unchanged."
      }
    ]
  },
  {
    "id": "permeability-lab",
    "title": "Read a permeability test",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Darcy flow and laboratory tests",
    "prerequisites": [
      "soil-phases",
      "pressure-head"
    ],
    "hook": "A specimen passes water slowly enough that a falling standpipe can be timed. How does that test differ from holding the head fixed?",
    "explanation": "Flow follows the decrease in total hydraulic head. In saturated laminar flow, discharge is proportional to total area A and gradient i = Δh/L. With constant head collect volume V over elapsed time t, giving k = VL/(AΔht). In a falling-head test the gradient declines as the standpipe drains, producing a logarithm.",
    "formula": "Q = kiA",
    "relatedFormula": "k = (aL/At) ln(h₁/h₂)",
    "variables": "k is hydraulic conductivity in m/s, L is specimen length, A is its cross-section, a is standpipe area, and heads are differences across the sample in m. Darcy velocity Q/A uses bulk area. Mean pore velocity is approximately (Q/A)/nₑ for connected porosity nₑ.",
    "application": "Use a saturated specimen without side leakage. Measure the head relative to the same downstream level at both times.",
    "scenario": "A falling-head test has a/A = 0.020, L = 0.15 m and t = 120 s. Head decreases from 0.80 to 0.40 m.",
    "steps": [
      "The head ratio h₁/h₂ is 2. Its natural logarithm is 0.6931.",
      "The geometry and time factor is 0.020 × 0.15/120 = 0.000025 m/s.",
      "Multiply by ln 2 to obtain k ≈ 0.00001733 m/s."
    ],
    "pitfall": "In a falling-head test use the final head reading as h₂. The drop h₁ − h₂ is a different quantity.",
    "summary": "Identify whether the gradient stays fixed before choosing the test equation.",
    "sources": [
      {
        "file": "SET B5 - Triaxial and Direct Shear Stress, Permeability.pdf",
        "pages": [
          4,
          4
        ]
      },
      {
        "file": "SET B5 - Triaxial and Direct Shear Stress, Permeability.pdf",
        "pages": [
          10,
          10
        ]
      }
    ],
    "checks": [
      {
        "id": "permeability-lab-1",
        "prompt": "A steady test collects 0.00060 m³ in 100 s through A = 0.020 m² at i = 0.50. Find k.",
        "options": [
          "0.00030 m/s",
          "0.00015 m/s",
          "0.00060 m/s"
        ],
        "answer": "0.00060 m/s",
        "explanation": "Q = 0.000006 m³/s. Divide by iA = 0.010 m² to find k."
      },
      {
        "id": "permeability-lab-2",
        "prompt": "Water flows through connected pores occupying 25% of the bulk area on average. With Darcy velocity 0.001 m/s, estimate mean pore velocity.",
        "options": [
          "0.004 m/s",
          "0.00025 m/s",
          "0.001 m/s"
        ],
        "answer": "0.004 m/s",
        "explanation": "A quarter of the area carries the same discharge. Divide the Darcy velocity by 0.25."
      }
    ]
  },
  {
    "id": "layered-flow",
    "title": "Choose the flow direction in layered ground",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Equivalent hydraulic conductivity",
    "prerequisites": [
      "permeability-lab"
    ],
    "hook": "The same two strata transmit water readily in one direction and resist it in the other. Which average belongs in each direction?",
    "explanation": "When flow follows bedding, both layers see the same gradient and their discharges add. When water crosses beds in sequence the same discharge crosses each, and the head losses add. A thin tight layer can therefore govern vertical flow.",
    "formula": "k∥ = Σ(kᵢHᵢ) / H",
    "relatedFormula": "k⊥ = H / Σ(Hᵢ/kᵢ)",
    "variables": "Hᵢ is layer thickness perpendicular to the beds and H is total thickness, in m. Use one unit of conductivity for every kᵢ.",
    "application": "Apply to ideal continuous, saturated layers with uniform conductivity in each layer, Darcy flow and no bypass paths. Assign the orientation relative to bedding.",
    "scenario": "Two horizontal layers are each 1 m thick. Their conductivities are 0.0001 and 0.0009 m/s. Find flow equivalents along and across bedding.",
    "steps": [
      "Parallel to bedding, take the weighted arithmetic mean: (0.0001 + 0.0009)/2 = 0.00050 m/s.",
      "Perpendicular resistances are 1/0.0001 and 1/0.0009. Add them before dividing total thickness by the sum.",
      "k⊥ ≈ 2/11,111.11 = 0.00018 m/s."
    ],
    "pitfall": "Averaging the coefficients arithmetically for vertical flow overestimates flow through a tight layer.",
    "summary": "Common gradient gives an arithmetic mean. Common discharge gives a harmonic mean.",
    "sources": [
      {
        "file": "SET B5 - Triaxial and Direct Shear Stress, Permeability.pdf",
        "pages": [
          4,
          4
        ]
      },
      {
        "file": "SET B5 - Triaxial and Direct Shear Stress, Permeability.pdf",
        "pages": [
          12,
          12
        ]
      }
    ],
    "checks": [
      {
        "id": "layered-flow-1",
        "prompt": "Along bedding, 3 m of deposit has k = 0.002 m/s and 1 m has k = 0.006 m/s. Find equivalent k.",
        "options": [
          "0.003 m/s",
          "0.004 m/s",
          "0.008 m/s"
        ],
        "answer": "0.003 m/s",
        "explanation": "Weight the layers by thickness: (3 × 0.002 + 1 × 0.006)/4 = 0.003."
      },
      {
        "id": "layered-flow-2",
        "prompt": "For steady water flow perpendicular to layers of equal cross-section, what stays equal across their interface?",
        "options": [
          "Hydraulic gradient",
          "Discharge",
          "Head loss in each layer"
        ],
        "answer": "Discharge",
        "explanation": "Conservation requires equal discharge. A lower conductivity needs a larger gradient to transmit it."
      }
    ]
  },
  {
    "id": "well-test",
    "title": "Infer conductivity from two observation wells",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Steady pumping tests",
    "prerequisites": [
      "permeability-lab"
    ],
    "hook": "Two observation wells show different water levels during pumping. What does the shape of the water table tell you about conductivity?",
    "explanation": "Radial flow converges toward a pumped well. In a confined aquifer its saturated thickness b stays constant. In an unconfined aquifer, radial flow area changes with water-table height, so the difference between squared saturated thicknesses enters the discharge relation.",
    "formula": "kconf = Q ln(r₂/r₁) / [2πb(h₂ − h₁)]",
    "relatedFormula": "kunconf = Q ln(r₂/r₁) / [π(h₂² − h₁²)]",
    "variables": "r₂ is the farther radius, r₁ the nearer. Use the same datum for head. In the unconfined expression h is saturated thickness above a level impermeable base. Q in m³/s and lengths in m give k in m/s.",
    "application": "Use steady radial flow toward a fully penetrating well in a homogeneous isotropic aquifer, with negligible recharge and boundary interference. The unconfined approximation assumes predominantly horizontal flow.",
    "scenario": "A confined layer has b = 5 m. Pumping at 0.010 m³/s produces a 1 m head difference between wells at 10 and 20 m radius. Find k.",
    "steps": [
      "The ratio of outer to inner radius is 2. The farther well has the higher head.",
      "The numerator is 0.010 × ln 2. The denominator is 2π × 5 × 1.",
      "Divide to get k ≈ 0.000221 m/s."
    ],
    "pitfall": "In the unconfined expression, squaring a drawdown in place of saturated thickness gives an incorrect area change.",
    "summary": "Check confinement and the head datum before substituting.",
    "sources": [
      {
        "file": "SET B5 - Triaxial and Direct Shear Stress, Permeability.pdf",
        "pages": [
          4,
          4
        ]
      },
      {
        "file": "SET B5 - Triaxial and Direct Shear Stress, Permeability.pdf",
        "pages": [
          11,
          11
        ]
      }
    ],
    "checks": [
      {
        "id": "well-test-1",
        "prompt": "The unpumped saturated thickness of an unconfined aquifer is 12 m. Drawdown at the near well is 3 m. Which h₁ enters the squared-head equation?",
        "options": [
          "3 m",
          "9 m",
          "15 m"
        ],
        "answer": "9 m",
        "explanation": "The remaining saturated thickness is measured from the impermeable base to the lowered water table: 12 − 3."
      },
      {
        "id": "well-test-2",
        "prompt": "At fixed heads, radii and thickness, doubling the steady confined pumping rate implies what inferred conductivity?",
        "options": [
          "Half as large",
          "Unchanged",
          "Twice as large"
        ],
        "answer": "Twice as large",
        "explanation": "In the confined solution k is proportional to Q when the observed hydraulic gradient and geometry stay fixed."
      }
    ]
  },
  {
    "id": "seepage-gradient",
    "title": "Recognize the quick condition",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Seepage and effective stress",
    "prerequisites": [
      "effective-stress",
      "permeability-lab"
    ],
    "hook": "Why can upward flow leave sand grains with almost no contact pressure while the surface still looks level?",
    "explanation": "Upward seepage transfers an upward force to the grains. In a vertical saturated column with no surcharge that force reduces the effective weight of each unit volume. The quick condition occurs when upward seepage force per volume iγw reaches submerged unit weight γ′. Downward seepage increases contact stress.",
    "formula": "i꜀ᵣ = γ′/γw = (Gₛ − 1)/(1 + e)",
    "relatedFormula": "σ′ᵥ = (γ′ − iγw)z",
    "variables": "i is the upward gradient magnitude, γ′ and γw are in kN/m³, and z is depth in m below the soil surface. Gₛ and void ratio e are dimensionless.",
    "application": "Apply this limiting model to uniform, upward, one-dimensional flow through saturated cohesionless soil with zero effective stress at its top.",
    "scenario": "A sand has Gₛ = 2.65 and e = 0.65. At 2 m depth the upward gradient is 0.40. Use γw = 9.81 kN/m³.",
    "steps": [
      "Critical gradient = (2.65 − 1)/(1 + 0.65) = 1.00. Thus γ′ = 9.81 kN/m³.",
      "Seepage force per volume = 0.40 × 9.81 = 3.924 kN/m³.",
      "Effective stress = (9.81 − 3.924) × 2 = 11.772 kPa."
    ],
    "pitfall": "Use the total-head difference across the specimen to find hydraulic gradient. A pressure-head difference alone omits elevation.",
    "summary": "Compare upward seepage force and submerged weight for the same soil volume.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 4).pdf",
        "pages": [
          6,
          10
        ]
      },
      {
        "file": "SET B5 - Triaxial and Direct Shear Stress, Permeability.pdf",
        "pages": [
          4,
          4
        ]
      }
    ],
    "checks": [
      {
        "id": "seepage-gradient-1",
        "prompt": "A uniform saturated sand layer has γ′ = 8.829 kN/m³. With γw = 9.81 kN/m³, find the critical upward gradient.",
        "options": [
          "1.11",
          "8.829",
          "0.90"
        ],
        "answer": "0.90",
        "explanation": "Divide submerged unit weight by water unit weight. Their ratio is dimensionless."
      },
      {
        "id": "seepage-gradient-2",
        "prompt": "Replace upward seepage by equal-magnitude downward seepage with effective top load fixed. What happens to stress below?",
        "options": [
          "Effective vertical stress increases",
          "Effective vertical stress vanishes",
          "Soil solids become lighter"
        ],
        "answer": "Effective vertical stress increases",
        "explanation": "Downward seepage adds to the effective body force carried by the granular skeleton."
      }
    ]
  },
  {
    "id": "triaxial",
    "title": "Read a triaxial stress path",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "UU, CU and CD tests",
    "prerequisites": [
      "drained-shear",
      "effective-stress"
    ],
    "hook": "A triaxial result lists chamber pressure, deviator stress and pore pressure. Which values belong on an effective-stress Mohr circle?",
    "explanation": "In axisymmetric compression the radial total stress σ₃ is the chamber pressure and the axial total stress σ₁ exceeds it by deviator stress q. In a CU test the sample drains during consolidation but shears undrained. Measuring pore pressure lets you locate the effective circle. In a UU test both stages are undrained. In a CD test slow drained shear allows excess pore pressure to dissipate.",
    "formula": "q = σ₁ − σ₃ = σ′₁ − σ′₃",
    "relatedFormula": "C′ = (σ′₁ + σ′₃) / 2,   R = q / 2",
    "variables": "σ₁, σ₃, q, u, circle center C′ and radius R are stresses in kPa. Subtract pore pressure u from each total principal stress. On the circle, maximum shear is R.",
    "application": "Choose the drainage history to match the problem. When interpreting a zero-cohesion effective failure envelope, sin φ′ = R/C′ at tangency.",
    "scenario": "A CU specimen fails at chamber pressure 160 kPa, deviator stress 120 kPa and pore pressure 40 kPa. Find the effective circle.",
    "steps": [
      "Total principal stresses are 160 kPa and 160 + 120 = 280 kPa.",
      "Subtract 40 kPa from both: σ′₃ = 120 kPa and σ′₁ = 240 kPa.",
      "C′ = (240 + 120)/2 = 180 kPa and R = (240 − 120)/2 = 60 kPa."
    ],
    "pitfall": "Deviator stress is the additional axial stress. Treating it as the major principal stress can reverse the principal stress order.",
    "summary": "Pore pressure shifts the stress circle horizontally and leaves its radius unchanged.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 5).pdf",
        "pages": [
          3,
          12
        ]
      },
      {
        "file": "SET B5 - Triaxial and Direct Shear Stress, Permeability.pdf",
        "pages": [
          3,
          7
        ]
      }
    ],
    "checks": [
      {
        "id": "triaxial-1",
        "prompt": "A saturated sample fails at σ₃ = 90 kPa, q = 80 kPa and u = 30 kPa. What is the effective major principal stress?",
        "options": [
          "140 kPa",
          "50 kPa",
          "170 kPa"
        ],
        "answer": "140 kPa",
        "explanation": "Total major stress is 90 + 80 = 170 kPa. Subtract 30 kPa pore pressure."
      },
      {
        "id": "triaxial-2",
        "prompt": "Which procedure permits drainage during consolidation and prevents it during shear?",
        "options": [
          "UU",
          "CU",
          "CD"
        ],
        "answer": "CU",
        "explanation": "The first stage of CU permits consolidation under cell pressure. The second stage maintains undrained shearing."
      }
    ]
  }
]);
