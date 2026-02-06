const festivals = [
  { name: "Fish Auction & Market", activity: "Community Trade", type: "market" },
  { name: "Kadal Mangalam Blessing", activity: "Traditional Ritual", type: "festival" },
  { name: "Mangrove Kayak Tour", activity: "Eco-Tourism", type: "adventure" },
  { name: "Traditional Net Weaving", activity: "Craft Workshop", type: "craft" },
  { name: "Deep Sea Expedition", activity: "Guided Boating", type: "adventure" },
  { name: "Coastal Cooking Class", activity: "Culinary Experience", type: "food" },
  { name: "Theyyam Performance", activity: "Cultural Heritage", type: "ritual" },
  { name: "Shell Craft Fair", activity: "Local Artisans", type: "market" },
  { name: "Lighthouse Heritage Walk", activity: "Historical Tour", type: "history" }
];

const generateEventsForYear = (year) => {
  const events = {};
  for (let month = 0; month < 12; month++) {
    const eventCount = 6; // Fixed 6 events per month for consistent demo
    const selectedDays = new Set();
    while (selectedDays.size < eventCount) {
      selectedDays.add(Math.floor(Math.random() * 28) + 1);
    }
    selectedDays.forEach(day => {
      const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const randomFest = festivals[Math.floor(Math.random() * festivals.length)];
      events[dateKey] = {
        festival: randomFest.name,
        activity: randomFest.activity,
        tides: { 
            high: `${Math.floor(Math.random() * 12) + 1}:30 AM`, 
            low: `${Math.floor(Math.random() * 12) + 1}:45 PM` 
        },
        traditionScore: Math.floor(Math.random() * 15) + 85
      };
    });
  }
  return events;
};

export const coastalData = generateEventsForYear(2026);