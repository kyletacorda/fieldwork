lessons.push(...[
  {
    "id": "flow-regime",
    "title": "When viscosity controls pipe friction",
    "path": "Hydraulic systems",
    "subject": "Hydraulics",
    "topic": "Flow regime",
    "prerequisites": [
      "pipe-losses"
    ],
    "hook": "Two liquids travel through the same pipe at the same speed. Why can their friction factors differ?",
    "explanation": "Compare inertia with viscous resistance using the Reynolds number. In fully developed laminar flow of a Newtonian liquid in a circular pipe, the Darcy friction factor follows directly. For turbulent flow the Reynolds number and relative wall roughness enter the resistance calculation.",
    "formula": "Re = VD/ν",
    "relatedFormula": "fᴅ = 64/Re (laminar)",
    "variables": "V is mean speed in m/s, D is inside diameter in m, ν is kinematic viscosity in m²/s. Both Re and fᴅ are dimensionless.",
    "application": "Check the regime before choosing a friction law. The review notes use Re below 2,000 for laminar flow and above 4,000 for turbulent flow. Near transition, flow conditions matter.",
    "scenario": "Oil with ν = 0.0001 m²/s flows at 1 m/s in a 0.05 m circular pipe.",
    "steps": [
      "Multiply velocity by diameter: 1 × 0.05 = 0.05 m²/s.",
      "Divide by viscosity: Re = 0.05/0.0001 = 500. The flow is laminar.",
      "Use the Darcy factor: 64/500 = 0.128."
    ],
    "pitfall": "The Darcy factor is four times the Fanning factor. Check which convention appears in the loss equation.",
    "summary": "Determine the flow regime before selecting a friction factor.",
    "sources": [
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-1.pdf",
        "pages": [
          2,
          7
        ]
      },
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-2.pdf",
        "pages": [
          2,
          8
        ]
      }
    ],
    "checks": [
      {
        "id": "flow-regime-1",
        "prompt": "If oil viscosity doubles at fixed speed and diameter, how does Re change?",
        "options": [
          "It doubles",
          "It halves",
          "It stays fixed"
        ],
        "answer": "It halves",
        "explanation": "Viscosity appears in the denominator. A larger viscosity makes inertia less important."
      },
      {
        "id": "flow-regime-2",
        "prompt": "Which Darcy factor corresponds to fully developed laminar circular-pipe flow at Re = 800?",
        "options": [
          "0.020",
          "12.5",
          "0.080"
        ],
        "answer": "0.080",
        "explanation": "64/800 = 0.080. Using 16/Re would return the Fanning factor."
      }
    ]
  },
  {
    "id": "siphon",
    "title": "Pressure at a siphon summit",
    "path": "Hydraulic systems",
    "subject": "Hydraulics",
    "topic": "Energy and pressure limits",
    "prerequisites": [
      "bernoulli"
    ],
    "hook": "Water flows over a summit higher than the reservoir surface. Where does the pressure drop appear in the energy balance?",
    "explanation": "At an open reservoir the pressure is atmospheric and the surface speed is usually negligible. At the pipe summit, elevation and velocity head have increased. The summit pressure head drops enough to supply both increases and the intervening losses.",
    "formula": "pₛ/γ = z₀ − zₛ − Vₛ²/(2g) − hᴸ",
    "relatedFormula": "pₐᵦₛ = pₐₜₘ + pᵍ",
    "variables": "pₛ is gauge pressure at the summit, γ is liquid unit weight, z is elevation, Vₛ is local speed and hᴸ is loss from the reservoir to the summit. Head terms are in metres.",
    "application": "Use along a primed siphon carrying steady incompressible flow, with no pump between the reservoir and summit. Evaluate vapor-pressure limits using absolute pressure.",
    "scenario": "A summit is 3 m above a large water reservoir. Velocity head at the summit is 0.4 m and upstream loss is 0.2 m.",
    "steps": [
      "Set z₀ = 0 and the reservoir gauge pressure to zero.",
      "The summit pressure head is 0 − 3 − 0.4 − 0.2 = −3.6 m.",
      "Using γ = 9.81 kN/m³, summit gauge pressure is −3.6 × 9.81 = −35.316 kPa."
    ],
    "pitfall": "Using the whole siphon’s loss in the summit equation counts losses downstream of the point being evaluated.",
    "summary": "Select the energy path that ends at the point whose pressure you need.",
    "sources": [
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-1.pdf",
        "pages": [
          13,
          17
        ]
      }
    ],
    "checks": [
      {
        "id": "siphon-1",
        "prompt": "Which pressure should be compared to the vapor pressure at the liquid temperature?",
        "options": [
          "Gauge summit pressure alone",
          "Atmospheric pressure alone",
          "Absolute summit pressure"
        ],
        "answer": "Absolute summit pressure",
        "explanation": "Vapor pressure uses the absolute pressure reference."
      },
      {
        "id": "siphon-2",
        "prompt": "A summit gauge reads −25 kPa at a site with atmospheric pressure 98 kPa. Find absolute pressure.",
        "options": [
          "73 kPa",
          "123 kPa",
          "−25 kPa"
        ],
        "answer": "73 kPa",
        "explanation": "Add the gauge reading to the local atmospheric pressure: 98 − 25 = 73 kPa."
      }
    ]
  },
  {
    "id": "machine-head",
    "title": "Power into a pump and out of a turbine",
    "path": "Hydraulic systems",
    "subject": "Hydraulics",
    "topic": "Hydraulic machines",
    "prerequisites": [
      "pipe-losses"
    ],
    "hook": "How much shaft power must a pump receive to raise a steady water supply?",
    "explanation": "Work per unit weight is head. Weight flowing each second is γQ. Their product is hydraulic power. A pump delivers only part of its shaft input to the water. A turbine delivers only part of the available hydraulic power to its shaft.",
    "formula": "Pwater = γQH",
    "relatedFormula": "Pshaft,pump = γQH/η • Pshaft,turbine = ηγQH",
    "variables": "γ in kN/m³, Q in m³/s and H in m give power in kW. η is the machine efficiency as a decimal.",
    "application": "For two open reservoir surfaces with negligible surface speed, a pump must provide the elevation rise plus losses. At a turbine use the net extracted head.",
    "scenario": "Deliver 0.05 m³/s of water to a reservoir 10 m higher. Pipe losses total 2 m and pump efficiency is 0.75.",
    "steps": [
      "Required pump head is 10 + 2 = 12 m.",
      "Water power is 9.81 × 0.05 × 12 = 5.886 kW.",
      "Divide by efficiency for required input: 5.886/0.75 = 7.848 kW."
    ],
    "pitfall": "Efficiency acts on different sides of the balance for pumps and turbines. Identify which power is the useful output.",
    "summary": "Account for head losses before converting head to power.",
    "sources": [
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-1.pdf",
        "pages": [
          18,
          27
        ]
      }
    ],
    "checks": [
      {
        "id": "machine-head-1",
        "prompt": "A turbine receives 50 kW of hydraulic power at 80% efficiency. What is its shaft output?",
        "options": [
          "40 kW",
          "62.5 kW",
          "50 kW"
        ],
        "answer": "40 kW",
        "explanation": "The turbine converts 0.80 × 50 = 40 kW into shaft output."
      },
      {
        "id": "machine-head-2",
        "prompt": "Two large open reservoirs are at the same level. Why might their connecting pipe still require pump power for a prescribed discharge?",
        "options": [
          "The outlet must have absolute zero pressure",
          "Flow dissipates head along the pipe",
          "The elevation term increases"
        ],
        "answer": "Flow dissipates head along the pipe",
        "explanation": "With no net elevation or surface pressure difference, the pump supplies the loss head."
      }
    ]
  },
  {
    "id": "conduit-resistance",
    "title": "Choose a resistance model",
    "path": "Hydraulic systems",
    "subject": "Hydraulics",
    "topic": "Conduit geometry and roughness",
    "prerequisites": [
      "flow-regime"
    ],
    "hook": "A full rectangular duct has no circular diameter. What length enters a Darcy–Weisbach calculation?",
    "explanation": "Hydraulic diameter packages flow area and wetted perimeter into a length. For full noncircular turbulent conduits this lets you use the Darcy form with an appropriate resistance factor. Empirical alternatives such as Manning and Hazen–Williams use their own roughness coefficients and units.",
    "formula": "Dₕ = 4A/Pw",
    "relatedFormula": "h𝒻 = f (L/Dₕ) V²/(2g)",
    "variables": "A is flow area in m², Pw is wetted perimeter in m, L is length in m and f is the Darcy factor. R = A/Pw is the hydraulic radius.",
    "application": "Use the supplied resistance relation. For full turbulent water pipes, Hazen–Williams is commonly given in SI as h𝒻 = 10.67 LQ¹·⁸⁵²/(C¹·⁸⁵² D⁴·⁸⁷), with Q in m³/s and D in m.",
    "scenario": "A full duct is 0.30 m wide and 0.20 m high. Determine its hydraulic diameter.",
    "steps": [
      "Area = 0.30 × 0.20 = 0.06 m².",
      "All four walls are wetted. Pw = 2(0.30 + 0.20) = 1.00 m.",
      "Dₕ = 4 × 0.06/1.00 = 0.24 m."
    ],
    "pitfall": "Using the hydraulic diameter in the circular laminar 64/Re law can give the wrong friction factor for a noncircular section.",
    "summary": "Use the geometry, roughness coefficient and units associated with the selected resistance model.",
    "sources": [
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-2.pdf",
        "pages": [
          2,
          13
        ]
      }
    ],
    "checks": [
      {
        "id": "conduit-resistance-1",
        "prompt": "For a full circular pipe of diameter 0.40 m, what is its hydraulic radius?",
        "options": [
          "0.40 m",
          "0.10 m",
          "0.20 m"
        ],
        "answer": "0.10 m",
        "explanation": "R = (πD²/4)/(πD) = D/4."
      },
      {
        "id": "conduit-resistance-2",
        "prompt": "A problem gives Hazen–Williams C. Can that number be inserted directly for Darcy f?",
        "options": [
          "Yes, both describe roughness",
          "Only if the pipe is full",
          "No, the coefficients belong to different equations"
        ],
        "answer": "No, the coefficients belong to different equations",
        "explanation": "Their definitions and mathematical roles differ. Use C with its calibrated Hazen–Williams equation."
      }
    ]
  },
  {
    "id": "pipe-networks",
    "title": "Distribute flow between branches",
    "path": "Hydraulic systems",
    "subject": "Hydraulics",
    "topic": "Series and parallel networks",
    "prerequisites": [
      "pipe-losses"
    ],
    "hook": "When a water main splits and rejoins, why does the easier route usually take more discharge?",
    "explanation": "Parallel branches connect the same two nodes and experience the same difference in node head. Their resistances set their individual flow rates. In series, every element passes the same discharge if there are no withdrawals, and the losses add.",
    "formula": "Qin = ΣQbranch",
    "relatedFormula": "h₁ = h₂ (parallel) • htotal = Σh (series)",
    "variables": "Q in m³/s and head loss h in m. For a branch modeled by h = rQ², r is a resistance in s²/m⁵.",
    "application": "Sketch the nodes and write one mass balance at each split. Equal branch losses assume passive paths between the same node heads with consistent endpoint conventions.",
    "scenario": "Two parallel branches lose h₁ = 100Q₁² and h₂ = 400Q₂² in SI units. Total flow is 0.30 m³/s.",
    "steps": [
      "Equalize the losses: 100Q₁² = 400Q₂², so Q₁ = 2Q₂ for forward flow.",
      "Mass balance gives 3Q₂ = 0.30. The discharges are 0.20 and 0.10 m³/s.",
      "Check either branch: 100 × 0.20² = 400 × 0.10² = 4 m."
    ],
    "pitfall": "Adding the losses of parallel branches counts two alternative journeys as one. Add only the segments along a single route.",
    "summary": "Combine continuity at junctions with energy along complete routes.",
    "sources": [
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-3.pdf",
        "pages": [
          2,
          12
        ]
      }
    ],
    "checks": [
      {
        "id": "pipe-networks-1",
        "prompt": "Three segments in series lose 2, 1 and 4 m. Find the loss over the route.",
        "options": [
          "4 m",
          "2.33 m",
          "7 m"
        ],
        "answer": "7 m",
        "explanation": "A parcel passes through every segment, so all three losses add."
      },
      {
        "id": "pipe-networks-2",
        "prompt": "Two parallel branches each have a 3 m drop. What is the head drop across their common nodes?",
        "options": [
          "3 m",
          "6 m",
          "1.5 m"
        ],
        "answer": "3 m",
        "explanation": "Both paths connect the same two head levels."
      },
      {
        "id": "pipe-networks-3",
        "prompt": "Flow entering a leaking pipe is 12 L/s and the downstream flow is 9 L/s. How large is the steady leak?",
        "options": [
          "21 L/s",
          "3 L/s",
          "1.33 L/s"
        ],
        "answer": "3 L/s",
        "explanation": "At steady conditions the missing 12 − 9 = 3 L/s leaves through the leak."
      }
    ]
  },
  {
    "id": "open-channel",
    "title": "Convey water with a free surface",
    "path": "Hydraulic systems",
    "subject": "Hydraulics",
    "topic": "Manning flow and boundary shear",
    "prerequisites": [
      "continuity"
    ],
    "hook": "A wider canal may carry more water, but how much of its perimeter is actually resisting the flow?",
    "explanation": "The free surface contributes to area but does not touch a solid wall. Divide flow area by the wetted perimeter to get hydraulic radius. Manning combines this radius with slope and roughness to predict uniform-flow discharge.",
    "formula": "Q = (A/n) R²ᐟ³ √S",
    "relatedFormula": "R = A/Pw • τavg = γRS",
    "variables": "A in m², Pw and R in m, S is energy slope (m/m), n is Manning roughness in SI and Q is m³/s. γ in N/m³ gives mean boundary shear τavg in Pa.",
    "application": "Use steady uniform open-channel flow with representative roughness. Under these conditions the bed slope equals the energy slope. Chezy writes the same velocity problem as V = C√(RS) with a suitable C.",
    "scenario": "Water flows 1 m deep in a 2 m wide rectangular canal. Take n = 0.020 and slope S = 0.0016.",
    "steps": [
      "A = 2 × 1 = 2 m². Wetted perimeter = 2 + 2 × 1 = 4 m.",
      "R = 2/4 = 0.50 m and √S = 0.04.",
      "Q = (2/0.020) × 0.50²ᐟ³ × 0.04 ≈ 2.520 m³/s."
    ],
    "pitfall": "A slope of 0.16% is 0.0016. Including the top surface in the wetted perimeter underestimates conveyance.",
    "summary": "First sketch the submerged boundary, then calculate area and hydraulic radius.",
    "sources": [
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-4.pdf",
        "pages": [
          2,
          12
        ]
      }
    ],
    "checks": [
      {
        "id": "open-channel-1",
        "prompt": "If the energy slope quadruples at fixed geometry and n, what happens to Manning discharge?",
        "options": [
          "It doubles",
          "It quadruples",
          "It halves"
        ],
        "answer": "It doubles",
        "explanation": "Discharge is proportional to the square root of the energy slope."
      },
      {
        "id": "open-channel-2",
        "prompt": "For R = 0.50 m, S = 0.002 and γ = 9,810 N/m³, find mean boundary shear.",
        "options": [
          "981 Pa",
          "9.81 Pa",
          "0.981 Pa"
        ],
        "answer": "9.81 Pa",
        "explanation": "Multiply 9,810 × 0.50 × 0.002. This average does not describe every point on the channel boundary."
      }
    ]
  },
  {
    "id": "channel-sections",
    "title": "Choose and combine channel sections",
    "path": "Hydraulic systems",
    "subject": "Hydraulics",
    "topic": "Channel geometry and conveyance",
    "prerequisites": [
      "open-channel"
    ],
    "hook": "How can two rectangular channels with the same excavation area have different capacities?",
    "explanation": "For fixed slope, area and roughness, Manning capacity increases with hydraulic radius. Minimizing wetted perimeter maximizes that radius. For a rectangular section the most efficient width equals twice the flow depth. In a compound channel, separate the subareas with different roughness and add their discharges.",
    "formula": "b = 2y (efficient rectangle)",
    "relatedFormula": "Qtotal = √S Σ[(Aᵢ/nᵢ) Rᵢ²ᐟ³]",
    "variables": "b is bed width and y depth in m. Each subsection uses its own flow area Aᵢ, wetted boundary, hydraulic radius Rᵢ and roughness nᵢ.",
    "application": "Use the optimum rectangle result when area, slope and roughness are fixed. For a trapezoid of side slope m horizontal to 1 vertical, A = y(b + my) and Pw = b + 2y√(1 + m²).",
    "scenario": "An efficient rectangular canal must provide 8 m² of flow area. Find width and depth.",
    "extension": {
      "title": "Which trapezoid or triangle uses the least lining?",
      "source": "PRISM-REVIEW-HYDRAULICS-PART-4.pdf · pp. 13–17, 19–20",
      "steps": [
        "Compare symmetric sections at the same flow area A, roughness and uniform-flow slope. Less wetted perimeter P gives a larger hydraulic radius A/P. Exclude the free surface from P.",
        "For a trapezoid with prescribed side slope z horizontal to 1 vertical and flow depth y, the bed width is b = A/y − zy. Substitute into P = b + 2y√(1 + z²) to get P = A/y + y[2√(1 + z²) − z].",
        "Set dP/dy = 0. The positive term 2A/y³ in the second derivative confirms a minimum. The best bed width for that slope is b = 2y[√(1 + z²) − z]. For A = 7 m² and z = 0.75, y = 2 m and b = 2 m. Each sloping side is 2.5 m, so P = 7 m and R = 1 m.",
        "For a triangle the bed width is zero, so use A = zy². Then P² = 4A(z + 1/z). For positive z this is smallest at z = 1. With A = 4 m², the efficient triangle is 2 m deep with a 4 m top width. A prescribed side slope or depth can rule out this shape."
      ]
    },
    "steps": [
      "A = by = 2y² = 8. Taking the positive root gives y = 2 m.",
      "The efficient bed width is b = 2y = 4 m.",
      "Check Pw = 4 + 2 × 2 = 8 m. Hydraulic radius is 8/8 = 1 m."
    ],
    "pitfall": "An imaginary vertical divider between channel subsections is not a solid wall. Follow the stated subdivision convention.",
    "summary": "Geometry sets the wetted perimeter. Roughness differences can require separate conveyance calculations.",
    "sources": [
      {
        "file": "PRISM-REVIEW-HYDRAULICS-PART-4.pdf",
        "pages": [
          8,
          21
        ]
      }
    ],
    "checks": [
      {
        "id": "channel-sections-1",
        "prompt": "Two floodplain subsections convey 1.5 m³/s each and a main channel conveys 6 m³/s. Find total discharge.",
        "options": [
          "7.5 m³/s",
          "9 m³/s",
          "4 m³/s"
        ],
        "answer": "9 m³/s",
        "explanation": "The three simultaneous discharges add: 6 + 1.5 + 1.5 = 9."
      },
      {
        "id": "channel-sections-2",
        "prompt": "At fixed area and roughness, which shape change increases uniform-flow capacity?",
        "options": [
          "Increasing wetted perimeter",
          "Increasing only the drawn freeboard",
          "Reducing wetted perimeter"
        ],
        "answer": "Reducing wetted perimeter",
        "explanation": "Smaller Pw means larger R = A/Pw, and Manning discharge rises."
      }
    ]
  }
]);
