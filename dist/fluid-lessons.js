lessons.push(...[
  {
    "id": "fluid-compression",
    "title": "How much does a liquid compress?",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Bulk modulus",
    "prerequisites": [
      "fluid-properties"
    ],
    "hook": "A pressure rise makes a sealed sample slightly smaller. How does that change reveal the liquid’s stiffness?",
    "explanation": "Divide the loss of volume by the initial volume to measure fractional compression. Bulk modulus relates a small fractional compression to the pressure increase that produced it. A stiffer liquid needs a larger pressure rise for the same fractional change.",
    "formula": "K ≈ −Δp / (ΔV/V₀)",
    "relatedFormula": "β = 1/K",
    "variables": "K has pressure units. V₀ is initial volume, ΔV is final minus initial volume, Δp is the pressure rise and β is compressibility in inverse pressure units.",
    "application": "Use a small pressure interval and a modulus appropriate to the temperature and process. The finite-difference expression gives an interval estimate.",
    "scenario": "A 2.000 L sample shrinks to 1.996 L when pressure rises by 3.00 MPa. Estimate its bulk modulus.",
    "steps": [
      "The signed volume change is −0.004 L.",
      "Fractional compression is 0.004/2.000 = 0.002.",
      "Divide 3.00 MPa by 0.002 to obtain 1,500 MPa, or 1.50 GPa."
    ],
    "pitfall": "A percentage must be converted to a fraction before division. Compression makes ΔV negative with this sign convention.",
    "summary": "At fixed Δp, larger K means less fractional volume change.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          3,
          4
        ]
      },
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          9,
          9
        ]
      }
    ],
    "checks": [
      {
        "id": "fluid-compression-1",
        "prompt": "A liquid has K = 2,000 MPa. A 4 MPa pressure increase causes approximately what percentage decrease in volume?",
        "options": [
          "2%",
          "0.002%",
          "0.20%"
        ],
        "answer": "0.20%",
        "explanation": "The fractional decrease is 4/2,000 = 0.002. Multiplying by 100 gives 0.20%."
      },
      {
        "id": "fluid-compression-2",
        "prompt": "Which sample is more compressible at the same temperature?",
        "options": [
          "The one with smaller K",
          "The one with larger K",
          "The one with the larger container"
        ],
        "answer": "The one with smaller K",
        "explanation": "Compressibility is the inverse of the bulk modulus, independent of sample size for the same material."
      }
    ]
  },
  {
    "id": "gas-density",
    "title": "Choose the gas pressure reference",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Gas density and absolute pressure",
    "prerequisites": [
      "fluid-properties",
      "pressure-head"
    ],
    "hook": "A pressure gauge reads zero in an open room. How can the air still have mass?",
    "explanation": "Absolute pressure measures from a vacuum. Gauge pressure measures relative to the local atmosphere. The ideal gas relation uses absolute pressure and absolute temperature to link gas mass to occupied volume.",
    "formula": "ρ = pₐᵦₛ / (RT)",
    "relatedFormula": "pₐᵦₛ = pᵍ + pₐₜₘ",
    "variables": "ρ is gas density in kg/m³, R is its specific gas constant in J/(kg·K), T is in K and pₐᵦₛ is in Pa.",
    "application": "Estimate gas density when an ideal-gas approximation is given or appropriate. Use the specific gas constant for the actual gas.",
    "scenario": "Air at 300 K has a gauge pressure of 72.2 kPa where atmospheric pressure is 100 kPa. Use R = 287 J/(kg·K).",
    "steps": [
      "Add the local atmosphere: 72.2 + 100 = 172.2 kPa absolute.",
      "Convert pressure to 172,200 Pa.",
      "Divide by 287 × 300 to get 2.00 kg/m³. Its specific volume is the reciprocal, 0.50 m³/kg."
    ],
    "pitfall": "Pair pascals with R expressed in joules. A negative gauge reading can still correspond to a positive absolute pressure.",
    "summary": "At a fixed temperature, doubling absolute pressure doubles ideal-gas density.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          3,
          8
        ]
      },
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          17,
          21
        ]
      },
      {
        "file": "SET B1 - Fluid Properties and Hydrostatic Force.pdf",
        "pages": [
          2,
          3
        ]
      }
    ],
    "checks": [
      {
        "id": "gas-density-1",
        "prompt": "A vacuum gauge reads 20 kPa below an atmosphere of 98 kPa. What is the absolute pressure?",
        "options": [
          "118 kPa",
          "−20 kPa",
          "78 kPa"
        ],
        "answer": "78 kPa",
        "explanation": "Start at 98 kPa absolute and subtract the 20 kPa vacuum indication."
      },
      {
        "id": "gas-density-2",
        "prompt": "At constant absolute pressure, the absolute temperature doubles. What happens to an ideal gas’s density?",
        "options": [
          "It halves",
          "It doubles",
          "It stays constant"
        ],
        "answer": "It halves",
        "explanation": "At fixed p and R the density varies inversely with absolute temperature."
      }
    ]
  },
  {
    "id": "viscous-shear",
    "title": "Pull a plate through an oil film",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Viscosity",
    "prerequisites": [
      "fluid-properties"
    ],
    "hook": "Why does pulling a plate at the same speed take more force when the oil gap gets thinner?",
    "explanation": "With no slip, fluid next to each plate travels at that plate’s speed. A narrow gap packs the same velocity difference into less distance, increasing the shear rate. For a Newtonian liquid, multiplying shear rate by dynamic viscosity gives shear stress.",
    "formula": "τ = μ du/dy",
    "relatedFormula": "ν = μ/ρ",
    "variables": "τ is shear stress in Pa, μ is dynamic viscosity in Pa·s, du/dy is velocity gradient in s⁻¹, ν is kinematic viscosity in m²/s and ρ is density in kg/m³.",
    "application": "For steady parallel-plate shear with one stationary wall, negligible edge effects and no pressure gradient, the linear profile gives du/dy = U/t. The required pulling force is τ times wetted area.",
    "scenario": "One face of a 0.20 m² plate moves at 0.30 m/s across a 2 mm oil film. Dynamic viscosity is 0.40 Pa·s.",
    "steps": [
      "Convert the gap to 0.002 m. Shear rate = 0.30/0.002 = 150 s⁻¹.",
      "The oil exerts shear of magnitude 0.40 × 150 = 60 Pa.",
      "The pulling force balancing this single face is 60 × 0.20 = 12 N."
    ],
    "pitfall": "If both faces contact oil, calculate the force on each face using its own gap, then add magnitudes opposing the motion.",
    "summary": "Shear depends on the velocity gradient. Surface area converts that stress to force.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          10,
          10
        ]
      },
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          16,
          16
        ]
      }
    ],
    "checks": [
      {
        "id": "viscous-shear-1",
        "prompt": "The gap doubles while viscosity, plate area and relative speed stay fixed. What happens to the required force?",
        "options": [
          "It doubles",
          "It halves",
          "It stays constant"
        ],
        "answer": "It halves",
        "explanation": "A doubled gap halves U/t, the shear stress and the pulling force."
      },
      {
        "id": "viscous-shear-2",
        "prompt": "An oil has μ = 0.18 Pa·s and density 900 kg/m³. Find its kinematic viscosity.",
        "options": [
          "0.002 m²/s",
          "162 m²/s",
          "0.0002 m²/s"
        ],
        "answer": "0.0002 m²/s",
        "explanation": "Divide dynamic viscosity by density: 0.18/900 = 0.0002 m²/s."
      }
    ]
  },
  {
    "id": "capillary-rise",
    "title": "Read a narrow tube correctly",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Capillarity and surface tension",
    "prerequisites": [
      "pressure-head"
    ],
    "hook": "A wetting liquid climbs a clean narrow tube. How far above the surrounding free surface will it settle?",
    "explanation": "The vertical component of surface tension acts around the circular contact line. Equilibrium occurs when that force balances the excess liquid column’s weight. Tube perimeter grows with diameter while column area grows with diameter squared, making rise inversely proportional to diameter.",
    "formula": "h = 4σ cos θ / (γD)",
    "relatedFormula": "Δp = γh",
    "variables": "h is signed rise in m, σ is surface tension in N/m, θ is contact angle measured through the liquid, γ is unit weight in N/m³ and D is inside diameter in m.",
    "application": "Use a circular tube in static equilibrium connected to a large reservoir. A contact angle above 90° gives a depression. For a spherical liquid droplet with one interface the pressure jump is 4σ/D; a thin soap bubble has two interfaces and a jump of 8σ/D.",
    "scenario": "A perfectly wetting liquid has σ = 0.060 N/m and γ = 10,000 N/m³. It rises in a 3 mm tube. Find the rise.",
    "steps": [
      "Set cos θ = 1 and convert D to 0.003 m.",
      "Vertical surface-tension force is πDσ. The weight of the excess column is γ(πD²/4)h.",
      "Equating them gives h = 0.240/(10,000 × 0.003) = 0.008 m, or 8 mm."
    ],
    "pitfall": "Use the inside diameter. Using a radius in the diameter form doubles the predicted rise.",
    "summary": "The sign comes from wetting. The magnitude grows as the tube narrows.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          11,
          15
        ]
      },
      {
        "file": "SET B1 - Fluid Properties and Hydrostatic Force.pdf",
        "pages": [
          3,
          3
        ]
      }
    ],
    "checks": [
      {
        "id": "capillary-rise-1",
        "prompt": "A liquid forms a contact angle of 120° through the liquid. What sign does h take?",
        "options": [
          "Positive, indicating rise",
          "Zero for every nonwetting liquid",
          "Negative, indicating depression"
        ],
        "answer": "Negative, indicating depression",
        "explanation": "cos 120° is negative. The liquid surface in the tube lies below the reservoir surface."
      },
      {
        "id": "capillary-rise-2",
        "prompt": "A thin spherical soap film has D = 0.020 m and σ = 0.030 N/m. Find the internal excess pressure.",
        "options": [
          "12 Pa",
          "6 Pa",
          "24 Pa"
        ],
        "answer": "12 Pa",
        "explanation": "Two interfaces contribute. The pressure jump is 8 × 0.030/0.020 = 12 Pa."
      }
    ]
  },
  {
    "id": "inclined-gate",
    "title": "Locate a submerged gate’s load",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Inclined planes and hinges",
    "prerequisites": [
      "gate-load"
    ],
    "hook": "Tilting a gate changes where the resultant acts. Which depth sets the force and which distance gives its moment?",
    "explanation": "Pressure varies linearly with vertical depth in a uniform liquid. Multiplying the actual wetted area by its centroid pressure gives the normal force. To locate it, take the first moment of the pressure distribution. Deeper strips carry more load and shift the line of action downslope.",
    "formula": "F = γ A h̄",
    "relatedFormula": "s = Iɢ sin θ / (A h̄)",
    "variables": "h̄ is the centroid’s vertical depth in m. s is the downslope offset from the centroid in m. Iɢ is the area second moment in m⁴ about a centroidal axis parallel to the free surface, A is the plate area in m², and θ is inclination to horizontal.",
    "application": "Use for one plane face under one liquid, with atmospheric pressure cancelling and the whole plate submerged. For a hinge parallel to the surface, multiply normal force by the in-plane perpendicular distance from hinge line to pressure center.",
    "scenario": "A rectangle is 1.5 m wide and 2 m long downslope at 30°. Its top edge is hinged 1 m vertically below water. Use γ = 9.81 kN/m³.",
    "steps": [
      "Centroid depth = 1 + (2/2) sin 30° = 1.5 m. Area = 3 m². Force = 9.81 × 3 × 1.5 = 44.145 kN.",
      "Iɢ = 1.5 × 2³/12 = 1 m⁴. Offset s = 1 × 0.5/(3 × 1.5) ≈ 0.111 m.",
      "The arm from the top hinge is 1 + 0.111 ≈ 1.111 m. The water moment is 49.05 kN·m."
    ],
    "pitfall": "A vertical depth and a length measured down the gate differ by a factor of sin θ.",
    "summary": "Use actual area and vertical depth for force. Use the gate’s geometry for the hinge arm.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-2.pdf",
        "pages": [
          2,
          3
        ]
      },
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-2.pdf",
        "pages": [
          5,
          16
        ]
      },
      {
        "file": "SET B1 - Fluid Properties and Hydrostatic Force.pdf",
        "pages": [
          4,
          4
        ]
      }
    ],
    "checks": [
      {
        "id": "inclined-gate-1",
        "prompt": "An inclined gate of area 4 m² has its centroid 2 m below water. What normal resultant acts on the face at γ = 9.81 kN/m³?",
        "options": [
          "39.24 kN",
          "78.48 kN",
          "19.62 kN"
        ],
        "answer": "78.48 kN",
        "explanation": "Average gauge pressure on the plane is 9.81 × 2 kPa. Multiply by 4 m²."
      },
      {
        "id": "inclined-gate-2",
        "prompt": "With an inclined plate held at the same angle and moved deeper, what happens to the downslope offset of the pressure center relative to its centroid?",
        "options": [
          "The offset increases",
          "It must equal the centroid depth",
          "The offset decreases"
        ],
        "answer": "The offset decreases",
        "explanation": "The numerator Iɢ sin θ is unchanged and A h̄ grows, making the offset smaller."
      }
    ]
  },
  {
    "id": "layered-gate",
    "title": "Assemble a layered pressure diagram",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Layered liquids and resultant forces",
    "prerequisites": [
      "gate-load",
      "manometers"
    ],
    "hook": "A tank contains oil above water. How does the oil affect the load on the water-contacting part of its side?",
    "explanation": "The lower layer inherits the pressure at the interface. Draw pressure against depth, changing slope when the fluid changes. The side load is the sum of the areas under those line segments times panel width. Locate the resultant by combining each segment’s moment about a common datum.",
    "formula": "Fᵢ = b Δh (pₜ + pᵦ)/2",
    "relatedFormula": "zᵣ = Σ(Fᵢ zᵢ) / ΣFᵢ",
    "variables": "b is vertical panel width in m. Δh is layer height in m. pₜ and pᵦ are top and bottom net pressures in kPa. zᵢ is the force’s depth from the chosen datum in m.",
    "application": "Use on vertical, constant-width panels with piecewise constant unit weight. For liquid on both sides subtract opposite loads and moments with consistent signs.",
    "scenario": "A 1 m wide wall retains 1 m of oil over 1 m of water. The oil weighs 8 kN/m³ and water weighs 10 kN/m³. The tank is open.",
    "steps": [
      "Gauge pressures at the top, interface and bottom are 0, 8 and 18 kPa.",
      "Oil-panel force = (0 + 8)/2 × 1 × 1 = 4 kN. Water-panel force = (8 + 18)/2 × 1 × 1 = 13 kN.",
      "Total force = 17 kN. For moment calculations, divide the lower trapezoid into a rectangle at midheight and a triangle acting one-third of its height above its base."
    ],
    "pitfall": "Resetting pressure to zero at the interface omits the rectangular part of the lower-layer load.",
    "summary": "Construct a continuous pressure plot, then combine forces and their moments.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-2.pdf",
        "pages": [
          17,
          19
        ]
      },
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-1.pdf",
        "pages": [
          22,
          22
        ]
      }
    ],
    "checks": [
      {
        "id": "layered-gate-1",
        "prompt": "A 2 m wide, 1 m high wall strip sees pressure rise linearly from 4 to 10 kPa. Find its resultant.",
        "options": [
          "14 kN",
          "20 kN",
          "6 kN"
        ],
        "answer": "14 kN",
        "explanation": "The mean pressure is (4 + 10)/2 = 7 kPa. Multiply by 2 m²."
      },
      {
        "id": "layered-gate-2",
        "prompt": "In a static fluid whose unit weight varies continuously with depth, what gives the pressure increase?",
        "options": [
          "Bottom unit weight times full depth in all cases",
          "Area under the unit-weight versus depth curve",
          "Top unit weight divided by depth"
        ],
        "answer": "Area under the unit-weight versus depth curve",
        "explanation": "The local increase is γ(z) dz. Integrating over the vertical interval adds all the increments."
      }
    ]
  }
]);
lessons.push(...[
  {
    "id": "curved-gate",
    "title": "Resolve pressure on a curved gate",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Curved surfaces",
    "prerequisites": [
      "inclined-gate"
    ],
    "hook": "Pressure pushes normal to every patch of a curved surface. How can those changing directions be combined?",
    "explanation": "Resolve the water force into components before adding the vectors. The horizontal component equals the hydrostatic load on the vertical projection. For a surface with water directly above it, the vertical component is the weight of the liquid volume between the surface and free surface. Its line of action passes through that volume’s centroid.",
    "formula": "Fₕ = γ h̄ Aᵥ",
    "relatedFormula": "|Fᵥ| = γ V",
    "variables": "Aᵥ is the vertical projected area in m², h̄ is its centroid’s vertical depth in m, V is the real or imaginary overlying liquid volume in m³, and γ is unit weight in kN/m³.",
    "application": "Use a two-dimensional cylindrical gate of uniform width with constant-density liquid and atmospheric pressure cancellation. Draw pressure normals to determine the sign of the vertical force, particularly when water touches the underside.",
    "scenario": "A curved gate has a 3 m² vertical projection centred 1.5 m deep. The volume of water vertically above the wetted curve is 2 m³. Use γ = 10 kN/m³.",
    "steps": [
      "Horizontal load = 10 × 1.5 × 3 = 45 kN through the vertical projection’s pressure center.",
      "Water on top pushes downward. Its vertical component has magnitude 10 × 2 = 20 kN.",
      "Combine perpendicular components: √(45² + 20²) ≈ 49.24 kN. The resultant passes through the intersection of the component lines of action."
    ],
    "pitfall": "Multiplying pressure by the curved area directly sums magnitudes while losing direction.",
    "summary": "Project for the horizontal load and use the vertical water column for the vertical load.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-2.pdf",
        "pages": [
          20,
          25
        ]
      },
      {
        "file": "SET B1 - Fluid Properties and Hydrostatic Force.pdf",
        "pages": [
          4,
          4
        ]
      },
      {
        "file": "SET B1 - Fluid Properties and Hydrostatic Force.pdf",
        "pages": [
          12,
          12
        ]
      }
    ],
    "checks": [
      {
        "id": "curved-gate-1",
        "prompt": "A curved gate supports 1.5 m³ of water vertically over its wetted surface, with γ = 9.81 kN/m³. What is the downward component?",
        "options": [
          "6.54 kN",
          "9.81 kN",
          "14.715 kN"
        ],
        "answer": "14.715 kN",
        "explanation": "For water on top of this surface the vertical force is the weight of that column, 1.5 × 9.81."
      },
      {
        "id": "curved-gate-2",
        "prompt": "Which line locates the horizontal component?",
        "options": [
          "The horizontal line through the vertical projection’s center of pressure",
          "The horizontal line through the water volume’s centroid",
          "The vertical line through the gate hinge"
        ],
        "answer": "The horizontal line through the vertical projection’s center of pressure",
        "explanation": "The horizontal component loads the equivalent vertical projection and shares its center of pressure."
      }
    ]
  },
  {
    "id": "buoyancy",
    "title": "Read the displaced volume",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Buoyancy and apparent weight",
    "prerequisites": [
      "pressure-head"
    ],
    "hook": "A submerged block hangs from a spring scale. Why is the scale reading smaller than the block’s weight in air?",
    "explanation": "The pressure imbalance over the submerged surface produces an upward resultant equal to the weight of the liquid displaced. Sketch the external forces on the body. A heavy block hanging freely in still water is supported by the scale tension and buoyancy together.",
    "formula": "B = γ Vsub",
    "relatedFormula": "T = W − B",
    "variables": "B is buoyant force, T is upward support tension and W is body weight, all in kN. γ is liquid unit weight in kN/m³ and Vsub is submerged volume in m³.",
    "application": "Use displaced volume for a closed body partly or wholly immersed in a static fluid. For a buoyant object held below the surface by a bottom tether, tension points down and its magnitude is B − W.",
    "scenario": "A solid block weighs 5.00 kN and displaces 0.20 m³ when fully immersed in fresh water. It hangs clear of the bed.",
    "steps": [
      "Draw weight downward, scale tension upward and water buoyancy upward.",
      "B = 9.81 × 0.20 = 1.962 kN.",
      "Vertical equilibrium gives T = 5.00 − 1.962 = 3.038 kN."
    ],
    "pitfall": "An object’s own density sets its weight. The surrounding liquid’s density sets buoyancy for a given displaced volume.",
    "summary": "Calculate displaced liquid weight, then solve vertical equilibrium with the actual support directions.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-3.pdf",
        "pages": [
          2,
          9
        ]
      },
      {
        "file": "SET B2 - Buoyancy and Dams.pdf",
        "pages": [
          2,
          2
        ]
      }
    ],
    "checks": [
      {
        "id": "buoyancy-1",
        "prompt": "A fully submerged float weighs 3 kN and displaces water weighing 5 kN. What downward tether force holds it still?",
        "options": [
          "8 kN",
          "3 kN",
          "2 kN"
        ],
        "answer": "2 kN",
        "explanation": "Equilibrium requires weight plus downward tension to equal the 5 kN upward buoyancy."
      },
      {
        "id": "buoyancy-2",
        "prompt": "A rigid fully immersed block moves deeper in the same constant-density liquid. What happens to its buoyancy?",
        "options": [
          "It stays constant",
          "It increases with depth",
          "It disappears below the free surface"
        ],
        "answer": "It stays constant",
        "explanation": "The displaced volume and liquid unit weight both stay fixed, despite the higher absolute pressures."
      }
    ]
  },
  {
    "id": "floating-draft",
    "title": "Find a floating vessel’s draft",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Displacement and freeboard",
    "prerequisites": [
      "buoyancy"
    ],
    "hook": "How much further does a rectangular barge settle into the water when cargo is added?",
    "explanation": "A freely floating body adjusts its displaced volume until buoyancy balances its total weight. A box-shaped hull with vertical sides displaces a constant extra volume for each additional centimetre of draft. The draft is measured up from the bottom to the waterline.",
    "formula": "d = W / (γ L b)",
    "relatedFormula": "Δd = ΔW / (γ L b)",
    "variables": "d is draft in m, W is total loaded weight in kN, γ is liquid unit weight in kN/m³ and Lb is the rectangular waterplane area in m².",
    "application": "Use an upright box-shaped hull in equilibrium below the deck edge. For a varying hull section obtain volume from actual submerged geometry. Freeboard is hull depth minus draft.",
    "scenario": "A rectangular pontoon is 8 m long, 3 m wide and 1.5 m deep. Its total loaded weight is 235.44 kN in fresh water.",
    "steps": [
      "Displaced volume = 235.44/9.81 = 24 m³.",
      "The waterplane area is 8 × 3 = 24 m², so d = 24/24 = 1.00 m.",
      "Freeboard = 1.5 − 1.00 = 0.50 m."
    ],
    "pitfall": "Include hull and cargo weight. If calculated draft exceeds the deck height, the assumed floating geometry no longer applies.",
    "summary": "For fixed weight, denser water reduces the displaced volume and draft.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-3.pdf",
        "pages": [
          9,
          16
        ]
      },
      {
        "file": "SET B2 - Buoyancy and Dams.pdf",
        "pages": [
          5,
          8
        ]
      }
    ],
    "checks": [
      {
        "id": "floating-draft-1",
        "prompt": "A pontoon has a constant 20 m² waterplane. It takes on 19.62 kN in fresh water. Find the rise in draft.",
        "options": [
          "1.0 m",
          "0.01 m",
          "0.10 m"
        ],
        "answer": "0.10 m",
        "explanation": "The cargo needs 19.62/9.81 = 2 m³ of extra displacement. Divide by 20 m²."
      },
      {
        "id": "floating-draft-2",
        "prompt": "Two identical freely floating hulls have the same loaded weight. Which has the greater draft?",
        "options": [
          "The one in the less dense liquid",
          "The one in the denser liquid",
          "Both always have equal draft"
        ],
        "answer": "The one in the less dense liquid",
        "explanation": "A lower unit weight requires more displaced volume to balance the same weight."
      }
    ]
  },
  {
    "id": "metacentric-height",
    "title": "Will the pontoon right itself?",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Small-angle flotation stability",
    "prerequisites": [
      "floating-draft"
    ],
    "hook": "Two loaded pontoons float at the same draft. Why might only one return upright after it heels slightly?",
    "explanation": "When the hull heels, the submerged shape changes and its center of buoyancy moves. For a small angle, the new buoyancy line intersects the upright centerline at the metacenter. A metacenter above the center of gravity gives a restoring moment for a small disturbance.",
    "formula": "GM = KB + Iwp/∇ − KG",
    "relatedFormula": "Mᵣ ≈ W GM sin θ",
    "variables": "K denotes a common keel datum, B the initial buoyancy center, G the gravity center, Iwp the waterplane’s second moment about the heel axis in m⁴ and ∇ the displaced volume in m³. GM is in m.",
    "application": "Use for initial transverse stability of a rigid hull with fixed cargo and negligible internal free-surface effects. For a rectangular waterplane rolling about its long centerline, Iwp = Lb³/12. Large-angle stability requires the actual righting arm versus heel.",
    "scenario": "A box pontoon is 6 m long, 3 m wide and floats at 1 m draft. Its gravity center lies 0.90 m above the keel. Find initial GM.",
    "steps": [
      "∇ = 6 × 3 × 1 = 18 m³. The submerged box centroid lies at KB = 0.50 m.",
      "Iwp = 6 × 3³/12 = 13.5 m⁴, giving BM = 13.5/18 = 0.75 m.",
      "GM = 0.50 + 0.75 − 0.90 = 0.35 m. A small heel produces a restoring moment."
    ],
    "pitfall": "Use the waterplane area’s second moment about the correct heel axis. A shift of cargo changes KG even at the same draft.",
    "summary": "Flotation balances vertical force. Initial stability also depends on where weight and buoyancy act.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-3.pdf",
        "pages": [
          17,
          22
        ]
      },
      {
        "file": "SET B2 - Buoyancy and Dams.pdf",
        "pages": [
          2,
          2
        ]
      },
      {
        "file": "SET B2 - Buoyancy and Dams.pdf",
        "pages": [
          7,
          7
        ]
      }
    ],
    "checks": [
      {
        "id": "metacentric-height-1",
        "prompt": "Cargo is lifted 0.20 m in a way that raises the combined KG by 0.08 m. Draft and hull form stay fixed. Old GM was 0.25 m. Find new GM.",
        "options": [
          "0.17 m",
          "0.33 m",
          "0.05 m"
        ],
        "answer": "0.17 m",
        "explanation": "KB and BM stay fixed. Subtract the combined KG increase from the previous GM."
      },
      {
        "id": "metacentric-height-2",
        "prompt": "Which section controls BM when a rectangular barge rolls about its longitudinal centerline?",
        "options": [
          "The vertical midship cross-section",
          "The upright waterplane and its second moment about that line",
          "The whole dry-deck area even if it differs from the waterplane"
        ],
        "answer": "The upright waterplane and its second moment about that line",
        "explanation": "The buoyancy shift under an infinitesimal heel is governed by how waterplane area is distributed away from the heel axis."
      }
    ]
  },
  {
    "id": "dam-equilibrium",
    "title": "Check two ways a dam can move",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Gravity dam equilibrium",
    "prerequisites": [
      "gate-load",
      "buoyancy"
    ],
    "hook": "A dam section must resist both translation and rotation. Which forces provide resistance in each calculation?",
    "explanation": "Take a one-metre strip of dam and locate the lines of action of weight, upstream and downstream pressure, and uplift. Uplift reduces the net downward base force available for friction. For rotation, multiply each external force by its perpendicular arm about the downstream toe and group the moments by direction.",
    "formula": "FSslide = μ N / H",
    "relatedFormula": "FSturn = Mres / Mot",
    "variables": "N is net downward load and H is the magnitude of the net driving horizontal force, both in kN per strip. μ is base friction coefficient. Mres and Mot are resisting and overturning moments about the same toe in kN·m per strip.",
    "application": "Use in a static exam model with friction-only sliding resistance. Use only the loads included in the stated case. A required safety factor must be specified by the problem or applicable standard.",
    "scenario": "A one-metre strip weighs 300 kN acting 2 m upstream of the toe. Uplift of 60 kN acts 2.5 m upstream of the toe. Water thrust of 80 kN acts downstream at 1.5 m above the base. Use μ = 0.5.",
    "steps": [
      "Net downward load N = 300 − 60 = 240 kN. Frictional resistance = 0.5 × 240 = 120 kN.",
      "Sliding ratio = 120/80 = 1.50.",
      "Weight resists overturning with 300 × 2 = 600 kN·m. Uplift and thrust give 60 × 2.5 + 80 × 1.5 = 270 kN·m. Overturning ratio ≈ 2.22."
    ],
    "pitfall": "The uplift moment has its own arm. Simply reducing the dam weight at the weight centroid usually misplaces the resultant.",
    "summary": "Balance horizontal forces for sliding and moments about the toe for overturning.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-4.pdf",
        "pages": [
          2,
          8
        ]
      },
      {
        "file": "SET B2 - Buoyancy and Dams.pdf",
        "pages": [
          3,
          3
        ]
      },
      {
        "file": "SET B2 - Buoyancy and Dams.pdf",
        "pages": [
          9,
          10
        ]
      }
    ],
    "checks": [
      {
        "id": "dam-equilibrium-1",
        "prompt": "A base carries 180 kN net downward and 60 kN downstream per strip. With μ = 0.4, what is the friction-only sliding factor?",
        "options": [
          "1.20",
          "3.00",
          "0.40"
        ],
        "answer": "1.20",
        "explanation": "Available friction is 72 kN. Divide it by the 60 kN driving force."
      },
      {
        "id": "dam-equilibrium-2",
        "prompt": "A vertical upstream face is wetted from its top at the free surface to its base at depth h. What arm does the lateral water thrust have about a toe at base level?",
        "options": [
          "h/2",
          "h/3",
          "2h/3"
        ],
        "answer": "h/3",
        "explanation": "The triangular pressure diagram puts its resultant one-third of the depth above the bottom."
      }
    ]
  },
  {
    "id": "base-contact",
    "title": "Locate heel and toe pressures",
    "path": "Water & structures",
    "subject": "Fluid mechanics",
    "topic": "Eccentric base contact",
    "prerequisites": [
      "dam-equilibrium"
    ],
    "hook": "How can a base carry the correct total load yet lose contact near its upstream edge?",
    "explanation": "The line of action of the vertical reaction must supply the net external moment. As that line approaches the toe, the toe contact pressure grows and heel pressure decreases. For a linear distribution across the full width, the minimum reaches zero at the edge of the middle third.",
    "formula": "x = (Mres − Mot)/N",
    "relatedFormula": "qmax,min = (N/A)(1 ± 6e/B)",
    "variables": "x is the resultant distance from the toe, B is base width, e = |B/2 − x|, N is net downward force, and A is base contact area. q is in kPa for kN and m².",
    "application": "Apply the linear full-contact expression for a rectangular base with e ≤ B/6. For a no-tension model with x between zero and B/3 near the toe, the compressed width is 3x and the triangular peak is 2N/(3xL), where L is strip length.",
    "scenario": "A 6 m base, considered per metre of length, carries 360 kN downward. The net stabilizing moment about the toe is 900 kN·m.",
    "steps": [
      "x = 900/360 = 2.50 m from the toe, giving e = 3.00 − 2.50 = 0.50 m.",
      "Since B/6 = 1.00 m, full contact is consistent. Mean pressure = 360/6 = 60 kPa.",
      "The factor 6e/B = 0.50. Toe pressure = 60 × 1.50 = 90 kPa. Heel pressure = 60 × 0.50 = 30 kPa."
    ],
    "pitfall": "When the full-contact calculation predicts tension under a no-tension assumption, solve for a smaller compression zone. Also identify which edge is closer to the reaction.",
    "summary": "Find the resultant first. Its distance from the center determines whether the full-width pressure model applies.",
    "sources": [
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-4.pdf",
        "pages": [
          2,
          3
        ]
      },
      {
        "file": "PRISM-REVIEW-FLUID-MECH-PART-4.pdf",
        "pages": [
          9,
          13
        ]
      },
      {
        "file": "SET B2 - Buoyancy and Dams.pdf",
        "pages": [
          3,
          3
        ]
      }
    ],
    "checks": [
      {
        "id": "base-contact-1",
        "prompt": "In a no-tension strip model N = 120 kN, base width = 4 m, L = 1 m and x = 1 m from the toe. Find peak pressure.",
        "options": [
          "80 kPa",
          "60 kPa",
          "30 kPa"
        ],
        "answer": "80 kPa",
        "explanation": "Here x is less than B/3. The triangular compression zone is 3 m wide, so qmax = 2 × 120/(3 × 1) = 80 kPa."
      },
      {
        "id": "base-contact-2",
        "prompt": "At e = B/6, how does minimum contact pressure compare to average pressure?",
        "options": [
          "It equals the average",
          "It is zero",
          "It is twice the average"
        ],
        "answer": "It is zero",
        "explanation": "The factor multiplying average pressure on the unloaded edge is 1 − 6e/B, which becomes zero."
      }
    ]
  }
]);
