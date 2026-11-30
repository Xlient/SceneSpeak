export type RequestPart = "place" | "person" | "goal" | "detail";

export interface RequestCheck {
  part: RequestPart;
  label: string;
  done: boolean;
  tip: string;
}

const PLACES = [
  "airport", "bakery", "bank", "bar", "bathroom", "beach", "bus", "café", "cafe", "cinema", "clinic", "coffee shop", "counter", "doctor",
  "gym", "hairdresser", "home", "hospital", "hostel", "hotel", "house", "kitchen", "library", "market", "museum", "office", "park",
  "pharmacy", "post office", "reception", "restaurant", "salon", "school", "shop", "station", "store", "street", "supermarket", "taxi",
  "train", "university",
];
const PEOPLE = [
  "baker", "barista", "boss", "cashier", "classmate", "clerk", "colleague", "doctor", "driver", "friend", "guide", "host", "landlord",
  "neighbor", "neighbour", "nurse", "officer", "pharmacist", "receptionist", "seller", "server", "shopkeeper", "staff", "stranger",
  "teacher", "vendor", "waiter", "waitress",
];
const GOALS = [
  "ask", "book", "borrow", "buy", "cancel", "change", "check in", "check out", "complain", "exchange", "explain", "find", "get", "greet",
  "introduce", "invite", "make", "meet", "open", "order", "pay", "rent", "reserve", "return", "say", "sign up", "talk",
];
const DETAIL_MIN_WORDS = 7;

const words = (text: string): string[] => text.toLowerCase().match(/[\p{L}\p{N}']+/gu) ?? [];

const mentions = (text: string, terms: readonly string[]): boolean => {
  const lower = ` ${words(text).join(" ")} `;
  // Allow simple plurals and -ing/-ed forms ("ordering", "neighbours").
  return terms.some((term) => new RegExp(` ${term}(s|es|ing|ed|ping|ting)? `, "u").test(lower));
};

/** Checks a lesson request for the four things that make Gemini write a specific, useful role-play. */
export const coachLessonRequest = (text: string): readonly RequestCheck[] => {
  const hasPlace = mentions(text, PLACES) || /\b(at|in) (a|an|the|my) \p{L}+/iu.test(text);
  return [
    { part: "place", label: "Where it happens", done: hasPlace, tip: "Say where you are, like “at a hotel” or “at the bank”." },
    { part: "person", label: "Who you talk to", done: mentions(text, PEOPLE), tip: "Say who you're talking to, like “the receptionist” or “a waiter”." },
    { part: "goal", label: "What you need to do", done: mentions(text, GOALS), tip: "Say what you want to do, like “order”, “ask for” or “pay”." },
    {
      part: "detail",
      label: "One specific detail",
      done: words(text).length >= DETAIL_MIN_WORDS || /\d/.test(text),
      tip: "Add one detail, like what you're buying, a time, or a problem to sort out.",
    },
  ];
};

export interface RequestDraft {
  place: string;
  person: string;
  goal: string;
}

const tidy = (text: string): string => text.trim().replace(/\s+/g, " ").replace(/[.!?]+$/, "");

/** Turns the three guided answers into one request sentence; blank answers are left out. */
export const composeLessonRequest = ({ place, person, goal }: RequestDraft): string => {
  const [where, who, what] = [tidy(place), tidy(person), tidy(goal)];
  const setting = [where && `At ${where.replace(/^(at|in)\s+/i, "")}`, who && `talking to ${who.replace(/^(to)\s+/i, "")}`].filter(Boolean).join(", ");
  if (!what) return setting;
  return setting ? `${setting}: ${what}` : what.charAt(0).toUpperCase() + what.slice(1);
};
