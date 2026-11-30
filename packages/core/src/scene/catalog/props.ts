import type { Vec3 } from "../scene-manifest";
import type { PropItem, SlotKind } from "./catalog-types";

export const KAYKIT_DIR = "/assets/kaykit-restaurant";
// Every KayKit glTF points at this shared atlas.
export const KAYKIT_TEXTURE = `${KAYKIT_DIR}/restaurantbits_texture.png`;
const FURNITURE_DIR = "/assets/kaykit-furniture";
const BATHROOM_DIR = "/assets/tiny-treats-bathroom";
const CAFE_DIR = "/assets/tiny-treats-bakery";
const FURNITURE = 0.55;
const CRATE = 0.35;

interface PropSpec {
  file: string;
  label: string;
  tags: readonly string[];
  /** Model-space [width, height, depth] measured from the glTF bounds. */
  raw: Vec3;
  scale: number;
  fits: readonly SlotKind[];
  surface?: boolean;
  rotationY?: number;
}

const scaled = (raw: Vec3, scale: number): Vec3 => [raw[0] * scale, raw[1] * scale, raw[2] * scale];

const kaykitIn = (dir: string) => (id: string, spec: PropSpec): PropItem => {
  const size = scaled(spec.raw, spec.scale);
  return {
    kind: "prop",
    id,
    label: spec.label,
    tags: spec.tags,
    url: `${dir}/${spec.file}.gltf`,
    scale: spec.scale,
    size,
    fits: spec.fits,
    ...(spec.surface ? { surface: size[1] } : {}),
    ...(spec.rotationY !== undefined ? { rotationY: spec.rotationY } : {}),
  };
};

const kaykit = kaykitIn(KAYKIT_DIR);
const furniture = kaykitIn(FURNITURE_DIR);
const bathroom = kaykitIn(BATHROOM_DIR);
const cafe = kaykitIn(CAFE_DIR);

const ON_COUNTER: readonly SlotKind[] = ["counter-top"];
const ON_FLOOR: readonly SlotKind[] = ["floor-left", "floor-right", "back"];

export const KAYKIT_PROPS: readonly PropItem[] = [
  kaykit("counter", { file: "kitchencounter_straight_A", label: "Counter", tags: ["counter", "shop", "kitchen", "bakery", "cafe", "bank", "office"], raw: [2, 1, 2.04], scale: FURNITURE, fits: ["counter", "back"], surface: true }),
  kaykit("work-table", { file: "kitchentable_A", label: "Work table", tags: ["table", "kitchen", "workshop"], raw: [2, 1, 2], scale: FURNITURE, fits: ["counter", "back"], surface: true }),
  kaykit("oven", { file: "oven", label: "Oven", tags: ["bakery", "kitchen", "restaurant"], raw: [2, 2.05, 2.35], scale: FURNITURE, fits: ["back"] }),
  kaykit("cafe-table", { file: "table_round_A_small", label: "Small round table", tags: ["cafe", "restaurant", "table"], raw: [1.5, 1, 1.5], scale: FURNITURE, fits: ON_FLOOR }),
  kaykit("cafe-table-set", { file: "table_round_A_small_decorated", label: "Round table with food", tags: ["cafe", "restaurant", "table", "food"], raw: [1.5, 1.8, 1.5], scale: FURNITURE, fits: ON_FLOOR }),
  kaykit("chair", { file: "chair_A", label: "Chair", tags: ["cafe", "restaurant", "office", "seat"], raw: [0.75, 1.21, 0.8], scale: FURNITURE, fits: ON_FLOOR }),
  kaykit("stool", { file: "chair_stool", label: "Stool", tags: ["cafe", "kitchen", "seat"], raw: [0.75, 0.5, 0.75], scale: FURNITURE, fits: ON_FLOOR }),
  kaykit("crate-buns", { file: "crate_buns", label: "Crate of bread rolls", tags: ["bakery", "bread", "food", "market"], raw: [2, 0.8, 2], scale: CRATE, fits: ON_FLOOR }),
  kaykit("crate-tomatoes", { file: "crate_tomatoes", label: "Crate of tomatoes", tags: ["market", "food", "vegetables"], raw: [2, 0.92, 2], scale: CRATE, fits: ON_FLOOR }),
  kaykit("crate-carrots", { file: "crate_carrots", label: "Crate of carrots", tags: ["market", "food", "vegetables"], raw: [2, 0.94, 2], scale: CRATE, fits: ON_FLOOR }),
  kaykit("crate-cheese", { file: "crate_cheese", label: "Crate of cheese", tags: ["market", "food"], raw: [2, 0.95, 2], scale: CRATE, fits: ON_FLOOR }),
  kaykit("bread-roll", { file: "food_ingredient_bun", label: "Bread roll", tags: ["bakery", "bread", "food"], raw: [0.7, 0.51, 0.7], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("plate", { file: "plate", label: "Plate", tags: ["cafe", "restaurant", "kitchen"], raw: [0.95, 0.1, 0.94], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("bowl", { file: "bowl", label: "Bowl", tags: ["kitchen", "restaurant"], raw: [0.95, 0.3, 0.95], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("jar", { file: "jar_A_medium", label: "Jar", tags: ["kitchen", "bakery", "shop"], raw: [0.5, 0.65, 0.5], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("big-jar", { file: "jar_C_large", label: "Big jar", tags: ["kitchen", "bakery", "shop"], raw: [0.5, 0.75, 0.5], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("menu", { file: "menu", label: "Menu stand", tags: ["cafe", "restaurant", "bakery", "price"], raw: [0.5, 0.8, 0.3], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("cutting-board", { file: "cuttingboard", label: "Cutting board", tags: ["kitchen", "food"], raw: [1.5, 0.15, 1], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("pot", { file: "pot_A", label: "Cooking pot", tags: ["kitchen", "restaurant"], raw: [1.4, 0.5, 1], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("stew", { file: "stew_bowl", label: "Bowl of stew", tags: ["restaurant", "food"], raw: [0.78, 0.37, 0.78], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("burger", { file: "food_burger", label: "Burger", tags: ["restaurant", "cafe", "food"], raw: [0.95, 0.86, 0.94], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("dinner-plate", { file: "food_dinner", label: "Dinner plate", tags: ["restaurant", "food"], raw: [1.03, 0.91, 0.94], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("ketchup", { file: "ketchup", label: "Ketchup bottle", tags: ["restaurant", "cafe"], raw: [0.3, 0.78, 0.3], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("mustard", { file: "mustard", label: "Mustard bottle", tags: ["restaurant", "cafe"], raw: [0.3, 0.78, 0.3], scale: FURNITURE, fits: ON_COUNTER }),
  kaykit("paper-towel", { file: "papertowel", label: "Paper towel roll", tags: ["kitchen"], raw: [0.5, 0.91, 0.5], scale: FURNITURE, fits: ON_COUNTER }),
];

// Nat Kit files are local-only (public/dev-assets is git-ignored) until the author confirms the license.
export const NAT_KIT_DIR = "/dev-assets/nat-kit";

const SIDES: readonly SlotKind[] = ["floor-left", "floor-right"];

export const FURNITURE_PROPS: readonly PropItem[] = [
  furniture("couch", { file: "couch_pillows", label: "Couch", tags: ["home", "living room", "hotel", "lobby", "seat"], raw: [3, 1.22, 1.6], scale: FURNITURE, fits: ["back"] }),
  furniture("armchair", { file: "armchair_pillows", label: "Armchair", tags: ["home", "living room", "hotel", "lobby", "seat"], raw: [1.8, 1.22, 1.6], scale: FURNITURE, fits: ON_FLOOR }),
  furniture("dining-table", { file: "table_medium", label: "Table", tags: ["home", "kitchen", "table", "office", "school"], raw: [2, 1, 2], scale: FURNITURE, fits: ["counter", "back"], surface: true }),
  furniture("coffee-table", { file: "table_low", label: "Coffee table", tags: ["home", "living room", "hotel", "lobby", "table"], raw: [2.4, 0.5, 1.5], scale: FURNITURE, fits: ["counter"], surface: true }),
  furniture("side-table", { file: "table_small", label: "Side table", tags: ["home", "bedroom", "table"], raw: [1, 1, 1], scale: FURNITURE, fits: ON_FLOOR }),
  furniture("cabinet", { file: "cabinet_medium_decorated", label: "Cabinet with ornaments", tags: ["home", "office", "hotel", "shop", "storage"], raw: [2.04, 1.83, 1], scale: FURNITURE, fits: ["back"] }),
  furniture("small-cabinet", { file: "cabinet_small_decorated", label: "Small cabinet", tags: ["home", "bedroom", "office", "storage"], raw: [1.05, 1.62, 1.1], scale: FURNITURE, fits: ON_FLOOR }),
  furniture("floor-lamp", { file: "lamp_standing", label: "Floor lamp", tags: ["home", "living room", "hotel", "lobby", "light"], raw: [1, 2.52, 1], scale: FURNITURE, fits: ON_FLOOR }),
  furniture("table-lamp", { file: "lamp_table", label: "Table lamp", tags: ["home", "bedroom", "office", "hotel", "light"], raw: [1, 1.02, 1], scale: FURNITURE, fits: ON_COUNTER }),
  furniture("photo-frame", { file: "pictureframe_standing_A", label: "Photo frame", tags: ["home", "family", "office"], raw: [0.5, 0.62, 0.38], scale: FURNITURE, fits: ON_COUNTER }),
  furniture("small-cactus", { file: "cactus_small_A", label: "Small potted cactus", tags: ["home", "office", "plant", "shop"], raw: [0.5, 0.55, 0.5], scale: FURNITURE, fits: ON_COUNTER }),
  furniture("potted-cactus", { file: "cactus_medium_A", label: "Potted cactus", tags: ["home", "office", "plant", "shop", "hotel"], raw: [0.88, 0.83, 0.84], scale: FURNITURE, fits: SIDES }),
  furniture("bed", { file: "bed_single_A", label: "Single bed", tags: ["bedroom", "hotel", "hostel", "home", "sleep"], raw: [3, 1, 1.6], scale: FURNITURE, fits: ["back"], rotationY: Math.PI / 2 }),
  furniture("wooden-chair", { file: "chair_B_wood", label: "Wooden chair", tags: ["home", "kitchen", "school", "seat"], raw: [0.75, 1.26, 0.85], scale: FURNITURE, fits: ON_FLOOR }),
];

export const BATHROOM_PROPS: readonly PropItem[] = [
  bathroom("bathtub", { file: "bath", label: "Bathtub", tags: ["bathroom", "hotel", "home", "bath"], raw: [3, 1.61, 2], scale: FURNITURE, fits: ["back"], rotationY: Math.PI / 2 }),
  bathroom("shower", { file: "shower", label: "Shower", tags: ["bathroom", "hotel", "hostel", "gym"], raw: [1.14, 2, 1.18], scale: FURNITURE, fits: ON_FLOOR }),
  bathroom("bathroom-cabinet", { file: "cabinet_bathroom", label: "Bathroom cabinet", tags: ["bathroom", "hotel", "home", "storage"], raw: [2, 1.98, 1.54], scale: FURNITURE, fits: ["back"] }),
  bathroom("potted-plant", { file: "plant", label: "Potted plant", tags: ["plant", "home", "hotel", "office", "shop"], raw: [0.82, 0.64, 0.82], scale: FURNITURE, fits: SIDES }),
  bathroom("bin", { file: "bin", label: "Small bin", tags: ["bathroom", "home", "office"], raw: [0.55, 0.5, 0.55], scale: FURNITURE, fits: SIDES }),
  bathroom("towels", { file: "towel_stacked", label: "Stack of towels", tags: ["bathroom", "hotel", "hostel", "gym", "shop"], raw: [0.8, 0.6, 0.8], scale: FURNITURE, fits: ON_COUNTER }),
  bathroom("toothbrush-cup", { file: "toothbrush_cup_decorated", label: "Toothbrush cup", tags: ["bathroom", "hotel", "home", "pharmacy"], raw: [0.29, 0.7, 0.34], scale: FURNITURE, fits: ON_COUNTER }),
  bathroom("soap-dish", { file: "soap_dish_pink", label: "Soap dish", tags: ["bathroom", "hotel", "pharmacy", "shop"], raw: [0.5, 0.2, 0.3], scale: FURNITURE, fits: ON_COUNTER }),
  bathroom("rubber-duck", { file: "ducky", label: "Rubber duck", tags: ["bathroom", "toy", "home", "shop"], raw: [0.3, 0.4, 0.42], scale: FURNITURE, fits: ON_COUNTER }),
  bathroom("toilet-rolls", { file: "toilet_roll_stack", label: "Toilet rolls", tags: ["bathroom", "shop", "supermarket", "hotel"], raw: [0.6, 0.6, 0.3], scale: FURNITURE, fits: ON_COUNTER }),
  bathroom("candle", { file: "candle", label: "Candle", tags: ["home", "bathroom", "restaurant", "gift"], raw: [0.29, 0.37, 0.29], scale: FURNITURE, fits: ON_COUNTER }),
];

export const CAFE_PROPS: readonly PropItem[] = [
  cafe("coffee-machine", { file: "coffee_machine", label: "Coffee machine", tags: ["cafe", "coffee", "bakery", "restaurant", "kitchen"], raw: [0.94, 1.46, 0.99], scale: FURNITURE, fits: ON_COUNTER }),
  cafe("cash-register", { file: "cash_register", label: "Cash register", tags: ["shop", "cafe", "bakery", "market", "pay", "price"], raw: [0.94, 1.25, 0.87], scale: FURNITURE, fits: ON_COUNTER }),
  cafe("display-case", { file: "display_case_short", label: "Cake display case", tags: ["bakery", "cafe", "cake", "dessert", "shop"], raw: [1, 1.55, 1.35], scale: FURNITURE, fits: ON_FLOOR }),
  cafe("long-display-case", { file: "display_case_long", label: "Long cake display case", tags: ["bakery", "cafe", "cake", "dessert", "shop"], raw: [2, 1.55, 1.35], scale: FURNITURE, fits: ["back"] }),
  cafe("takeaway-cups", { file: "coffee_cup_takeaway_stacked", label: "Takeaway coffee cups", tags: ["cafe", "coffee", "drink", "takeaway"], raw: [0.35, 0.59, 0.34], scale: FURNITURE, fits: ON_COUNTER }),
  cafe("cookie-jar", { file: "cookie_jar", label: "Cookie jar", tags: ["bakery", "cafe", "dessert", "home"], raw: [0.55, 0.76, 0.55], scale: FURNITURE, fits: ON_COUNTER }),
  cafe("pastry-stand", { file: "pastry_stand_A_decorated", label: "Cake stand with pastries", tags: ["bakery", "cafe", "cake", "dessert"], raw: [0.8, 0.53, 0.8], scale: FURNITURE, fits: ON_COUNTER }),
  cafe("mugs", { file: "mug_B_stacked", label: "Stacked mugs", tags: ["cafe", "coffee", "tea", "kitchen", "home"], raw: [0.57, 0.63, 0.42], scale: FURNITURE, fits: ON_COUNTER }),
];
