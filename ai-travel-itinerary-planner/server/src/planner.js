const destinationData = {
  jaipur: {
    label: "Jaipur",
    places: [
      { name: "Amber Fort", type: "Heritage", time: "9:00 AM", duration: "2 hours", cost: 500, description: "Explore the hilltop fort, courtyards and palace architecture." },
      { name: "Hawa Mahal", type: "Heritage", time: "11:30 AM", duration: "1 hour", cost: 200, description: "See Jaipur's iconic honeycomb facade and old-city streets." },
      { name: "City Palace", type: "Culture", time: "1:00 PM", duration: "2 hours", cost: 700, description: "Discover royal collections, courtyards and local history." },
      { name: "Jantar Mantar", type: "Culture", time: "3:30 PM", duration: "1 hour", cost: 250, description: "Visit the historic astronomical observatory." },
      { name: "Nahargarh viewpoint", type: "Nature", time: "5:00 PM", duration: "1.5 hours", cost: 150, description: "Enjoy panoramic views over the Pink City." },
      { name: "Johari Bazaar", type: "Shopping", time: "11:00 AM", duration: "1.5 hours", cost: 0, description: "Browse traditional crafts, textiles and jewellery." },
      { name: "Central Park walk", type: "Nature", time: "7:30 AM", duration: "1 hour", cost: 0, description: "Start the day with a relaxed green-space walk." }
    ]
  },
  goa: {
    label: "Goa",
    places: [
      { name: "Basilica of Bom Jesus", type: "Culture", time: "9:00 AM", duration: "1.5 hours", cost: 0, description: "Explore a landmark of Old Goa's heritage." },
      { name: "Fontainhas Latin Quarter", type: "Culture", time: "11:00 AM", duration: "1.5 hours", cost: 0, description: "Walk colourful lanes with Portuguese-influenced architecture." },
      { name: "Dona Paula viewpoint", type: "Nature", time: "2:30 PM", duration: "1 hour", cost: 0, description: "Pause at a scenic coastal viewpoint." },
      { name: "Miramar Beach", type: "Nature", time: "4:00 PM", duration: "1.5 hours", cost: 0, description: "Enjoy a relaxed beachside break." },
      { name: "Local seafood café", type: "Food", time: "7:00 PM", duration: "1 hour", cost: 650, description: "Try regional Goan flavours; check menus before ordering." },
      { name: "Kayaking experience", type: "Adventure", time: "9:00 AM", duration: "2 hours", cost: 1200, description: "Optional guided water activity; confirm season and availability." },
      { name: "Anjuna flea-market area", type: "Shopping", time: "3:00 PM", duration: "1.5 hours", cost: 0, description: "Browse crafts and souvenirs when the market is operating." }
    ]
  },
  manali: {
    label: "Manali",
    places: [
      { name: "Hadimba Devi Temple", type: "Culture", time: "9:00 AM", duration: "1 hour", cost: 0, description: "Visit a cedar-forest temple known for its distinctive architecture." },
      { name: "Old Manali lanes", type: "Food", time: "11:00 AM", duration: "1.5 hours", cost: 450, description: "Explore cafés and small local shops." },
      { name: "Vashisht hot springs area", type: "Culture", time: "1:00 PM", duration: "1 hour", cost: 0, description: "Discover the village and its traditional temple area." },
      { name: "Solang Valley", type: "Adventure", time: "9:00 AM", duration: "3 hours", cost: 1000, description: "Mountain scenery and seasonal adventure options; check conditions." },
      { name: "Beas riverside walk", type: "Nature", time: "4:00 PM", duration: "1 hour", cost: 0, description: "Take a scenic, unhurried walk in permitted areas." },
      { name: "Himalayan local meal", type: "Food", time: "7:00 PM", duration: "1 hour", cost: 500, description: "Try a local meal at a well-reviewed restaurant." },
      { name: "Mall Road", type: "Shopping", time: "5:00 PM", duration: "1.5 hours", cost: 0, description: "Browse local goods and pick up souvenirs." }
    ]
  },
  delhi: {
    label: "Delhi",
    places: [
      { name: "Humayun's Tomb", type: "Heritage", time: "9:00 AM", duration: "1.5 hours", cost: 400, description: "Explore Mughal gardens and monumental architecture." },
      { name: "India Gate", type: "Culture", time: "11:00 AM", duration: "45 minutes", cost: 0, description: "Visit the central ceremonial boulevard area." },
      { name: "National Museum area", type: "Culture", time: "12:30 PM", duration: "2 hours", cost: 300, description: "Explore art and history collections; verify opening times." },
      { name: "Chandni Chowk food walk", type: "Food", time: "3:00 PM", duration: "2 hours", cost: 700, description: "Sample classic street-food flavours from busy market lanes." },
      { name: "Lodhi Garden", type: "Nature", time: "7:30 AM", duration: "1 hour", cost: 0, description: "Enjoy a morning walk among historic tombs and greenery." },
      { name: "Dilli Haat", type: "Shopping", time: "5:00 PM", duration: "1.5 hours", cost: 200, description: "Browse regional crafts and food stalls." },
      { name: "Adventure activity centre", type: "Adventure", time: "10:00 AM", duration: "2 hours", cost: 900, description: "Optional indoor activity; check current operator and prices." }
    ]
  }
};

const interestMap = {
  adventure: ["Adventure"],
  nature: ["Nature"],
  history: ["Heritage", "Culture"],
  culture: ["Culture", "Heritage"],
  food: ["Food"],
  shopping: ["Shopping"]
};

function daysBetween(start, end) {
  const a = new Date(`${start}T12:00:00Z`);
  const b = new Date(`${end}T12:00:00Z`);
  return Math.max(1, Math.min(14, Math.round((b - a) / 86400000) + 1));
}
function money(value) {
  return Math.round(value);
}
function formatDate(date) {
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
}

export function generatePlan(input) {
  const { destination, startDate, endDate, budget, interests, groupType, pace } = input;
  const dayCount = daysBetween(startDate, endDate);
  const key = destination.toLowerCase().trim();
  const known = destinationData[key];
  const places = known?.places ?? [
    { name: `${destination} city highlights`, type: "Culture", time: "9:30 AM", duration: "2 hours", cost: 300, description: `Explore a well-known landmark in ${destination}; confirm opening times locally.` },
    { name: `Local food experience in ${destination}`, type: "Food", time: "1:00 PM", duration: "1 hour", cost: 500, description: "Choose a popular local eatery and check the current menu." },
    { name: `Scenic area around ${destination}`, type: "Nature", time: "4:00 PM", duration: "1.5 hours", cost: 150, description: "Look for a public garden, waterfront or viewpoint nearby." },
    { name: `Local market in ${destination}`, type: "Shopping", time: "5:30 PM", duration: "1 hour", cost: 0, description: "Browse local crafts and everyday markets." },
    { name: `Heritage stop in ${destination}`, type: "Heritage", time: "10:00 AM", duration: "1.5 hours", cost: 250, description: "Choose a local museum, monument or cultural attraction." },
    { name: `Outdoor activity in ${destination}`, type: "Adventure", time: "9:00 AM", duration: "2 hours", cost: 700, description: "Select a reputable activity operator and verify safety requirements." }
  ];

  const wanted = new Set((interests || []).flatMap(item => interestMap[String(item).toLowerCase()] || []));
  let filtered = wanted.size ? places.filter(place => wanted.has(place.type)) : places;
  if (filtered.length < 2) filtered = places;
  const dailyCount = pace === "Relaxed" ? 2 : pace === "Packed" ? 4 : 3;
  const itinerary = [];
  for (let i = 0; i < dayCount; i++) {
    const date = new Date(`${startDate}T12:00:00Z`);
    date.setUTCDate(date.getUTCDate() + i);
    const selected = Array.from({ length: dailyCount }, (_, j) => filtered[(i * dailyCount + j) % filtered.length]);
    itinerary.push({
      day: i + 1,
      date: formatDate(date),
      title: ["Discover the highlights", "Culture, food & local life", "Scenic moments", "Explore at your own pace"][i % 4],
      activities: selected.map((place, j) => ({
        ...place,
        id: `${i + 1}-${j + 1}`,
        note: groupType === "Family" && place.type === "Adventure"
          ? "Check age limits and safety requirements for family members."
          : "Suggested activity — verify current opening times, entry fees and local travel time."
      }))
    });
  }

  const shares = { stay: 0.32, transport: 0.28, food: 0.16, activities: 0.14, buffer: 0.10 };
  const costs = Object.fromEntries(Object.entries(shares).map(([name, share]) => [name, money(budget * share)]));
  const perDay = Math.round(budget / dayCount);
  const estimatedActivities = itinerary.reduce((sum, day) => sum + day.activities.reduce((s, a) => s + (a.cost || 0), 0), 0);
  const warnings = [];
  if (estimatedActivities > costs.activities) warnings.push("Selected activity entry costs may exceed the activity allocation. Review the plan before travelling.");
  if (budget < dayCount * 2500) warnings.push("This is a tight illustrative budget for the trip length. Consider low-cost stays, public transport and free attractions.");
  if (!known) warnings.push("This destination uses a generic demo template. Add verified local places and live data before real travel.");
  return {
    mode: "demo",
    destination,
    dates: { startDate, endDate, dayCount },
    groupType,
    pace,
    interests,
    budget: money(budget),
    perDayBudget: perDay,
    budgetBreakdown: costs,
    itinerary,
    warnings,
    tips: [
      "Compare transport and accommodation options before paying.",
      "Keep the contingency buffer for unexpected costs.",
      "Verify opening hours, entry fees, local conditions and travel times with official sources."
    ],
    disclaimer: "Demo prototype: recommendations and cost figures are illustrative, not live prices or verified bookings. No reservations have been made."
  };
}
