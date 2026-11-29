const lessons = [
  {
    "id": "fluid-properties",
    "title": "Liquid weight and density",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Fluid properties",
    "prerequisites": [],
    "hook": "Two tanks hold the same volume of liquid. Why can one weigh more?",
    "explanation": "Density counts mass per unit volume. Multiply that mass by gravity and you get weight. A load calculation for a tank support needs weight, while a mass balance needs mass.",
    "formula": "ρ = m / V",
    "relatedFormula": "γ = ρg",
    "variables": "m is mass in kg, V is volume in m³ and g is gravitational acceleration in m/s². Density ρ is in kg/m³ and unit weight γ is in N/m³.",
    "application": "Estimate the load from a filled tank. Treat the liquid as uniform and use g = 9.81 m/s².",
    "scenario": "A 0.60 m³ tank holds 480 kg of oil. What load does each cubic metre contribute?",
    "steps": [
      "Divide 480 kg by 0.60 m³ to obtain 800 kg/m³.",
      "Multiply by 9.81 m/s² to obtain 7,848 N/m³.",
      "Divide by 1,000 to express the result as 7.848 kN/m³."
    ],
    "pitfall": "The symbol kg measures mass. Calling 800 kg/m³ a unit weight drops the factor of gravity.",
    "summary": "Choose density for mass and unit weight for gravitational load.",
    "checks": [
      {
        "id": "fluid-properties-1",
        "prompt": "A reservoir doubles in volume when filled with more of the same oil at the same temperature. What stays constant?",
        "options": [
          "Total mass",
          "Density",
          "Total weight"
        ],
        "answer": "Density",
        "explanation": "Mass and volume increase together, so their ratio stays constant."
      },
      {
        "id": "fluid-properties-2",
        "prompt": "A sample has a mass of 360 kg in 0.40 m³. Find its unit weight at g = 9.81 m/s².",
        "options": [
          "900 kN/m³",
          "3.532 kN/m³",
          "8.829 kN/m³"
        ],
        "answer": "8.829 kN/m³",
        "explanation": "360 / 0.40 = 900 kg/m³. Multiply by 9.81 and divide by 1,000."
      },
      {
        "id": "fluid-properties-3",
        "prompt": "Which quantity times volume gives total weight directly?",
        "options": [
          "Unit weight",
          "Specific gravity",
          "Mass density"
        ],
        "answer": "Unit weight",
        "explanation": "γV has units of force. Specific gravity is dimensionless, and density times volume gives mass."
      }
    ],
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          3,
          5
        ]
      },
      {
        "file": "SET B1 - Fluid Properties and Hydrostatic Force.pdf",
        "pages": [
          2,
          2
        ]
      }
    ]
  },
  {
    "id": "pressure-head",
    "title": "Pressure beneath a free surface",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Hydrostatics",
    "prerequisites": [
      "fluid-properties"
    ],
    "hook": "A diver at the same depth in a wide reservoir and a narrow tank feels the same water pressure. What sets the reading?",
    "explanation": "Imagine a column of water above a small horizontal patch. The column weighs γAh. Spread that weight over area A and the area cancels. Every metre of depth adds the same pressure in a uniform liquid at rest.",
    "formula": "pᵍ = γh",
    "relatedFormula": "h = pᵍ / γ",
    "variables": "pᵍ is gauge pressure in kPa, γ is unit weight in kN/m³ and h is vertical depth below an atmospheric free surface in m.",
    "application": "Interpret a piezometer or locate a pressure tap. In a sealed vessel include the pressure at the liquid surface.",
    "scenario": "A tap is 2.5 m below the water surface in an open tank. Find its gauge pressure.",
    "steps": [
      "Choose the free surface as the zero gauge-pressure reference.",
      "Use the vertical drop h = 2.5 m and γ = 9.81 kN/m³.",
      "Multiply 9.81 × 2.5 = 24.525 kPa. Add local atmospheric pressure only if absolute pressure is requested."
    ],
    "pitfall": "A sloping tube may be much longer than the vertical separation between its ends. Use the elevation difference.",
    "summary": "Gauge pressure grows linearly with depth for a stationary liquid of constant density.",
    "checks": [
      {
        "id": "pressure-head-1",
        "prompt": "Two open tanks hold fresh water. Tap A is at 3 m in a broad tank and tap B at 3 m in a narrow tank. Which reads higher?",
        "options": [
          "Tap A",
          "Tap B",
          "The readings are equal"
        ],
        "answer": "The readings are equal",
        "explanation": "Both taps have the same surface pressure, liquid unit weight and vertical depth."
      },
      {
        "id": "pressure-head-2",
        "prompt": "What water head corresponds to 49.05 kPa gauge if γ = 9.81 kN/m³?",
        "options": [
          "5.0 m",
          "0.20 m",
          "49.05 m"
        ],
        "answer": "5.0 m",
        "explanation": "Rearrange p = γh. Divide 49.05 kN/m² by 9.81 kN/m³."
      },
      {
        "id": "pressure-head-3",
        "prompt": "A sealed tank has 8 kPa gauge pressure above the water. What is the gauge pressure 2 m down?",
        "options": [
          "19.62 kPa",
          "27.62 kPa",
          "11.62 kPa"
        ],
        "answer": "27.62 kPa",
        "explanation": "Start at the surface reading and add the hydrostatic increase, 8 + 9.81 × 2."
      }
    ],
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          17,
          26
        ]
      },
      {
        "file": "SET B1 - Fluid Properties and Hydrostatic Force.pdf",
        "pages": [
          2,
          2
        ]
      }
    ]
  },
  {
    "id": "gate-load",
    "title": "From pressure to gate load",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Hydrostatic forces",
    "prerequisites": [
      "pressure-head"
    ],
    "hook": "A strip near the bottom of a floodgate feels more pressure than an equal strip near the surface. Where does their combined load act?",
    "explanation": "Draw pressure against depth. A vertical rectangular gate whose top meets the free surface has a triangular pressure diagram. Its area gives force per metre of gate width. The centroid of that triangle gives the line of action.",
    "formula": "F = ½γbh²",
    "relatedFormula": "z = 2h / 3",
    "variables": "F is resultant force in kN, b is width in m, h is submerged height in m and z is depth of the resultant below the surface.",
    "application": "Estimate the water force on a vertical rectangular gate with water on one side and air on the other. Both sides are exposed to the same atmospheric pressure.",
    "scenario": "A 2 m wide gate extends from the surface to 3 m depth. Find its force and application depth.",
    "steps": [
      "Bottom pressure = 9.81 × 3 = 29.43 kPa. Average pressure = 14.715 kPa.",
      "Gate area = 2 × 3 = 6 m². Force = 14.715 × 6 = 88.29 kN.",
      "Resultant depth = 2 × 3 / 3 = 2 m below the surface."
    ],
    "pitfall": "The area centroid is at half the depth, but deeper strips carry more force. For a fully submerged gate the pressure diagram changes.",
    "summary": "The area of the pressure diagram determines force. Its centroid determines the moment arm.",
    "checks": [
      {
        "id": "gate-load-1",
        "prompt": "A gate extends from the surface to 6 m depth. At what depth does its triangular load act?",
        "options": [
          "4 m below the surface",
          "3 m below the surface",
          "2 m below the surface"
        ],
        "answer": "4 m below the surface",
        "explanation": "The resultant lies two-thirds of the submerged height below the surface, or one-third above the base."
      },
      {
        "id": "gate-load-2",
        "prompt": "The submerged height doubles and width stays fixed. How does the resultant on this waterline gate change?",
        "options": [
          "It doubles",
          "It quadruples",
          "It stays constant"
        ],
        "answer": "It quadruples",
        "explanation": "The loaded area and its average pressure both double. Their product increases fourfold."
      },
      {
        "id": "gate-load-3",
        "prompt": "For a 1 m wide waterline gate, h = 2 m and γ = 9.81 kN/m³. Find the resultant.",
        "options": [
          "39.24 kN",
          "9.81 kN",
          "19.62 kN"
        ],
        "answer": "19.62 kN",
        "explanation": "Integrate the triangular distribution: 0.5 × 9.81 × 1 × 2² = 19.62 kN."
      }
    ],
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-2.pdf",
        "pages": [
          2,
          6
        ]
      },
      {
        "file": "SET B1 - Fluid Properties and Hydrostatic Force.pdf",
        "pages": [
          4,
          4
        ]
      }
    ]
  },
  {
    "id": "soil-phases",
    "title": "Reading a soil phase diagram",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Phase relationships",
    "prerequisites": [],
    "hook": "A soil sample contains grains, water and air. Which space should go in the denominator?",
    "explanation": "Draw a box for each phase. Water and air together occupy the voids. Porosity compares those voids with the whole sample, while void ratio compares them with the solids. Saturation tells you which fraction of the voids contains water.",
    "formula": "n = Vᵥ / V",
    "relatedFormula": "e = Vᵥ / Vₛ",
    "variables": "V is total volume, Vᵥ is void volume and Vₛ is solids volume. All volumes need the same units. Ratios are dimensionless. Degree of saturation S = Vw / Vᵥ.",
    "application": "Interpret a lab specimen before calculating unit weight or stress. Keep this volume diagram separate from a mass or weight column.",
    "scenario": "In a 100 cm³ specimen, solids occupy 60 cm³, water 30 cm³ and air 10 cm³. Find n, e and S.",
    "steps": [
      "Add water and air to find Vᵥ = 40 cm³.",
      "Divide by total volume for n = 40/100 = 0.40, and by solids volume for e = 40/60 ≈ 0.667.",
      "Divide water volume by void volume for S = 30/40 = 0.75."
    ],
    "pitfall": "A saturated sample still has voids. Saturation only tells you those voids are full of water.",
    "summary": "Label the denominator first: total for porosity, solids for void ratio, voids for saturation.",
    "checks": [
      {
        "id": "soil-phases-1",
        "prompt": "A 240 cm³ sample contains 150 cm³ of solids. What is its void ratio?",
        "options": [
          "0.375",
          "0.60",
          "1.60"
        ],
        "answer": "0.60",
        "explanation": "Void volume is 240 − 150 = 90 cm³. Divide by 150 cm³ of solids."
      },
      {
        "id": "soil-phases-2",
        "prompt": "All air in a rigid soil specimen is replaced by water, with fixed total and solids volumes. What changes?",
        "options": [
          "Void ratio increases",
          "Porosity decreases",
          "Degree of saturation increases"
        ],
        "answer": "Degree of saturation increases",
        "explanation": "The size of the voids stays the same while the water occupies a greater fraction of them."
      },
      {
        "id": "soil-phases-3",
        "prompt": "A sample has e = 1. What fraction of its total volume is void space?",
        "options": [
          "One half",
          "All of it",
          "One quarter"
        ],
        "answer": "One half",
        "explanation": "With equal solids and void volumes, each occupies half the total volume."
      }
    ],
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 1).pdf",
        "pages": [
          3,
          6
        ]
      },
      {
        "file": "SET B4 - Soil Properties and Classification.pdf",
        "pages": [
          2,
          3
        ]
      }
    ]
  },
  {
    "id": "effective-stress",
    "title": "What carries the overburden?",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Effective stress",
    "prerequisites": [
      "soil-phases",
      "pressure-head"
    ],
    "hook": "At depth, part of the overburden is carried by water and part passes through grain contacts. How much reaches the grains?",
    "explanation": "First add the weights of all soil layers above the point. This gives total vertical stress. Then find pore pressure from the water head. Subtracting pore pressure leaves the effective stress transmitted through the skeleton.",
    "formula": "σ′ᵥ = σᵥ − u",
    "relatedFormula": "u = γwhw",
    "variables": "σᵥ is total vertical stress, u is pore-water pressure and σ′ᵥ is effective vertical stress, all in kPa. hw is depth below the water table in m for hydrostatic conditions.",
    "application": "Calculate stress in saturated ground before a drained strength or settlement calculation. Use a measured head when seepage changes pore pressure.",
    "scenario": "A point lies 4 m below ground. The water table is at the surface. Saturated soil weighs 19 kN/m³.",
    "steps": [
      "Total vertical stress = 19 × 4 = 76 kPa.",
      "Hydrostatic pore pressure = 9.81 × 4 = 39.24 kPa.",
      "Effective vertical stress = 76 − 39.24 = 36.76 kPa."
    ],
    "pitfall": "If you already used submerged unit weight for the saturated layer below the water table, subtracting its pore pressure again counts water twice.",
    "summary": "Track total stress and water pressure separately before taking their difference.",
    "checks": [
      {
        "id": "effective-stress-1",
        "prompt": "Total stress stays at 120 kPa while pore pressure rises from 30 to 45 kPa. What happens to effective stress?",
        "options": [
          "It increases by 15 kPa",
          "It stays at 120 kPa",
          "It decreases by 15 kPa"
        ],
        "answer": "It decreases by 15 kPa",
        "explanation": "The stress carried by grain contacts drops from 90 to 75 kPa."
      },
      {
        "id": "effective-stress-2",
        "prompt": "A point lies 3 m below a hydrostatic water table. Its total stress is 85 kPa. Find σ′ᵥ using γw = 9.81 kN/m³.",
        "options": [
          "55.57 kPa",
          "114.43 kPa",
          "29.43 kPa"
        ],
        "answer": "55.57 kPa",
        "explanation": "Pore pressure is 29.43 kPa. Subtract it from 85 kPa to obtain 55.57 kPa."
      },
      {
        "id": "effective-stress-3",
        "prompt": "At a point with steady upward seepage a piezometer gives pressure head. Which head should determine pore pressure?",
        "options": [
          "Always the geometric depth below ground",
          "The measured pressure head at the point",
          "The soil layer thickness alone"
        ],
        "answer": "The measured pressure head at the point",
        "explanation": "u = γw times local pressure head. The hydrostatic depth shortcut assumes stationary water."
      }
    ],
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 4).pdf",
        "pages": [
          2,
          6
        ]
      }
    ]
  },
  {
    "id": "drained-shear",
    "title": "Friction at a potential slip plane",
    "path": "Soil & foundations",
    "subject": "Soil mechanics",
    "topic": "Shear strength",
    "prerequisites": [
      "effective-stress"
    ],
    "hook": "Why is it harder to slide one layer of drained sand over another when the grains are pressed together?",
    "explanation": "Effective normal stress presses grain contacts together. In the linear Mohr–Coulomb model, frictional resistance increases with this contact pressure. A direct shear test estimates the failure envelope by shearing specimens under different normal stresses.",
    "formula": "τf = c′ + σ′ₙ tan φ′",
    "relatedFormula": "σ′ₙ = σₙ − u",
    "variables": "τf is shear stress at failure in kPa. c′ is effective cohesion in kPa, σ′ₙ is effective normal stress on the shear plane in kPa and φ′ is effective friction angle in degrees.",
    "application": "Use effective parameters for a drained strength calculation. Choose parameters consistent with the drainage and stress conditions of the test.",
    "scenario": "A drained sample has c′ = 5 kPa, φ′ = 30° and σ′ₙ = 90 kPa. Estimate shear strength.",
    "steps": [
      "Use effective normal stress on the specified plane, 90 kPa.",
      "Frictional part = 90 tan(30°) ≈ 51.96 kPa.",
      "Add the intercept: τf ≈ 5 + 51.96 = 56.96 kPa."
    ],
    "pitfall": "Check degree mode on the calculator. Combining total normal stress with effective strength parameters misrepresents grain contact.",
    "summary": "The intercept is cohesion. The slope on a shear-strength versus effective-normal-stress plot is tan φ′.",
    "checks": [
      {
        "id": "drained-shear-1",
        "prompt": "For clean drained sand with c′ = 0, how does predicted shear strength change if effective normal stress doubles?",
        "options": [
          "It doubles",
          "It quadruples",
          "It stays constant"
        ],
        "answer": "It doubles",
        "explanation": "With a fixed friction angle the envelope through the origin is linear."
      },
      {
        "id": "drained-shear-2",
        "prompt": "A plane has σₙ = 100 kPa, u = 40 kPa, c′ = 0 and φ′ = 30°. Estimate its drained strength.",
        "options": [
          "57.74 kPa",
          "34.64 kPa",
          "60 kPa"
        ],
        "answer": "34.64 kPa",
        "explanation": "First subtract pore pressure. Then multiply 60 kPa by tan(30°)."
      },
      {
        "id": "drained-shear-3",
        "prompt": "In a drained test, shear strength increases by 25 kPa for a 50 kPa increase in effective normal stress. What is tan φ′?",
        "options": [
          "2.00",
          "25.0",
          "0.50"
        ],
        "answer": "0.50",
        "explanation": "The slope of the failure line is change in shear strength divided by change in effective normal stress."
      }
    ],
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 5).pdf",
        "pages": [
          13,
          16
        ]
      },
      {
        "file": "SET B5 - Triaxial and Direct Shear Stress, Permeability.pdf",
        "pages": [
          2,
          3
        ]
      }
    ]
  }
];
lessons.push(...[
  {
    "id": "manometers",
    "title": "Trace a manometer",
    "path": "Water in pipes",
    "subject": "Hydraulics",
    "topic": "Pressure measurement",
    "prerequisites": [
      "pressure-head"
    ],
    "hook": "How can a few centimetres of a heavy liquid register the same pressure change as a much taller column of water?",
    "explanation": "Start at an end where the pressure is known. Follow the connected, stationary liquid to the point of interest. Each downward step adds the weight of a liquid column per unit area. Each upward step subtracts it. Pressure is continuous across each liquid interface when surface tension is negligible.",
    "formula": "Δp = γh (downward)",
    "relatedFormula": "γ = ρg",
    "variables": "γ is the unit weight of the liquid in the segment (kN/m³). The vertical height h is in metres. Each pressure change is in kPa.",
    "application": "Read an open U-tube by starting at atmospheric pressure, zero on the gauge scale. Change γ at every interface.",
    "scenario": "From an open surface, travel down 0.50 m through oil (γ = 8 kN/m³), then up 0.20 m through water (γ = 9.81 kN/m³) to tap A.",
    "steps": [
      "Start with zero gauge pressure at the open oil surface.",
      "Descending through oil adds 8 × 0.50 = 4.00 kPa at the interface.",
      "Ascending through water subtracts 9.81 × 0.20 = 1.962 kPa. The tap reads 2.038 kPa gauge."
    ],
    "pitfall": "Points at the same elevation have equal pressure only in the same connected static liquid under gravity. A different branch can contain another fluid.",
    "summary": "Sketch the path and write one signed pressure change per fluid.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          25,
          29
        ]
      },
      {
        "file": "SET B1 - Fluid Properties and Hydrostatic Force.pdf",
        "pages": [
          7,
          7
        ]
      }
    ],
    "checks": [
      {
        "id": "manometers-1",
        "prompt": "A tube segment slopes down 0.80 m along its axis but drops only 0.30 m vertically. Which height enters the pressure step?",
        "options": [
          "0.30 m",
          "0.80 m",
          "1.10 m"
        ],
        "answer": "0.30 m",
        "explanation": "Gravity acts vertically. The elevation change determines the pressure increment."
      },
      {
        "id": "manometers-2",
        "prompt": "Start at 5 kPa gauge and descend 0.4 m in oil of unit weight 8 kN/m³. What is the final reading?",
        "options": [
          "1.8 kPa",
          "8.2 kPa",
          "3.2 kPa"
        ],
        "answer": "8.2 kPa",
        "explanation": "The drop adds 8 × 0.4 = 3.2 kPa to the initial 5 kPa."
      },
      {
        "id": "manometers-3",
        "prompt": "An interface separates two stationary liquids. What changes when crossing it at the same elevation, ignoring surface tension?",
        "options": [
          "Pressure must jump to zero",
          "Both fluids must have the same density",
          "The pressure gradient can change"
        ],
        "answer": "The pressure gradient can change",
        "explanation": "Pressure matches at the interface. The rate of pressure change with depth depends on each liquid’s unit weight."
      }
    ]
  },
  {
    "id": "continuity",
    "title": "Follow the discharge",
    "path": "Water in pipes",
    "subject": "Hydraulics",
    "topic": "Conservation of mass",
    "prerequisites": [
      "manometers"
    ],
    "hook": "A contraction makes the water speed up. Does more water leave than enter?",
    "explanation": "At steady flow the mass in the pipe stays constant. For an incompressible liquid, equal volumes enter and leave an unbranched pipe each second. A smaller flow area therefore needs a higher average speed.",
    "formula": "Q = AV",
    "relatedFormula": "A₁V₁ = A₂V₂",
    "variables": "Q is volumetric discharge (m³/s), A is flow area (m²) and V is average speed (m/s). Circular area is πD²/4.",
    "application": "Find a missing branch discharge or section speed. If a tank is filling, include storage in the balance.",
    "scenario": "A pipe carrying 30 L/s narrows to 0.010 m². Find the average speed downstream.",
    "steps": [
      "Convert litres to cubic metres. Q = 30/1,000 = 0.030 m³/s.",
      "Steady incompressible flow through a single path keeps this discharge at the contraction.",
      "Solve V = Q/A = 0.030/0.010 = 3.0 m/s."
    ],
    "pitfall": "Halving a circular diameter reduces area to a quarter. Use the area ratio when comparing velocities.",
    "summary": "Balance flow before calculating pressure or energy.",
    "sources": [
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-1.pdf",
        "pages": [
          2,
          5
        ]
      },
      {
        "file": "SET B3 - Pipes and Open Channels.pdf",
        "pages": [
          2,
          2
        ]
      }
    ],
    "checks": [
      {
        "id": "continuity-1",
        "prompt": "A steady 24 L/s stream divides into two branches. One takes 9 L/s. What leaves through the other?",
        "options": [
          "33 L/s",
          "15 L/s",
          "12 L/s"
        ],
        "answer": "15 L/s",
        "explanation": "Conservation at the junction gives 24 − 9 = 15 L/s."
      },
      {
        "id": "continuity-2",
        "prompt": "At fixed discharge, a full circular pipe doubles in diameter. What happens to average speed?",
        "options": [
          "It halves",
          "It doubles",
          "It falls to one quarter"
        ],
        "answer": "It falls to one quarter",
        "explanation": "Area grows by a factor of four, so Q/A falls by the same factor."
      },
      {
        "id": "continuity-3",
        "prompt": "A tank receives 10 L/s and drains 6 L/s. Which quantity equals 4 L/s?",
        "options": [
          "The rate of storage increase",
          "The outflow speed",
          "The loss of pressure head"
        ],
        "answer": "The rate of storage increase",
        "explanation": "The difference between inflow and outflow accumulates as liquid volume."
      }
    ]
  },
  {
    "id": "bernoulli",
    "title": "Balance three forms of head",
    "path": "Water in pipes",
    "subject": "Hydraulics",
    "topic": "Energy along a streamline",
    "prerequisites": [
      "continuity"
    ],
    "hook": "Can pressure fall even when a pipe stays level and friction is negligible?",
    "explanation": "A flowing liquid carries mechanical energy through elevation, pressure and motion. Divide each energy term by the liquid weight and all three become lengths. With no machine work or losses, the sum stays constant along a streamline in steady incompressible flow.",
    "formula": "H = z + p/γ + V²/(2g)",
    "relatedFormula": "H₁ = H₂ (ideal flow)",
    "variables": "H and elevation z are in metres, p/γ is pressure head, and V²/(2g) is velocity head. Use one elevation datum and one pressure reference throughout.",
    "application": "Estimate pressure changes through a smooth contraction. Include pump, turbine or loss terms when those effects matter.",
    "scenario": "Water accelerates from 2 to 4 m/s in a level contraction. Upstream pressure head is 8 m. Estimate downstream pressure head, ignoring losses.",
    "steps": [
      "Cancel equal elevations. Write p₂/γ = p₁/γ + (V₁² − V₂²)/(2g).",
      "Velocity head increases by (16 − 4)/19.62 ≈ 0.612 m.",
      "Supply this increase from pressure head: 8 − 0.612 ≈ 7.388 m."
    ],
    "pitfall": "A larger speed does not by itself determine pressure when elevation, machine head or losses also change.",
    "summary": "Draw the two sections, select a datum and identify every head term.",
    "sources": [
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-1.pdf",
        "pages": [
          8,
          13
        ]
      },
      {
        "file": "SET B3 - Pipes and Open Channels.pdf",
        "pages": [
          2,
          2
        ]
      }
    ],
    "checks": [
      {
        "id": "bernoulli-1",
        "prompt": "At a large open reservoir surface, which pair of terms can usually be taken as zero on the gauge scale?",
        "options": [
          "Elevation and atmospheric absolute pressure",
          "Unit weight and elevation",
          "Pressure head and velocity head"
        ],
        "answer": "Pressure head and velocity head",
        "explanation": "Air sets the gauge pressure to zero. A large area makes the surface speed negligible."
      },
      {
        "id": "bernoulli-2",
        "prompt": "Pressure head is 5 m, elevation is 3 m and velocity head is 0.5 m. Find total head.",
        "options": [
          "8.5 m",
          "7.5 m",
          "2.5 m"
        ],
        "answer": "8.5 m",
        "explanation": "Sum the three terms, all expressed as lengths above a common datum."
      },
      {
        "id": "bernoulli-3",
        "prompt": "In ideal constant-diameter pipe flow the outlet is 2 m higher. How does pressure head change?",
        "options": [
          "It increases by 2 m",
          "It decreases by 2 m",
          "It stays fixed"
        ],
        "answer": "It decreases by 2 m",
        "explanation": "Equal velocities cancel. Raising elevation by 2 m uses 2 m of pressure head."
      }
    ]
  },
  {
    "id": "pipe-losses",
    "title": "Account for pipe and fitting losses",
    "path": "Water in pipes",
    "subject": "Hydraulics",
    "topic": "Pipe friction and fittings",
    "prerequisites": [
      "bernoulli"
    ],
    "hook": "Two pressure taps sit at the same elevation in a pipe of constant diameter. Why can the downstream tap read lower?",
    "explanation": "Wall friction and fittings dissipate mechanical energy. The energy balance includes that lost head downstream of the upstream total head. Wall loss accumulates along a pipe. Fittings add local losses based on the appropriate reference speed.",
    "formula": "h𝒻 = f (L/D) V²/(2g)",
    "relatedFormula": "hₘ = K V²/(2g)",
    "variables": "f is the Darcy friction factor. K is a fitting loss coefficient. Both are dimensionless. L and D are length and inside diameter in m. Head losses are in m.",
    "application": "Use a supplied Darcy factor and add the fitting losses. For a level constant-diameter pipe with no pump or turbine, the pressure-head drop equals total loss.",
    "scenario": "Water flows at 2 m/s along 25 m of 0.10 m diameter pipe. Use f = 0.020 and one fitting with K = 1.",
    "steps": [
      "Velocity head = 2²/19.62 ≈ 0.204 m.",
      "The straight length contributes a coefficient of 0.020 × 25/0.10 = 5. Add 1 for the fitting.",
      "Total loss = (5 + 1) × 4/19.62 ≈ 1.223 m."
    ],
    "pitfall": "Combine coefficients directly only when they use the same reference velocity. A fitting called a minor loss can still dominate a short pipe.",
    "summary": "Calculate section velocities first, then subtract the total loss from upstream head.",
    "sources": [
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-2.pdf",
        "pages": [
          2,
          3
        ]
      },
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-2.pdf",
        "pages": [
          20,
          21
        ]
      }
    ],
    "checks": [
      {
        "id": "pipe-losses-1",
        "prompt": "A test line carries 0.020 m³/s through a flow area of 0.010 m². Which relation gives the speed needed for the loss calculation?",
        "options": [
          "Continuity, V = Q/A",
          "Hydrostatics, p = γh",
          "Fitting loss, hₘ = KV²/(2g)"
        ],
        "answer": "Continuity, V = Q/A",
        "explanation": "Discharge divided by area gives 2 m/s. Pressure and losses can then be evaluated using this speed."
      },
      {
        "id": "pipe-losses-2",
        "prompt": "On that level constant-area line, open water piezometers read 3.2 m and 2.0 m above their taps. What is the pressure difference? Use γ = 9.81 kN/m³.",
        "options": [
          "1.2 kPa",
          "11.772 kPa",
          "51.012 kPa"
        ],
        "answer": "11.772 kPa",
        "explanation": "Each stationary water column indicates local gauge pressure head. Subtract the readings and multiply 1.2 m by 9.81 kN/m³."
      },
      {
        "id": "pipe-losses-3",
        "prompt": "The total loss measured between those taps is 1.2 m. For f = 0.02, L/D = 200 and V = 2 m/s, how much loss remains for fittings?",
        "options": [
          "About 0.815 m",
          "About 2.015 m",
          "About 0.385 m"
        ],
        "answer": "About 0.385 m",
        "explanation": "Darcy–Weisbach gives 0.02 × 200 × 4/19.62 ≈ 0.815 m. Subtract it from 1.2 m."
      },
      {
        "id": "pipe-losses-4",
        "prompt": "A pipe has equal inlet and outlet speeds and a head loss of 1.2 m. The outlet tap is 0.5 m above the inlet. What pressure-head drop is needed with no pump?",
        "options": [
          "1.7 m",
          "0.7 m",
          "1.2 m"
        ],
        "answer": "1.7 m",
        "explanation": "The energy balance assigns 0.5 m to the elevation rise and 1.2 m to dissipation. Equal velocity heads cancel."
      }
    ]
  }
]);

