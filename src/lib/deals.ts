import type { StaticImageData } from "next/image";
import type { Category } from "./deal-tools";
import afternoonTea from "@/photos/dine-in/afternoon-tea.jpg";
import creamTea from "@/photos/dine-in/cream-tea.jpg";
import curryNaan from "@/photos/dine-in/curry-naan.jpg";
import pasta from "@/photos/dine-in/pasta.jpg";
import pizza from "@/photos/dine-in/pizza.jpg";
import sausages from "@/photos/dine-in/sausages.jpg";
import steak from "@/photos/dine-in/steak.jpg";
import sundayRoast from "@/photos/dine-in/sunday-roast.jpg";
import thali from "@/photos/dine-in/thali.jpg";

export type Deal = {
  id: string;
  title: string;
  category: Category;
  /** Who it's for, e.g. "For two". */
  serves: string;
  includes: string;
  /** Usual price and deal price, in pounds. The % off is worked out from these. */
  was: number;
  now: number;
  photo: StaticImageData;
  photoAlt: string;
  /** True until this is a real offer agreed with a restaurant. Shows a "Sample" label. */
  sample: boolean;
};

/** To add a real deal, replace an entry with the restaurant's details and set `sample` to false. */
export const deals: Deal[] = [
  {
    id: "curry-night",
    title: "Curry night",
    category: "Indian",
    serves: "For two",
    includes: "Two curries, rice and a naan to share.",
    was: 48,
    now: 29,
    photo: curryNaan,
    photoAlt: "Naan bread with a bowl of curry and a small pot of sauce",
    sample: true,
  },
  {
    id: "sunday-roast",
    title: "Sunday roast",
    category: "British",
    serves: "For two",
    includes: "Two roast dinners with vegetables and gravy.",
    was: 44,
    now: 32,
    photo: sundayRoast,
    photoAlt: "Sliced roast meat with gravy, carrots and peas",
    sample: true,
  },
  {
    id: "pasta-and-wine",
    title: "Pasta and wine",
    category: "Italian",
    serves: "For two",
    includes: "Two pasta dishes and a glass of house wine each.",
    was: 52,
    now: 35,
    photo: pasta,
    photoAlt: "Spaghetti in tomato sauce with grated cheese and basil on a dark plate",
    sample: true,
  },
  {
    id: "afternoon-tea",
    title: "Afternoon tea",
    category: "Afternoon tea",
    serves: "For two",
    includes: "Sandwiches, small cakes and a pot of tea each.",
    was: 50,
    now: 34,
    photo: afternoonTea,
    photoAlt: "Small cakes and a fruit tart arranged together",
    sample: true,
  },
  {
    id: "steak-night",
    title: "Steak night",
    category: "British",
    serves: "For two",
    includes: "Two steaks with mash and onion rings.",
    was: 64,
    now: 42,
    photo: steak,
    photoAlt: "Sliced grilled steak with onion rings and a bowl of mash",
    sample: true,
  },
  {
    id: "thali",
    title: "Thali lunch",
    category: "Indian",
    serves: "For one",
    includes: "Curries, rice, bread and salad on one plate.",
    was: 18,
    now: 11.5,
    photo: thali,
    photoAlt: "A steel plate of curries, rice, flatbread and salad",
    sample: true,
  },
  {
    id: "pizza-to-share",
    title: "Pizza to share",
    category: "Italian",
    serves: "For two",
    includes: "One large pizza and two soft drinks.",
    was: 30,
    now: 19,
    photo: pizza,
    photoAlt: "A large pizza with melted cheese, sausage and olives",
    sample: true,
  },
  {
    id: "cream-tea",
    title: "Cream tea",
    category: "Afternoon tea",
    serves: "For two",
    includes: "A scone with jam and cream, and a pot of tea each.",
    was: 22,
    now: 15,
    photo: creamTea,
    photoAlt: "A scone on a plate with small pots of jam and cream",
    sample: true,
  },
  {
    id: "sausages-and-sides",
    title: "Sausages and sides",
    category: "British",
    serves: "For four",
    includes: "A pan of sausages with four sides to share.",
    was: 72,
    now: 49,
    photo: sausages,
    photoAlt: "Sausages in a hot pan on a table with side dishes",
    sample: true,
  },
];

export const hasSamples = deals.some((d) => d.sample);
