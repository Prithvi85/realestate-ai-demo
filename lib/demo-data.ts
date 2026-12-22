import { matchUsLocationFromText } from "@/lib/us-locations";

export type QualificationStatus = "Unqualified" | "In Progress" | "Qualified";

export type BookingStatus =
  | "No Request"
  | "Awaiting Confirmation"
  | "Confirmed"
  | "Reassigned";

export interface PropertyListing {
  id: string;
  title: string;
  shortName: string;
  type: "2BHK" | "3BHK" | "4BHK";
  area: string;
  price: string;
  priceNumeric: number;
  size: string;
  availability: string;
  status: "Available" | "Limited";
  parking: string;
  highlights: string[];
  agent: string;
  accentColor: string;
}

export interface ViewingSlot {
  id: string;
  day: string;
  dateLabel: string;
  time: string;
  agent: string;
  propertyType?: string;
}

export interface LeadProfile {
  name: string;
  channel: string;
  enquiryTime: string;
  budget: string | null;
  preferredArea: string | null;
  moveInTimeline: string | null;
  interestedPropertyId: string | null;
  score: number;
  qualificationStatus: QualificationStatus;
  selectedSlotId: string | null;
  bookingStatus: BookingStatus;
  assignedAgent: string;
}

export interface CrmLogEntry {
  id: string;
  timestamp: string;
  title: string;
  detail: string;
  category: "system" | "ai" | "qualification" | "booking" | "agent";
}

export interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: string;
  chips?: string[];
  showSlots?: boolean;
  meta?: string;
}

export const APPROVED_PROPERTIES: PropertyListing[] = [
  {
    id: "marina-2bhk",
    title: "2BHK Marina View Apartment",
    shortName: "2BHK Marina View",
    type: "2BHK",
    area: "Harbor Marina",
    price: "$420,000",
    priceNumeric: 420000,
    size: "1,180 sq ft",
    availability: "Ready to Move",
    status: "Available",
    parking: "1 covered EV-ready parking bay included",
    highlights: [
      "Full marina balcony & floor-to-ceiling glass",
      "1 covered EV-ready parking bay included",
      "Pool, gym, and 24/7 concierge access",
    ],
    agent: "Elena Rostova",
    accentColor: "bg-indigo-600",
  },
  {
    id: "downtown-3bhk",
    title: "3BHK Downtown Loft",
    shortName: "3BHK Downtown Loft",
    type: "3BHK",
    area: "Downtown District",
    price: "$685,000",
    priceNumeric: 685000,
    size: "1,840 sq ft",
    availability: "Available in 30 days",
    status: "Limited",
    parking: "2 underground tandem parking spaces included",
    highlights: [
      "Double-height living room & private terrace",
      "2 underground tandem parking spaces included",
      "Walking distance to Metro & Financial Hub",
    ],
    agent: "Marcus Chen",
    accentColor: "bg-slate-900",
  },
  {
    id: "garden-4bhk",
    title: "4BHK Garden Villa",
    shortName: "4BHK Garden Villa",
    type: "4BHK",
    area: "Oakwood Estates",
    price: "$960,000",
    priceNumeric: 960000,
    size: "3,120 sq ft",
    availability: "Ready to Move",
    status: "Available",
    parking: "Private 2-car enclosed garage + driveway",
    highlights: [
      "Landscaped private garden & outdoor pergola",
      "Private 2-car enclosed garage + driveway",
      "Gated community near top international schools",
    ],
    agent: "Elena Rostova",
    accentColor: "bg-emerald-600",
  },
];

export const VIEWING_SLOTS: ViewingSlot[] = [
  {
    id: "slot-1",
    day: "Tomorrow",
    dateLabel: "Wed, 23 Dec",
    time: "10:30 AM",
    agent: "Elena Rostova",
  },
  {
    id: "slot-2",
    day: "Tomorrow",
    dateLabel: "Wed, 23 Dec",
    time: "2:00 PM",
    agent: "Marcus Chen",
  },
  {
    id: "slot-3",
    day: "Thursday",
    dateLabel: "Thu, 24 Dec",
    time: "11:00 AM",
    agent: "Elena Rostova",
  },
  {
    id: "slot-4",
    day: "Thursday",
    dateLabel: "Thu, 24 Dec",
    time: "4:30 PM",
    agent: "Marcus Chen",
  },
];

export const BUDGET_CHIPS = [
  "$400k – $550k",
  "$550k – $800k",
  "$800k – $1.2M",
];

export const AREA_CHIPS = [
  "Harbor Marina",
  "Downtown District",
  "Oakwood Estates",
];

export const TIMELINE_CHIPS = [
  "Immediate (Within 30 days)",
  "1–3 Months",
  "3–6 Months",
];

export function formatTimeNow(): string {
  const now = new Date();
  return now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function createInitialLead(): LeadProfile {
  return {
    name: "After-Hours Web Lead #408",
    channel: "Web Chat Widget",
    enquiryTime: "10:42 PM",
    budget: null,
    preferredArea: null,
    moveInTimeline: null,
    interestedPropertyId: null,
    score: 10,
    qualificationStatus: "Unqualified",
    selectedSlotId: null,
    bookingStatus: "No Request",
    assignedAgent: "Elena Rostova",
  };
}

export function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: "msg-welcome",
      sender: "ai",
      text: "Hi there! I'm PropAI, the 24/7 property assistant. Even though our office is closed for the evening, I can share verified details on our 3 approved listings and book your viewing directly into an agent's calendar.\n\nHow can I help you tonight?",
      timestamp: "10:42 PM",
      chips: [
        "What's the price for the 2BHK?",
        "Is parking included?",
        "I'd like to book a viewing",
      ],
      meta: "After-hours auto-response • Grounded in approved listings",
    },
  ];
}

export function createInitialLogs(): CrmLogEntry[] {
  return [
    {
      id: "log-init-1",
      timestamp: "10:42 PM",
      title: "Enquiry received after hours",
      detail: "Visitor opened chat widget on Listings portal outside office hours (9 AM – 6 PM).",
      category: "system",
    },
    {
      id: "log-init-2",
      timestamp: "10:42 PM",
      title: "PropAI assistant engaged",
      detail: "Instant response dispatched with 3 approved listing records loaded.",
      category: "ai",
    },
  ];
}

export function computeScore(lead: LeadProfile): {
  score: number;
  status: QualificationStatus;
} {
  let score = 10;
  if (lead.interestedPropertyId) score += 10;
  if (lead.budget) score += 25;
  if (lead.preferredArea) score += 25;
  if (lead.moveInTimeline) score += 30;

  if (lead.budget && lead.preferredArea && lead.moveInTimeline) {
    return { score: Math.min(100, score), status: "Qualified" };
  }
  if (lead.budget || lead.preferredArea || lead.moveInTimeline) {
    return { score: Math.min(85, score), status: "In Progress" };
  }
  return { score, status: "Unqualified" };
}

export function detectBudget(text: string): string | null {
  const lower = text.toLowerCase();
  if (lower.includes("400k") || lower.includes("500k") || lower.includes("550k")) {
    return "$400k – $550k";
  }
  if (lower.includes("600k") || lower.includes("700k") || lower.includes("800k") || lower.includes("550k – $800k")) {
    return "$550k – $800k";
  }
  if (lower.includes("900k") || lower.includes("1m") || lower.includes("1.2m") || lower.includes("million")) {
    return "$800k – $1.2M";
  }
  const numMatch = lower.match(/\$?\s*(\d{3})\s*k/);
  if (numMatch) {
    const val = parseInt(numMatch[1], 10);
    if (val <= 550) return "$400k – $550k";
    if (val <= 800) return "$550k – $800k";
    return "$800k – $1.2M";
  }
  return null;
}

export function detectArea(text: string): string | null {
  const lower = text.toLowerCase();
  if (lower.includes("preferred area:")) {
    return text.replace(/preferred area:\s*/i, "").trim();
  }
  if (lower.includes("marina") || lower.includes("harbor") || lower.includes("2bhk")) {
    return "Harbor Marina";
  }
  if (lower.includes("downtown") || lower.includes("loft") || lower.includes("3bhk")) {
    return "Downtown District";
  }
  if (lower.includes("oakwood") || lower.includes("garden") || lower.includes("villa") || lower.includes("4bhk")) {
    return "Oakwood Estates";
  }
  const zipMatch = text.match(/\b(\d{5})\b/);
  if (zipMatch) {
    return `US ZIP ${zipMatch[1]}`;
  }
  if (lower.includes("countryside") || lower.includes("rural") || lower.includes("town")) {
    return text.trim();
  }
  return matchUsLocationFromText(text);
}

export function detectTimeline(text: string): string | null {
  const lower = text.toLowerCase();
  if (
    lower.includes("immediate") ||
    lower.includes("asap") ||
    lower.includes("now") ||
    lower.includes("30 day") ||
    lower.includes("this month") ||
    lower.includes("within 30")
  ) {
    return "Immediate (Within 30 days)";
  }
  if (lower.includes("1–3") || lower.includes("1-3") || lower.includes("next month") || lower.includes("2 month") || lower.includes("quarter")) {
    return "1–3 Months";
  }
  if (lower.includes("3–6") || lower.includes("3-6") || lower.includes("6 month") || lower.includes("later") || lower.includes("next year")) {
    return "3–6 Months";
  }
  return null;
}

export function detectProperty(text: string): PropertyListing | null {
  const lower = text.toLowerCase();
  if (lower.includes("2bhk") || lower.includes("marina")) {
    return APPROVED_PROPERTIES[0];
  }
  if (lower.includes("3bhk") || lower.includes("downtown") || lower.includes("loft")) {
    return APPROVED_PROPERTIES[1];
  }
  if (lower.includes("4bhk") || lower.includes("garden") || lower.includes("villa")) {
    return APPROVED_PROPERTIES[2];
  }
  return null;
}

export interface BotProcessResult {
  replyText: string;
  chips?: string[];
  showSlots?: boolean;
  meta: string;
  updatedLead: LeadProfile;
  newLogs: CrmLogEntry[];
}

export function processUserMessage(
  input: string,
  currentLead: LeadProfile
): BotProcessResult {
  const timestamp = formatTimeNow();
  const lower = input.toLowerCase();
  const updatedLead: LeadProfile = { ...currentLead };
  const newLogs: CrmLogEntry[] = [];
  const answerParts: string[] = [];
  let meta = "PropAI qualification engine";

  const matchedProperty = detectProperty(input);
  if (matchedProperty && updatedLead.interestedPropertyId !== matchedProperty.id) {
    updatedLead.interestedPropertyId = matchedProperty.id;
    updatedLead.assignedAgent = matchedProperty.agent;
  }

  // Answer specific approved-listing FAQs first
  if (lower.includes("price") || lower.includes("cost") || lower.includes("how much")) {
    if (matchedProperty) {
      answerParts.push(
        `The approved price for the **${matchedProperty.title}** (${matchedProperty.area}) is **${matchedProperty.price}** for ${matchedProperty.size}. Status: ${matchedProperty.availability}.`
      );
      newLogs.push({
        id: `log-${Date.now()}-price`,
        timestamp,
        title: "Approved listing info shared",
        detail: `Shared verified pricing (${matchedProperty.price}) for ${matchedProperty.title}.`,
        category: "ai",
      });
    } else {
      answerParts.push(
        `Here is our approved pricing:\n• 2BHK Marina View Apartment — **$420,000** (1,180 sq ft)\n• 3BHK Downtown Loft — **$685,000** (1,840 sq ft)\n• 4BHK Garden Villa — **$960,000** (3,120 sq ft)`
      );
      newLogs.push({
        id: `log-${Date.now()}-prices`,
        timestamp,
        title: "Approved listing info shared",
        detail: "Shared verified pricing overview for all 3 approved listings.",
        category: "ai",
      });
    }
    meta = "Grounded in approved listing catalog";
  }

  if (lower.includes("parking") || lower.includes("garage")) {
    if (matchedProperty) {
      answerParts.push(
        `Yes! For the **${matchedProperty.title}**: ${matchedProperty.parking}.`
      );
    } else {
      answerParts.push(
        `Yes, parking is included with all 3 approved properties:\n• 2BHK Marina View: 1 covered EV-ready bay\n• 3BHK Downtown Loft: 2 underground tandem spaces\n• 4BHK Garden Villa: Private 2-car enclosed garage + driveway`
      );
    }
    newLogs.push({
      id: `log-${Date.now()}-parking`,
      timestamp,
      title: "Approved listing info shared",
      detail: "Confirmed parking allocation from verified property specification sheet.",
      category: "ai",
    });
    meta = "Grounded in approved listing catalog";
  }

  if (lower.includes("availability") || lower.includes("ready") || lower.includes("move in")) {
    if (
      !lower.includes("immediate") &&
      !lower.includes("1–3") &&
      !lower.includes("1-3") &&
      !lower.includes("3–6") &&
      !lower.includes("3-6")
    ) {
      answerParts.push(
        `Current approved availability:\n• 2BHK Marina View: **Ready to Move**\n• 3BHK Downtown Loft: **Available in 30 days**\n• 4BHK Garden Villa: **Ready to Move**`
      );
    }
  }

  // Extract 3-step qualification fields
  const detectedBudget = detectBudget(input);
  if (detectedBudget && !updatedLead.budget) {
    updatedLead.budget = detectedBudget;
    newLogs.push({
      id: `log-${Date.now()}-budget`,
      timestamp,
      title: "Budget captured",
      detail: `Lead budget range set to ${detectedBudget}.`,
      category: "qualification",
    });
  }

  const detectedArea = detectArea(input);
  if (detectedArea && !updatedLead.preferredArea && !lower.includes("price for the 2bhk")) {
    updatedLead.preferredArea = detectedArea;
    newLogs.push({
      id: `log-${Date.now()}-area`,
      timestamp,
      title: "Preferred area captured",
      detail: `Preferred location recorded as ${detectedArea}.`,
      category: "qualification",
    });
  }

  const detectedTimeline = detectTimeline(input);
  if (detectedTimeline && !updatedLead.moveInTimeline) {
    updatedLead.moveInTimeline = detectedTimeline;
    newLogs.push({
      id: `log-${Date.now()}-timeline`,
      timestamp,
      title: "Move-in timeline captured",
      detail: `Target move-in window set to ${detectedTimeline}.`,
      category: "qualification",
    });
  }

  const previousStatus = currentLead.qualificationStatus;
  const { score, status } = computeScore(updatedLead);
  updatedLead.score = score;
  updatedLead.qualificationStatus = status;

  if (status === "Qualified" && previousStatus !== "Qualified") {
    newLogs.push({
      id: `log-${Date.now()}-qualified`,
      timestamp,
      title: "Lead qualified",
      detail: `3/3 qualification criteria met (Score: ${score}/100). Unlocked live viewing slots.`,
      category: "qualification",
    });
  }

  // Determine next qualification prompt or viewing slots
  let nextPrompt = "";
  let chips: string[] | undefined;
  let showSlots = false;

  if (!updatedLead.budget) {
    nextPrompt =
      answerParts.length > 0
        ? "To match you with the right unit and unlock viewing times, what is your target **budget range**? (Step 1 of 3)"
        : "I'd be happy to arrange a viewing! First, let me quickly confirm 3 details. What is your target **budget range**? (Step 1 of 3)";
    chips = BUDGET_CHIPS;
  } else if (!updatedLead.preferredArea) {
    nextPrompt = `Got it — budget noted as **${updatedLead.budget}**. Which **preferred area** are you most interested in? (Step 2 of 3)`;
    chips = AREA_CHIPS;
  } else if (!updatedLead.moveInTimeline) {
    nextPrompt = `Great choice! **${updatedLead.preferredArea}** is a popular area. Lastly, what is your **move-in timeline**? (Step 3 of 3)`;
    chips = TIMELINE_CHIPS;
  } else {
    const matched =
      APPROVED_PROPERTIES.find((p) => p.area === updatedLead.preferredArea) ||
      APPROVED_PROPERTIES[0];
    updatedLead.interestedPropertyId = matched.id;
    updatedLead.assignedAgent = matched.agent;

    if (lower.includes("book") || lower.includes("viewing") || previousStatus !== "Qualified") {
      nextPrompt = `You're all set — you've been **pre-qualified** (${score}/100) for our **${matched.title}** (${matched.price}).\n\nPlease select an available viewing slot below to request your tour with ${matched.agent}:`;
    } else {
      nextPrompt = `Thanks for asking! All details above are from our approved property sheet. Ready to lock in your tour? Select a slot below:`;
    }
    showSlots = true;
    meta = "Lead qualified • Live agent calendar unlocked";
  }

  const replyText =
    answerParts.length > 0 ? `${answerParts.join("\n\n")}\n\n${nextPrompt}` : nextPrompt;

  return {
    replyText,
    chips,
    showSlots,
    meta,
    updatedLead,
    newLogs,
  };
}
