lessons.push(...[
  {
    "id": "wall-movement",
    "title": "Choose the earth-pressure state",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Lateral earth pressure",
    "prerequisites": [
      "effective-stress",
      "drained-shear"
    ],
    "hook": "A braced basement and a yielding wall hold back the same sand. Should they have the same pressure diagram?",
    "explanation": "A laterally restrained soil mass remains at rest. As a wall moves away from the backfill, lateral stress falls toward the active limit. Movement into the backfill increases stress toward the passive limit. Each coefficient relates effective lateral stress to effective vertical stress.",
    "formula": "σ′h = Kσ′v",
    "relatedFormula": "Ka = (1 − sin φ′)/(1 + sin φ′),   Kp = 1/Ka",
    "variables": "σ′h and σ′v are effective stresses in kPa. K is dimensionless. φ′ is the effective friction angle in degrees. For normally consolidated soil, the at-rest estimate is K₀ ≈ 1 − sin φ′.",
    "application": "Use these Rankine limiting coefficients for a smooth vertical wall, level ground and cohesionless soil when the required movement can occur.",
    "scenario": "At one point in normally consolidated dry sand, σ′v = 90 kPa and φ′ = 30°. Compare at-rest and active pressures.",
    "steps": [
      "sin 30° = 0.50, so K₀ ≈ 0.50 and Ka = 0.50/1.50 = 1/3.",
      "At rest, the lateral pressure is 0.50 × 90 = 45 kPa.",
      "After sufficient outward movement, the active limit is (1/3) × 90 = 30 kPa."
    ],
    "pitfall": "Full passive resistance needs substantial movement. A fixed wall can remain near the at-rest state.",
    "summary": "Identify possible wall movement before selecting K.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 6).pdf",
        "pages": [
          2,
          4
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          4,
          4
        ]
      }
    ],
    "checks": [
      {
        "id": "wall-movement-1",
        "prompt": "A retaining wall is pushed into the soil it supports. Which limiting state does this movement mobilize?",
        "options": [
          "Passive",
          "Active",
          "At rest"
        ],
        "answer": "Passive",
        "explanation": "Inward wall motion compresses the backfill horizontally and raises its lateral resistance."
      },
      {
        "id": "wall-movement-2",
        "prompt": "For level dry sand with φ′ = 30°, what passive lateral pressure corresponds to σ′v = 50 kPa?",
        "options": [
          "25 kPa",
          "150 kPa",
          "16.7 kPa"
        ],
        "answer": "150 kPa",
        "explanation": "The passive coefficient is the reciprocal of 1/3, so σ′h = 3 × 50 kPa."
      }
    ]
  },
  {
    "id": "wall-thrust",
    "title": "Turn a pressure diagram into wall thrust",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Retaining wall forces",
    "prerequisites": [
      "wall-movement"
    ],
    "hook": "Why does crest surcharge move the thrust higher on a wall?",
    "explanation": "A constant surface load adds a rectangle to the lateral pressure diagram. Soil self-weight produces a triangle. The rectangle acts at midheight and the triangle acts one-third of the height above its wide end. Take moments about the base to locate the resultant.",
    "formula": "P = ½KaγH² + KaqH",
    "relatedFormula": "y = Σ(Pᵢyᵢ)/ΣPᵢ",
    "variables": "P is thrust in kN per metre length of wall. H and y are metres. γ is soil unit weight in kN/m³. q is uniform surcharge in kPa.",
    "application": "Use a horizontal backfill, uniform dry cohesionless soil, a smooth vertical yielding wall, and unit length into the page.",
    "scenario": "A 3 m wall supports dry sand of γ = 18 kN/m³ under q = 12 kPa. Take Ka = 1/3.",
    "steps": [
      "The soil triangle has base pressure 18 kPa. Its area gives 27 kN/m at 1 m above the base.",
      "The surcharge rectangle is 4 kPa × 3 m = 12 kN/m at 1.5 m.",
      "Total thrust is 39 kN/m. The moment is 27 × 1 + 12 × 1.5 = 45 kN·m/m, so y = 45/39 = 1.154 m."
    ],
    "pitfall": "Using H/3 for the combined force ignores the rectangle's longer moment arm.",
    "summary": "Integrate pressure for thrust, then take a weighted average of lever arms.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 6).pdf",
        "pages": [
          5,
          8
        ]
      },
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 6).pdf",
        "pages": [
          13,
          13
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          10,
          12
        ]
      }
    ],
    "checks": [
      {
        "id": "wall-thrust-1",
        "prompt": "Only the wall height doubles. How does the thrust contribution from an unchanged uniform surcharge change?",
        "options": [
          "It quadruples",
          "It doubles",
          "It remains fixed"
        ],
        "answer": "It doubles",
        "explanation": "The surcharge pressure Kaq stays constant along the height. Its rectangular area doubles."
      },
      {
        "id": "wall-thrust-2",
        "prompt": "Two force components per metre of wall are 20 kN at 1 m and 10 kN at 2.5 m above the base. Find the resultant height.",
        "options": [
          "1.75 m",
          "3.50 m",
          "1.50 m"
        ],
        "answer": "1.50 m",
        "explanation": "The moment about the base is 45 kN·m and the total force is 30 kN. Divide moment by force."
      }
    ]
  },
  {
    "id": "wet-backfill",
    "title": "Separate soil thrust from water thrust",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Water and layered backfill",
    "prerequisites": [
      "wall-thrust"
    ],
    "hook": "The water table rises against one face of a wall. Which part of the added pressure passes through the grains?",
    "explanation": "Water acts in every direction. For cohesionless soil, apply the earth-pressure coefficient to the effective overburden and add pore pressure separately. Break the diagram at the water table and at each soil boundary. At a boundary the vertical effective stress is continuous, while a new lateral coefficient can cause a jump.",
    "formula": "σh = K(σ′v + q) + u",
    "relatedFormula": "u = γwhw",
    "variables": "Here σ′v excludes surface surcharge q. All stresses are kPa. hw is depth in metres below the water table. Hydrostatic γw is in kN/m³.",
    "application": "Use for drained grain strength and hydrostatic groundwater. Subtract pressure on the opposite face when computing net wall load.",
    "scenario": "A 4 m wall has a water table 2 m below the surface. Above it γ = 18 kN/m³. Below it γsat = 20 kN/m³. Use γw = 10 kN/m³, Ka = 1/3, and zero surcharge.",
    "steps": [
      "At the table, σ′v = 36 kPa, giving 12 kPa lateral soil pressure and zero gauge water pressure.",
      "At the base, σ′v = 36 + 2(20 − 10) = 56 kPa and u = 20 kPa. Total lateral pressure is 38.67 kPa.",
      "Integrate the two straight segments. The upper triangle contributes 12 kN/m. The lower trapezoid contributes 50.67 kN/m. Total thrust is 62.67 kN/m."
    ],
    "pitfall": "A drain or a water level on the exposed side changes the assumed water-pressure diagram.",
    "summary": "Compute effective stress layer by layer. Add hydraulic pressure once.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 6).pdf",
        "pages": [
          5,
          8
        ]
      },
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 6).pdf",
        "pages": [
          12,
          14
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          10,
          12
        ]
      }
    ],
    "checks": [
      {
        "id": "wet-backfill-1",
        "prompt": "The water table is at the ground surface. How much hydrostatic pressure acts at 3 m depth if γw = 9.81 kN/m³?",
        "options": [
          "9.81 kPa",
          "3.00 kPa",
          "29.43 kPa"
        ],
        "answer": "29.43 kPa",
        "explanation": "The water contribution is γwhw = 9.81 × 3. Earth-pressure coefficients apply to the effective soil stress."
      },
      {
        "id": "wet-backfill-2",
        "prompt": "At a soil interface σ′v = 60 kPa and u = 10 kPa. The lower layer has Ka = 0.4. What is σh just below the interface?",
        "options": [
          "34 kPa",
          "28 kPa",
          "24 kPa"
        ],
        "answer": "34 kPa",
        "explanation": "Compute 0.4 × 60 + 10. Multiplying the total vertical stress by Ka would also scale the pore pressure."
      }
    ]
  },
  {
    "id": "nonlevel-walls",
    "title": "Check wall geometry and tension cracks",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Limits of earth-pressure models",
    "prerequisites": [
      "wall-movement"
    ],
    "hook": "When does the simple triangular pressure diagram need a different starting point?",
    "explanation": "Sloping ground changes the direction and magnitude of the earth thrust. With the sloping-backfill Rankine solution for cohesionless soil, the resultant is parallel to the ground surface. Coulomb wedge analysis accounts for wall inclination, wall friction and backfill slope using its own angle definitions. Cohesion introduces another change: a shallow active zone can lose soil-wall contact.",
    "formula": "PH = P cos β",
    "relatedFormula": "zcr = 2c′/(γ√Ka)",
    "variables": "PH and P are force per metre of wall; β is backfill slope from horizontal. zcr is theoretical tension-crack depth (m) for level, dry c′–φ′ backfill with no surcharge, γ in kN/m³ and c′ in kPa.",
    "application": "Resolve an inclined resultant into components. Use the separate level-backfill expression for a crack-depth exercise with the specified assumptions.",
    "scenario": "A level dry c′–φ′ material has γ = 20 kN/m³, c′ = 6 kPa and Ka = 0.36. Locate the zero-pressure depth.",
    "steps": [
      "The active lateral pressure is Kaγz − 2c′√Ka.",
      "Set it equal to zero and solve zcr = 2c′/(γ√Ka).",
      "Insert √0.36 = 0.60. The zero-pressure depth is 12/(20 × 0.60) = 1.00 m."
    ],
    "pitfall": "Soil can separate from a wall in a predicted tensile zone. If a crack fills with water, include the water load over the wetted height.",
    "summary": "State the geometry and contact assumptions before choosing coefficients or resolving the thrust.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 6).pdf",
        "pages": [
          3,
          5
        ]
      },
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 6).pdf",
        "pages": [
          9,
          12
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          4,
          4
        ]
      }
    ],
    "checks": [
      {
        "id": "nonlevel-walls-1",
        "prompt": "An inclined thrust of 100 kN/m acts 20° below horizontal. Find its horizontal component.",
        "options": [
          "93.97 kN/m",
          "34.20 kN/m",
          "106.42 kN/m"
        ],
        "answer": "93.97 kN/m",
        "explanation": "The horizontal component is 100 cos 20°. The sine gives the vertical component."
      },
      {
        "id": "nonlevel-walls-2",
        "prompt": "Which input is needed when introducing soil-wall friction into a Coulomb analysis?",
        "options": [
          "The void ratio alone",
          "The interface friction angle",
          "The area of the wall face alone"
        ],
        "answer": "The interface friction angle",
        "explanation": "Wall friction changes the direction of the reaction used in the wedge force balance."
      }
    ]
  },
  {
    "id": "bearing-factors",
    "title": "Read the footing failure model",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Bearing capacity",
    "prerequisites": [
      "effective-stress",
      "drained-shear"
    ],
    "hook": "Which parts of the ground provide resistance when a long strip footing is loaded?",
    "explanation": "Terzaghi's strip equation adds cohesion, confinement at footing level and the weight of the failure zone. General shear produces a developed failure mechanism. Local shear mobilizes less resistance and uses reduced parameters. Punching in very weak ground requires separate treatment. A shallow footing and a deep pile transfer loads differently.",
    "formula": "qu = c′Nc + q′Nq + ½γBNγ",
    "relatedFormula": "qnet,u = qu − q′",
    "variables": "qu is gross ultimate bearing pressure (kPa). c′ is effective cohesion (kPa), q′ is effective overburden at the base (kPa), B is width (m) and γ is representative unit weight below the base (kN/m³). N factors are dimensionless.",
    "application": "Use for a centrally and vertically loaded shallow strip on level homogeneous ground with compatible strength conditions. In Terzaghi's square expression, the cohesion and weight multipliers become 1.3 and 0.4. The circular expression uses 1.3 and 0.3.",
    "scenario": "A 2 m strip bears on dry sand of γ = 18 kN/m³ and φ′ = 30°. Let c′ = 0 and q′ = 18 kPa. From the general-shear table, Nq = 22.46 and Nγ = 19.13.",
    "steps": [
      "The cohesion contribution vanishes.",
      "The surcharge contribution is 18 × 22.46 = 404.28 kPa. The weight term is 0.5 × 18 × 2 × 19.13 = 344.34 kPa.",
      "The gross ultimate pressure is 748.62 kPa. The net ultimate pressure is 748.62 − 18 = 730.62 kPa."
    ],
    "pitfall": "Local-shear exercises using the tabulated reduced factors also use the associated reduced cohesion. Match every factor to the chosen model and angle.",
    "summary": "Choose footing shape, stress convention and failure mode before reading the factor row.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          16,
          19
        ]
      },
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          21,
          22
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          2,
          3
        ]
      }
    ],
    "checks": [
      {
        "id": "bearing-factors-1",
        "prompt": "A strip footing has qu = 420 kPa and effective overburden q′ = 30 kPa. Find its net ultimate bearing pressure.",
        "options": [
          "450 kPa",
          "390 kPa",
          "14 kPa"
        ],
        "answer": "390 kPa",
        "explanation": "Net ultimate is the gross ultimate increment above the initial effective overburden: 420 − 30."
      },
      {
        "id": "bearing-factors-2",
        "prompt": "A problem specifies local shear at φ = 30° and provides N′q = 8.31. For q′ = 10 kPa, find the surcharge term in that model.",
        "options": [
          "224.6 kPa",
          "8.31 kPa",
          "83.1 kPa"
        ],
        "answer": "83.1 kPa",
        "explanation": "Use the local-shear row supplied in the question: 10 × 8.31. The general-shear row at 30° has a different factor."
      }
    ]
  },
  {
    "id": "footing-water",
    "title": "Adjust capacity for groundwater",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Footing width and groundwater",
    "prerequisites": [
      "bearing-factors"
    ],
    "hook": "Can a water table below the footing affect the weight term while leaving the base surcharge unchanged?",
    "explanation": "Treat the soil above the footing and the soil within one width below it as separate zones. If the water table cuts the upper zone, sum effective unit weight over each overburden layer. If it lies within the lower zone, interpolate the representative unit weight for the weight term.",
    "formula": "γ′ = γsat − γw",
    "relatedFormula": "γeff = γ′ + (d/B)(γmoist − γ′)",
    "variables": "γeff is the representative unit weight below the base, in kN/m³. d is the water-table depth below the base, and B is the footing width, both in m. The interpolation applies for 0 ≤ d ≤ B.",
    "application": "Use this textbook groundwater approximation with drained effective-stress parameters. A table at or above the base uses submerged unit weight below the footing; at d ≥ B use the moist value for this approximation.",
    "scenario": "A 2 m wide footing has its base 1 m below grade. The water table is 0.50 m below the base. Use γmoist = 18, γsat = 20 and γw = 10 kN/m³.",
    "steps": [
      "The soil above the base is above the water table, giving effective surcharge q′ = 18 × 1 = 18 kPa.",
      "Submerged unit weight is 20 − 10 = 10 kN/m³.",
      "d/B = 0.25, so γeff = 10 + 0.25(18 − 10) = 12 kN/m³."
    ],
    "pitfall": "Measure d from footing level. If the table rises above the base, calculate surcharge from the actual soil layers.",
    "summary": "Check where the water surface cuts each zone before selecting either unit weight.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          20,
          23
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          7,
          9
        ]
      }
    ],
    "checks": [
      {
        "id": "footing-water-1",
        "prompt": "A footing base is 2 m below grade, with water 1 m below grade. Use γmoist = 18 and γ′ = 10 kN/m³. Find q′ at the base.",
        "options": [
          "36 kPa",
          "20 kPa",
          "28 kPa"
        ],
        "answer": "28 kPa",
        "explanation": "The first metre contributes 18 kPa and the submerged metre contributes 10 kPa."
      },
      {
        "id": "footing-water-2",
        "prompt": "A water table lies a distance d below a footing of width B. Unit weight is interpolated linearly from submerged at d = 0 to moist at d = B. Which d gives equal weighting?",
        "options": [
          "d = B/2",
          "d = 2B",
          "d = 0"
        ],
        "answer": "d = B/2",
        "explanation": "At half a width below the base, d/B = 0.5 in the interpolation formula."
      }
    ]
  },
  {
    "id": "footing-width",
    "title": "Keep load and bearing pressure on the same basis",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Allowable pressure and width",
    "prerequisites": [
      "footing-water"
    ],
    "hook": "Does a safety factor apply to the whole ultimate pressure or to the increment above overburden?",
    "explanation": "Some exercises divide gross ultimate pressure by a stated gross safety factor. Others apply the factor to the net ultimate increment and then add back the overburden. Follow the definition in the question. Compare gross applied and gross allowable pressures, or compare the corresponding net values.",
    "formula": "qnet,allow = (qu − q′)/FS",
    "relatedFormula": "qgross,allow = q′ + qnet,allow",
    "variables": "qu and q′ are gross ultimate and initial effective overburden pressures in kPa. FS is dimensionless. A strip wall load w in kN/m gives average gross pressure w/B in kPa when w includes all applied base loads.",
    "application": "Size a strip footing when a compatible allowable pressure is specified. If the capacity equation itself contains B, solve the demand and capacity equations together. Evaluate settlement separately.",
    "scenario": "A strip-footing exercise gives qu = 330 kPa and q′ = 30 kPa, and applies FS = 3 to net ultimate. A gross vertical line load of 260 kN/m reaches the base.",
    "steps": [
      "Net allowable pressure is (330 − 30)/3 = 100 kPa.",
      "Gross allowable pressure is 30 + 100 = 130 kPa.",
      "For this specified allowable pressure, B = 260/130 = 2.00 m. Check that 260/2 = 130 kPa."
    ],
    "pitfall": "Using qu/FS gives a different gross allowable value. State whether the stated factor applies to gross or net capacity.",
    "summary": "Pressure times loaded area gives load. Use a one-metre strip when the given load is per metre.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          17,
          19
        ]
      },
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          21,
          25
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          2,
          3
        ]
      }
    ],
    "checks": [
      {
        "id": "footing-width-1",
        "prompt": "With qu = 330 kPa, a different exercise explicitly applies FS = 3 to gross ultimate. What gross allowable pressure follows?",
        "options": [
          "110 kPa",
          "130 kPa",
          "100 kPa"
        ],
        "answer": "110 kPa",
        "explanation": "For the specified gross convention, divide 330 by 3 directly."
      },
      {
        "id": "footing-width-2",
        "prompt": "Which footing area carries a centered total load of 600 kN at a specified gross allowable pressure of 150 kPa?",
        "options": [
          "0.25 m²",
          "4 m²",
          "90 m²"
        ],
        "answer": "4 m²",
        "explanation": "Gross load divided by gross allowable pressure gives the required area: 600/150 = 4 m²."
      }
    ]
  }
]);
lessons.push(...[
  {
    "id": "stress-spread",
    "title": "Estimate the load reaching a clay layer",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Stress increase below a footing",
    "prerequisites": [
      "bearing-factors"
    ],
    "hook": "Which pressure increment belongs in a settlement calculation several metres below a footing?",
    "explanation": "The 2 vertical to 1 horizontal method spreads the additional foundation load over a rectangle that widens with depth. At depth z, each edge extends z/2 horizontally. Use the resulting average stress increment as a simplified estimate in the loaded zone.",
    "formula": "Δσz ≈ Q / [(B + z)(L + z)]",
    "relatedFormula": "Q = qnet BL",
    "variables": "Q is additional vertical load in kN, qnet is net added pressure in kPa, and B, L and depth z below footing level are metres. The increment Δσz is in kPa.",
    "application": "Estimate the representative increment at a layer midpoint. For a thick layer with appreciable stress variation, calculate increments for thinner sublayers.",
    "scenario": "A 2 m by 3 m foundation applies an additional 600 kN. Estimate the stress increment 2 m below the base.",
    "steps": [
      "At the base the net increment is 600/(2 × 3) = 100 kPa.",
      "At z = 2 m the spread dimensions become 4 m by 5 m.",
      "Δσz ≈ 600/20 = 30 kPa. Use that increment together with the initial effective stress at that depth."
    ],
    "pitfall": "The widening is z/2 on each side. Adding 2z to each full dimension doubles the assumed spread.",
    "summary": "A deeper layer receives a smaller estimated increment from the same localized load.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          4,
          5
        ]
      },
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          11,
          11
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          5,
          5
        ]
      }
    ],
    "checks": [
      {
        "id": "stress-spread-1",
        "prompt": "A 3 m by 3 m footing applies 720 kN of extra load. Using 2V:1H spreading, find the approximate increment at z = 3 m.",
        "options": [
          "20 kPa",
          "80 kPa",
          "6.67 kPa"
        ],
        "answer": "20 kPa",
        "explanation": "At depth the loaded rectangle is 6 m by 6 m. The estimate is 720/36 = 20 kPa."
      },
      {
        "id": "stress-spread-2",
        "prompt": "The clay layer extends 2–6 m below the footing. Which z represents its midpoint?",
        "options": [
          "2 m",
          "4 m",
          "6 m"
        ],
        "answer": "4 m",
        "explanation": "Take the mean of the top and bottom depths relative to the footing base."
      }
    ]
  },
  {
    "id": "clay-history",
    "title": "Follow the clay’s stress history",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Primary consolidation",
    "prerequisites": [
      "stress-spread"
    ],
    "hook": "When a stress increment crosses the largest past pressure, which part follows the steeper compression line?",
    "explanation": "Under sustained loading of saturated clay, excess pore water pressure dissipates and effective stress rises. Recompression below prior maximum effective stress follows the flatter slope Cr (also labelled Cs). Loading beyond that maximum follows the virgin slope Cc. On an e–log₁₀σ′ plot, calculate each void-ratio decrease from its own stress ratio.",
    "formula": "Sc = H₀ Δe / (1 + e₀)",
    "relatedFormula": "OCR = σ′p / σ′₀",
    "variables": "H₀ is initial layer thickness, e₀ the initial void ratio, and Δe the positive decrease in void ratio. σ′₀, σ′p and σ′f are initial, preconsolidation and final effective stresses in common units. Each segment contributes Δe = index × log₁₀(end stress / start stress).",
    "application": "Use the full Cc segment for loading a normally consolidated layer. For an overconsolidated layer ending below σ′p use Cr throughout. Split at σ′p when the final pressure exceeds it.",
    "scenario": "A 3 m layer has e₀ = 0.80, Cr = 0.06, Cc = 0.30 and initial σ′₀ = 100 kPa. Preconsolidation stress is 150 kPa. The added load raises σ′f to 225 kPa.",
    "steps": [
      "OCR = 150/100 = 1.5. The path crosses 150 kPa.",
      "Recompression consumes 0.06 log₁₀(150/100) and virgin compression adds 0.30 log₁₀(225/150). Total Δe ≈ 0.06339.",
      "Sc = 3 × 0.06339/1.80 ≈ 0.10565 m, or 105.65 mm."
    ],
    "pitfall": "Apply the logarithm to a dimensionless stress ratio. Use measured or supplied compression indices and reconstruct the stress path before substituting.",
    "summary": "The final load can span two slopes even when the clay starts overconsolidated.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          2,
          3
        ]
      },
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          6,
          12
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          5,
          5
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          13,
          14
        ]
      }
    ],
    "checks": [
      {
        "id": "clay-history-1",
        "prompt": "An overconsolidated clay starts at 80 kPa, has σ′p = 140 kPa and ends at 120 kPa. Which index applies to the whole increment?",
        "options": [
          "Virgin compression index Cc",
          "Recompression index Cr",
          "Secondary index Cα"
        ],
        "answer": "Recompression index Cr",
        "explanation": "The final stress remains within the previously experienced stress range."
      },
      {
        "id": "clay-history-2",
        "prompt": "A 2 m layer starts at e₀ = 1.0 and undergoes a positive void-ratio decrease of 0.04. How much primary settlement follows?",
        "options": [
          "80 mm",
          "20 mm",
          "40 mm"
        ],
        "answer": "40 mm",
        "explanation": "The strain is 0.04/(1 + 1.0) = 0.02. Multiplying by 2 m gives 0.04 m."
      }
    ]
  },
  {
    "id": "drainage-time",
    "title": "Estimate when primary settlement develops",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Time rate of consolidation",
    "prerequisites": [
      "clay-history"
    ],
    "hook": "Two clay layers have the same ultimate settlement. Why can one take four times as long to reach half of it?",
    "explanation": "Water must travel to a drainage boundary before the excess pore pressure dissipates. The characteristic distance is the longest vertical path to a freely draining face. For a uniform layer draining through both faces that distance is half the thickness. Time grows with the square of this distance.",
    "formula": "t = Tv Hdr² / cv",
    "relatedFormula": "S(t) = U Sc",
    "variables": "Tv is the dimensionless time factor for a chosen average degree U (fraction). Hdr is drainage path length and cv is coefficient of consolidation in length²/time. Sc is final primary settlement.",
    "application": "Use the one-dimensional step-loading model and a Tv appropriate to the initial pore-pressure profile. For a uniform initial excess pressure, Tv ≈ 0.197 at U = 0.50.",
    "scenario": "A 4 m clay layer drains from both faces. cv = 0.04 m²/day. Use Tv = 0.197 at 50% consolidation and Sc = 80 mm.",
    "steps": [
      "Both faces drain, so Hdr = 4/2 = 2 m.",
      "t = 0.197 × 2²/0.04 = 19.7 days.",
      "At that time, the primary settlement is 0.50 × 80 = 40 mm."
    ],
    "pitfall": "Use consistent length and time units. The fraction U multiplies the primary component alone.",
    "summary": "Changing the drainage boundary changes the rate, even with identical final primary settlement.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          13,
          15
        ]
      },
      {
        "file": "SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf",
        "pages": [
          5,
          5
        ]
      }
    ],
    "checks": [
      {
        "id": "drainage-time-1",
        "prompt": "The lower boundary becomes impermeable while the top stays freely draining. For the same homogeneous layer, how does time to a fixed U change?",
        "options": [
          "It doubles",
          "It stays unchanged",
          "It becomes four times as long"
        ],
        "answer": "It becomes four times as long",
        "explanation": "The longest drainage path doubles. Time for the same Tv scales with its square."
      },
      {
        "id": "drainage-time-2",
        "prompt": "A consolidation test has Hdr = 0.01 m, t = 100 s and Tv = 0.20. Find cv.",
        "options": [
          "2 × 10⁻⁷ m²/s",
          "2 × 10⁻⁵ m²/s",
          "5 × 10⁶ m²/s"
        ],
        "answer": "2 × 10⁻⁷ m²/s",
        "explanation": "Rearrange cv = Tv Hdr²/t. Substitution gives 0.20 × 0.0001/100 m²/s."
      }
    ]
  },
  {
    "id": "settlement-components",
    "title": "Add settlement on a common timeline",
    "path": "Foundations",
    "subject": "Foundation engineering",
    "topic": "Immediate and secondary settlement",
    "prerequisites": [
      "clay-history",
      "drainage-time"
    ],
    "hook": "A footing moves promptly when loaded, then continues settling after excess pore pressure has mostly dissipated. How do the components fit together?",
    "explanation": "Immediate deformation accompanies application of the load. Primary consolidation accumulates as excess pore pressure dissipates. For this simplified calculation, start the secondary or creep interval at the end of primary consolidation. Compare total settlement at the same observation time.",
    "formula": "Stotal = Si + Sc + Ss",
    "relatedFormula": "Ss = Hₚ Cα log₁₀(t₂/t₁) / (1 + eₚ)",
    "variables": "Hₚ and eₚ are layer thickness and void ratio at the start of the secondary interval. Cα is the void-ratio decrease per tenfold time increase. t₁ and t₂ are positive ages from the same loading event, in identical units.",
    "application": "Use an observed or independently estimated immediate component, the relevant primary component, and creep over the requested interval. The secondary formula assumes a roughly straight e–log-time segment.",
    "scenario": "End of primary occurs at age 1 year. At that time Hₚ = 2.4 m, eₚ = 0.60, and Cα = 0.012. Immediate settlement is 8 mm and completed primary settlement is 45 mm. Estimate total settlement at age 10 years.",
    "steps": [
      "The interval covers one decimal log cycle: log₁₀(10/1) = 1.",
      "Creep settlement is 2.4 × 0.012/1.60 = 0.018 m, or 18 mm.",
      "At year 10, add 8 + 45 + 18 = 71 mm."
    ],
    "pitfall": "Using t₂ − t₁ inside the logarithm changes the model and gives a quantity with time units.",
    "summary": "Keep each component tied to its mechanism and observation time.",
    "sources": [
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          2,
          4
        ]
      },
      {
        "file": "PRISM REVIEW (SOIL MECH - PART 7).pdf",
        "pages": [
          12,
          12
        ]
      }
    ],
    "checks": [
      {
        "id": "settlement-components-1",
        "prompt": "Two creep intervals run from year 1 to 2 and year 2 to 4. With the same secondary strain index and reference thickness, how do their estimated settlements compare?",
        "options": [
          "They are equal",
          "The second is twice as large",
          "The first is twice as large"
        ],
        "answer": "They are equal",
        "explanation": "Both intervals have time ratio 2. The logarithmic model gives equal strain increments for equal time ratios."
      },
      {
        "id": "settlement-components-2",
        "prompt": "Immediate settlement is 6 mm, final primary settlement is 50 mm and U = 0.40. Ignore creep. How much total settlement has occurred?",
        "options": [
          "56 mm",
          "26 mm",
          "20 mm"
        ],
        "answer": "26 mm",
        "explanation": "Add immediate settlement to the current primary component: 6 + 0.40 × 50 = 26 mm."
      }
    ]
  }
]);


