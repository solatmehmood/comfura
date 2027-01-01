// Sample starting points; the buyer can change every quantity.
export const PACKS: { name: string; note: string; items: Record<string, number> }[] = [
  { name: "Small team", note: "For about 5 people", items: { "CF-ST-02": 5, "CF-EX-03": 1, "CF-VS-01": 2 } },
  { name: "Growing office", note: "For about 15 people", items: { "CF-EG-04": 15, "CF-EX-02": 2, "CF-VS-01": 4 } },
  { name: "Meeting room", note: "Seating for 8", items: { "CF-VS-02": 8 } },
];


// Who the order is for. Shown as tabs on the home page and sent with the WhatsApp quote.
export const BUYERS = [
  { id: "office", name: "Office", title: "Buying chairs for your whole office?", image: "pack-office", points: ["Staff and manager chairs", "Meeting room seating", "Visitor chairs for reception"] },
  { id: "school", name: "School", title: "Chairs for your school", image: "pack-school", points: ["Computer lab chairs", "Staff room seating", "Chairs for the admin office"] },
  { id: "college", name: "College", title: "Chairs for your college or university", image: "pack-college", points: ["Computer lab and library chairs", "Faculty room seating", "Seminar room chairs"] },
  { id: "hospital", name: "Hospital", title: "Chairs for your hospital or clinic", image: "pack-hospital", points: ["Reception and waiting area seating", "Doctor and consultation room chairs", "Admin staff chairs"] },
  { id: "cafe", name: "Cafe", title: "Chairs for your cafe or restaurant", image: "pack-cafe", points: ["Guest seating", "Counter and office chairs", "Waiting area chairs"] },
  { id: "home", name: "Home", title: "Chairs for home and study", image: "pack-home", points: ["Work from home chairs", "Study chairs for students", "Computer desk seating"] },
  { id: "other", name: "Other", title: "Something else in mind?", image: "pack-other", points: ["Tell us the place and quantity", "Mix different models", "Ask about other colours"] },
];
