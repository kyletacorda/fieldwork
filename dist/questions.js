const subjects = [
  { name: 'Applied mathematics', icon: '∑', group: 'Math, surveying & construction' },
  { name: 'Surveying', icon: '⌖', group: 'Math, surveying & construction' },
  { name: 'Transportation & highways', icon: '≋', group: 'Math, surveying & construction' },
  { name: 'Construction management', icon: '▤', group: 'Math, surveying & construction' },
  { name: 'Hydraulics', icon: '≈', group: 'Hydraulics & geotechnical engineering' },
  { name: 'Geotechnical engineering', icon: '▱', group: 'Hydraulics & geotechnical engineering' },
  { name: 'Structural analysis & design', icon: '△', group: 'Structural analysis & design' }
];

const round = value => Number(value.toFixed(3));
const templates = [
  [0, n => [`Find the derivative of y = ${n}x² + 2x at x = 3.`, 6*n+2, [6*n, 3*n+2, 9*n+2], `Differentiate to get 2(${n})x + 2. Substitute x = 3.`]],
  [0, n => [`Evaluate the definite integral of ${n}x from x = 0 to x = 4.`, 8*n, [4*n, 16*n, 2*n], `The antiderivative is ${n}x²/2. Evaluate at 4 and subtract its value at 0.`]],
  [0, n => [`Two perpendicular forces have magnitudes ${3*n} kN and ${4*n} kN. Find the resultant magnitude in kN.`, 5*n, [7*n, 6*n, n], 'Use the Pythagorean theorem to combine perpendicular components.']],
  [1, n => [`A benchmark elevation is ${100+n} m. The backsight is 1.75 m and the foresight is 1.25 m. Find the next point elevation in m.`, 100+n+.5, [100+n-.5, 100+n+3, 100+n-3], 'Add the backsight to obtain the height of instrument, then subtract the foresight.']],
  [1, n => [`A slope distance has a horizontal component of ${4*n} m and a vertical component of ${3*n} m. Find the slope distance in m.`, 5*n, [7*n, 6*n, n], 'The slope distance is the hypotenuse of the right triangle formed by the two components.']],
  [1, n => [`A line runs N ${5+n}° W. What is its clockwise azimuth from north in degrees?`, 355-n, [5+n, 175-n, 185+n], 'A northwest quadrant bearing lies west of north. Subtract the bearing angle from 360°.']],
  [2, n => [`Traffic travels at ${10+n} m/s. Find the perception–reaction distance in m for a 2 s reaction time.`, 2*(10+n), [10+n, 3*(10+n), (10+n)/2], 'Multiply speed by reaction time. Braking distance begins after the reaction interval.']],
  [2, n => [`A road rises ${n} m over a horizontal distance of 200 m. Find the grade in percent.`, n/2, [n, n/4, 2*n], 'Grade in percent equals rise divided by horizontal run, multiplied by 100.']],
  [2, n => [`Uniform traffic has a density of ${10+n} vehicles/km and a space mean speed of 50 km/h. Find flow in vehicles/hour.`, 50*(10+n), [25*(10+n), 60*(10+n), 100*(10+n)], 'Flow equals density times space mean speed. The kilometer units cancel.']],
  [3, n => [`Activities A (${n} days) and B (${n+2} days) run in parallel. Activity C (4 days) starts when both finish. Find the earliest finish in days from project start.`, n+6, [n+4, 2*n+6, n+2], 'C must wait for B, the longer predecessor. Add 4 days to the finish of B.']],
  [3, n => [`An activity has an early start of day ${n} and a late start of day ${n+3}. What is its total float in days?`, 3, [0, 6, 9], 'Total float equals late start minus early start.']],
  [3, n => [`A crew installs ${n*12} m of pipe in 6 hours at a steady rate. Find its productivity in m/hour.`, 2*n, [n, 3*n, 6*n], 'Divide installed length by total time worked.']],
  [4, n => [`At ${n} m below a still water surface, find the gauge pressure in kPa. Use γ = 9.81 kN/m³.`, round(9.81*n), [round(19.62*n), round(4.905*n), round(9.81*(n+1))], 'Hydrostatic gauge pressure equals water unit weight times vertical depth.']],
  [4, n => [`Water flows steadily through a pipe. The upstream area is ${2*n/100} m², the downstream area is ${n/100} m², and upstream speed is 2 m/s. Find downstream speed in m/s.`, 4, [1, 2, 8], 'The continuity equation gives A₁V₁ = A₂V₂. Halving area doubles speed.']],
  [4, n => [`A fully submerged object displaces ${n} m³ of water. Compute buoyant force in kN using γ = 9.81 kN/m³.`, round(9.81*n), [round(4.905*n), round(19.62*n), round(9.81*(n+2))], 'By Archimedes’ principle, buoyancy equals the weight of the displaced water.']],
  [4, n => [`A rectangular open channel is ${n} m wide and flows at 2 m depth. Find the hydraulic radius in m, rounded to three decimals.`, round(2*n/(n+4)), [round(2*n/(n+2)), 2, n], 'Divide the flow area by the wetted perimeter. The wetted perimeter includes the bottom and both sides.']],
  [5, n => [`At a point in saturated soil, the total vertical stress is ${100+5*n} kPa and pore water pressure is 40 kPa. Find the effective vertical stress in kPa.`, 60+5*n, [140+5*n, 100+5*n, 80+5*n], 'Effective stress equals total stress minus pore water pressure.']],
  [5, n => [`A moist soil sample has a mass of ${12*n} g. After oven drying it has a mass of ${10*n} g. Find the gravimetric water content in percent.`, 20, [16.667, 25, 120], 'Subtract the dry mass from the moist mass, then divide the water mass by the dry mass and multiply by 100.']],
  [5, n => [`A soil specimen has a total volume of ${10*n} cm³ and a void volume of ${4*n} cm³. Find its void ratio to three decimals.`, .667, [.4, .6, 1.5], 'Void ratio is void volume divided by solids volume. Solids volume is total volume minus void volume.']],
  [5, n => [`Water flows through a soil column of length ${n} m under a head difference of ${n/2} m. If hydraulic conductivity is 0.004 m/s, find Darcy velocity in m/s.`, .002, [.004, .008, .001], 'Multiply hydraulic conductivity by the hydraulic gradient, which is head difference divided by length.']],
  [6, n => [`A simply supported beam spans 8 m and carries a central point load of ${4*n} kN. Find maximum bending moment in kN·m.`, 8*n, [4*n, 16*n, 32*n], 'Each support reaction is half the load. Multiply one reaction by half the span to get the midspan moment.']],
  [6, n => [`A cantilever beam is ${n} m long and carries a 6 kN point load at its free end. Find the magnitude of the fixed-end moment in kN·m.`, 6*n, [3*n, 12*n, 6*n*n], 'Take moments about the fixed support. Multiply the load by its full lever arm.']],
  [6, n => [`A simply supported beam spans 4 m and carries a uniform load of ${2*n} kN/m over its full length. Find one vertical support reaction in kN.`, 4*n, [2*n, 8*n, 16*n], 'Multiply the distributed load by the span to obtain the total load. Symmetry divides that load equally between the supports.']],
  [6, n => [`An axially loaded bar carries ${20*n} kN in tension. Its cross-sectional area is 200 mm². Find its average normal stress in MPa.`, 100*n, [10*n, 20*n, 200*n], 'Divide force in newtons by area in square millimeters. One N/mm² equals one MPa.']]
];

function makeQuestion(templateIndex, variant) {
  const [topic, build] = templates[templateIndex];
  const [prompt, answer, alternatives, explanation] = build(variant);
  const options = [...alternatives];
  options.splice((templateIndex + variant) % 4, 0, answer);
  return { id: `${templateIndex}-${variant}`, topic, prompt, answer, options, explanation };
}
