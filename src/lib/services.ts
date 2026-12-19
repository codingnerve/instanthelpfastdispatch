import type { StaticImageData } from "next/image";
import type { Problem } from "./callback";
import boiler from "@/photos/boiler.jpg";
import breakdown from "@/photos/breakdown.jpg";
import drains from "@/photos/drains.jpg";
import locksmith from "@/photos/locksmith.jpg";
import pestControl from "@/photos/pest-control.jpg";
import plumbing from "@/photos/plumbing.jpg";
import windscreen from "@/photos/windscreen.jpg";

export type Service = {
  slug: Problem;
  /** Short name for menus and lists. */
  name: string;
  /** Shortest name, for the menu bar. */
  nav: string;
  /** Who we put you through to, e.g. "a local plumber". */
  who: string;
  /** One line for the home page list. */
  teaser: string;
  headline: string;
  intro: string;
  photo: StaticImageData;
  photoAlt: string;
  /** CSS object-position, so crops keep the subject in view. */
  focus: string;
  problems: string[];
  goodToKnow: string[];
  /** Safety steps to take before help arrives. */
  meanwhile: { title: string; steps: string[]; danger?: string };
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "plumbing",
    name: "Plumbing",
    nav: "Plumbing",
    who: "a local plumber",
    teaser: "Burst pipes, ceiling leaks and toilets that won’t stop filling.",
    headline: "Burst pipe or a bad leak?",
    intro:
      "Turn the water off first if you can. Then ring us, day or night, and we’ll put you through to an available emergency plumber near you.",
    photo: plumbing,
    photoAlt: "A hand tightening a pipe joint beside a hot water cylinder with yellow-handled pliers",
    focus: "60% 35%",
    problems: [
      "Burst pipes and water coming through the ceiling",
      "Toilets that are overflowing or completely blocked",
      "Leaking radiators, valves and pipe joints",
      "A broken stopcock or very low water pressure",
      "Badly blocked kitchen and bathroom sinks",
      "Sudden leaks from an immersion heater or tank",
    ],
    goodToKnow: ["Day and night call-outs", "Independent local plumbers", "Call-out fee explained before work starts"],
    meanwhile: {
      title: "While you wait for the plumber",
      steps: [
        "Turn off the water at the main stopcock. It’s often under the kitchen sink, or where the pipe comes into the house. Turn it clockwise.",
        "If water is near sockets or lights, switch the electricity off at the fuse box, but only if you can reach it without standing in water.",
        "Put buckets under the drips and move what you can out of the way.",
      ],
    },
    faqs: [
      {
        q: "Can I get a plumber late at night?",
        a: "Yes. The line is open 24 hours, including late nights, weekends and bank holidays.",
      },
      {
        q: "Will I know what it costs?",
        a: "The plumber will explain any call-out or hourly charge before work begins. They set the price, not us, so ask for it up front.",
      },
      {
        q: "What will you ask me?",
        a: "Your postcode, what’s leaking, and whether you’ve managed to turn the water off.",
      },
      {
        q: "Can a leak be fixed in one visit?",
        a: "Often, yes. If a part has to be ordered, the plumber can usually stop the leak first and come back to finish.",
      },
      {
        q: "I rent. Should I call you or my landlord?",
        a: "Tell your landlord or letting agent first if you can. If you can’t reach them and water is coming in, turn it off and get help, and keep the receipt.",
      },
    ],
  },
  {
    slug: "locksmith",
    name: "Locksmiths",
    nav: "Locksmiths",
    who: "a local locksmith",
    teaser: "Locked out, a snapped key, or a door that won’t lock tonight.",
    headline: "Locked out, or snapped your key?",
    intro:
      "We’ll connect you with a local locksmith for your house, flat or business. They’ll try to get you in without damaging the door first.",
    photo: locksmith,
    photoAlt: "Keys hanging from the lock of a white front door with a black iron handle",
    focus: "28% 50%",
    problems: [
      "Locked out of a house, flat or office",
      "A key snapped off inside the lock",
      "Jammed uPVC, multipoint and composite doors",
      "Locks that need changing after keys are lost or stolen",
      "Repairs and boarding up after a break-in",
      "Broken patio door, window and garage locks",
    ],
    goodToKnow: ["Non-destructive entry tried first", "Homes, flats and businesses", "Open all night"],
    meanwhile: {
      title: "While you wait for the locksmith",
      steps: [
        "Wait somewhere warm and well lit, such as a neighbour’s house or your car.",
        "If a key has snapped, keep both pieces and don’t push the broken part further in.",
        "Find something that shows your name and address. You’ll usually be asked for it, even if it’s inside.",
      ],
      danger: "If you think someone has broken in and may still be there, don’t go inside. Call 999.",
    },
    faqs: [
      {
        q: "Will the locksmith damage my door?",
        a: "Locksmiths try non-destructive methods first, so the lock and door stay intact whenever that’s possible. If drilling is needed, ask them to explain why before they start.",
      },
      {
        q: "Do I need proof of address?",
        a: "Usually, yes. For your own security, a locksmith will typically ask for ID or proof that you live there once you’re back inside.",
      },
      {
        q: "My uPVC door won’t lock. Can you help tonight?",
        a: "Yes. We can connect you with a locksmith who works on uPVC mechanisms and can help you secure the house overnight.",
      },
      {
        q: "Will I need a new lock?",
        a: "Not always. If the door opens without drilling, the same lock can often stay. If keys were stolen, change it.",
      },
      {
        q: "What should I ask before agreeing?",
        a: "Ask for the full price, including the call-out, labour and any new lock, and whether it’s higher at night.",
      },
    ],
  },
  {
    slug: "boiler",
    name: "Boiler and heating",
    nav: "Boiler",
    who: "a heating engineer",
    teaser: "No heating, no hot water, or a fault code you can’t clear.",
    headline: "No heating or hot water?",
    intro:
      "Tell us what the boiler is doing and where you are. We’ll connect you with an independent Gas Safe registered engineer who covers your postcode.",
    photo: boiler,
    photoAlt: "A grey cat curled up beside a radiator on a cold day",
    focus: "50% 60%",
    problems: [
      "No central heating, or radiators that stay cold",
      "No hot water at all",
      "A leaking boiler, or pressure that keeps dropping",
      "Flashing lights and fault codes",
      "Banging pipes, and pilot or ignition failures",
      "Condensate pipes frozen in winter",
    ],
    goodToKnow: ["Gas work needs a Gas Safe engineer", "Most major boiler brands", "Diagnosis explained up front"],
    meanwhile: {
      title: "While you wait for the engineer",
      steps: [
        "Check the simple things: the thermostat, the timer, and the credit if you’re on a prepayment meter.",
        "Write down the fault code and the pressure reading, so you can tell the engineer.",
        "Leave the boiler’s cover on. Only a Gas Safe registered engineer should open it.",
      ],
      danger:
        "If a carbon monoxide alarm sounds, or people feel sick, dizzy or headachy, get everyone outside into fresh air and call 0800 111 999. If anyone is seriously unwell, call 999.",
    },
    faqs: [
      {
        q: "Are the engineers Gas Safe registered?",
        a: "Engineers we connect you with are required to hold valid Gas Safe registration for gas work. Always ask to see their Gas Safe ID card when they arrive.",
      },
      {
        q: "What if I can smell gas?",
        a: "Don’t use this line. Open the windows, put out any flames, don’t touch light switches, and turn the gas off at the meter if it’s safe. Then go outside and call the National Gas Emergency Service on 0800 111 999.",
      },
      {
        q: "Which boilers are covered?",
        a: "Most major UK brands, including Worcester Bosch, Vaillant, Baxi, Ideal, Viessmann and Glow-worm.",
      },
      {
        q: "Should I reset the boiler?",
        a: "One reset, following the manual, is fine. If it locks out again, leave it off and wait for the engineer.",
      },
      {
        q: "I rent. Who pays for the repair?",
        a: "Landlords are usually responsible for heating and hot water, so tell yours or the letting agent straight away.",
      },
    ],
  },
  {
    slug: "pest-control",
    name: "Pest control",
    nav: "Pest control",
    who: "a pest technician",
    teaser: "Rats, mice, wasps and bed bugs, dealt with quietly.",
    headline: "Rats, wasps or bed bugs?",
    intro:
      "It happens in clean homes too. Tell us what you’ve seen and where, and we’ll connect you with a local pest technician.",
    photo: pestControl,
    photoAlt: "Wasps crowded over a nest in the corner of a ceiling",
    focus: "65% 50%",
    problems: [
      "Rats and mice in kitchens, lofts and walls",
      "Active wasp nests and hornets",
      "Bed bugs in homes and hotels",
      "Fleas, cockroaches and ants",
      "Finding and sealing the gaps they get in by",
      "Urgent call-outs for landlords and commercial kitchens",
    ],
    goodToKnow: ["Ask for a discreet visit", "Homes, landlords and businesses", "Treatment quoted first"],
    meanwhile: {
      title: "While you wait for the technician",
      steps: [
        "Keep children and pets away from the area.",
        "Leave a wasp nest alone. Don’t spray it or block the entrance, and shut nearby windows.",
        "For rats and mice, put food in sealed containers and note where you’ve seen droppings.",
      ],
      danger:
        "If someone who has been stung has trouble breathing, or swelling of the face or throat, call 999 straight away.",
    },
    faqs: [
      {
        q: "Will the neighbours know?",
        a: "Many technicians offer discreet visits for homes and businesses. Ask for one when you call.",
      },
      {
        q: "Is the treatment safe for children and pets?",
        a: "The technician will explain the precautions, including whether you need to stay out of a room, before they treat anything.",
      },
      {
        q: "Can I get help with a wasp nest today?",
        a: "Ring with your postcode and we’ll look for a technician who’s available near you. It depends on who’s free when you call.",
      },
      {
        q: "Will one visit be enough?",
        a: "It can be for a wasp nest. Rats, mice and bed bugs often take more than one visit, so ask what the quote covers.",
      },
      {
        q: "Could the council help?",
        a: "Some councils run their own pest service. It’s worth checking if your problem isn’t urgent.",
      },
    ],
  },
  {
    slug: "drains",
    name: "Blocked drains",
    nav: "Drains",
    who: "a drainage engineer",
    teaser: "Overflowing manholes, foul smells and sewage coming back up.",
    headline: "Drain blocked or backing up?",
    intro:
      "Stop running water, then ring us. We’ll connect you with a local drainage engineer who can clear the blockage and find out what caused it.",
    photo: drains,
    photoAlt: "Rainwater running along a kerb towards a drain in the road",
    focus: "52% 90%",
    problems: [
      "Blocked outside drains and gullies",
      "Sewage backing up and manholes overflowing",
      "Blockages that need high-pressure water jetting",
      "CCTV drain surveys and reports",
      "Slow sinks, showers and baths",
      "Tree roots and collapsed pipes",
    ],
    goodToKnow: ["High-pressure jetting", "CCTV drain surveys", "Price discussed before work starts"],
    meanwhile: {
      title: "While you wait for the engineer",
      steps: [
        "Stop using sinks, showers, toilets and the washing machine. It all ends up in the same pipe.",
        "Keep children and pets away from any sewage, and wash your hands well if you touch it.",
        "Ask next door if they have the same problem. If they do, it may be a shared sewer, and your water company may be responsible for clearing it.",
      ],
    },
    faqs: [
      {
        q: "What is high-pressure jetting?",
        a: "A hose fires water down the pipe hard enough to break up grease, silt and stubborn blockages.",
      },
      {
        q: "Do I need a camera survey?",
        a: "Not always. If the blockage keeps coming back, an engineer can send a camera down to look for cracks, roots or a collapsed pipe.",
      },
      {
        q: "Is an overflowing drain an emergency?",
        a: "Yes, especially if sewage is backing up or getting near your doors. Call straight away.",
      },
      {
        q: "Can I use drain cleaner?",
        a: "It may help a slow sink, but not a blocked outside drain. Tell the engineer if you’ve used any, because it can splash and burn.",
      },
      {
        q: "Who owns the drain?",
        a: "Usually you look after the pipes that serve only your home. Shared pipes usually belong to the water company.",
      },
    ],
  },
  {
    slug: "breakdown",
    name: "Car breakdown",
    nav: "Breakdown",
    who: "a recovery driver",
    teaser: "Flat battery, flat tyre, or going nowhere. No membership needed.",
    headline: "Stranded, or car won’t start?",
    intro:
      "Get yourself somewhere safe first. Then tell us where you are, and we’ll connect you with a recovery driver. You don’t need to be a member of anything.",
    photo: breakdown,
    photoAlt: "A car stopped at the roadside at night as another car’s headlights approach on a wet road",
    focus: "40% 55%",
    problems: [
      "Towing and flatbed recovery for cars and vans",
      "Flat batteries: jump-starts and replacements",
      "Flat tyres, blowouts and wheel changes",
      "The wrong fuel in the tank",
      "Keys locked inside the car",
      "Breakdowns on motorways and A-roads",
    ],
    goodToKnow: ["No membership", "Towing and flatbeds", "Quote before anyone sets off"],
    meanwhile: {
      title: "Stay safe while you wait",
      steps: [
        "Put your hazard lights on, and your sidelights too if it’s dark or foggy.",
        "On a motorway, stop on the hard shoulder or in an emergency area. Get out by the left-hand doors and wait behind the barrier, well away from traffic.",
        "Find your location from a road sign, a marker post or the map on your phone.",
      ],
      danger:
        "If you’ve stopped in a live lane and can’t get out safely, stay in the car with your seatbelt and hazard lights on, and call 999.",
    },
    faqs: [
      {
        q: "Do I need breakdown cover?",
        a: "No. You pay the recovery driver for this job only, and only if you agree to go ahead.",
      },
      {
        q: "Can you take my car home or to a garage?",
        a: "Yes. Tell us where you are and the postcode you want it taken to, so you can get an accurate quote.",
      },
      {
        q: "What will you ask me?",
        a: "Where you are, what the car is and what it’s doing, how many people are with you, and whether you’re safe.",
      },
      {
        q: "What if I’m on a motorway?",
        a: "Get safe first. On some stretches the police or highway authority may arrange recovery themselves, so follow their instructions if they reach you.",
      },
      {
        q: "Can my passengers travel in the truck?",
        a: "It depends on the number of seats. Tell us how many of you there are when you ring.",
      },
    ],
  },
  {
    slug: "windscreen",
    name: "Windscreens",
    nav: "Windscreens",
    who: "a mobile glass fitter",
    teaser: "Chips, cracks and smashed glass, fixed where you’re parked.",
    headline: "Cracked or smashed windscreen?",
    intro:
      "A small chip can often be repaired before it spreads. We’ll connect you with a mobile fitter who comes to your home, work or the roadside.",
    photo: windscreen,
    photoAlt: "An old car with cracks spreading across its windscreen",
    focus: "55% 45%",
    problems: [
      "Cracked windscreens that need replacing",
      "Stone chips, before they spread",
      "Smashed door and quarter glass",
      "Broken heated rear windows",
      "Fitting at home, at work or at the roadside",
      "Weatherproofing a smashed window for now",
    ],
    goodToKnow: ["The fitter comes to you", "Most makes and models", "Glass quoted first"],
    meanwhile: {
      title: "Before the fitter arrives",
      steps: [
        "Put clear tape over a small chip to keep out dirt and water.",
        "Don’t drive if the damage blocks your view of the road.",
        "Check your insurance. Many comprehensive policies include glass cover.",
      ],
    },
    faqs: [
      {
        q: "Will someone come to my home or work?",
        a: "Yes. Mobile fitters bring the glass and tools to wherever the car is parked.",
      },
      {
        q: "Can a stone chip be repaired?",
        a: "Often. Chips smaller than a £2 coin and outside the driver’s direct line of sight can usually be filled with resin, so the screen doesn’t need replacing.",
      },
      {
        q: "How soon can I drive afterwards?",
        a: "It depends on the adhesive. Around 30 to 60 minutes is typical, but go by what your fitter tells you.",
      },
      {
        q: "Will a crack fail the MOT?",
        a: "It can, depending on its size and position. Damage in the driver’s view is judged most strictly.",
      },
      {
        q: "My car has a camera behind the mirror. Does that matter?",
        a: "Yes. It may need recalibrating after a new windscreen, so mention it when you ring and ask if it’s in the quote.",
      },
    ],
  },
];

export const homeServices = services.filter((s) => s.slug !== "breakdown" && s.slug !== "windscreen");
export const roadServices = services.filter((s) => s.slug === "breakdown" || s.slug === "windscreen");
export const getService = (slug: string) => services.find((s) => s.slug === slug);
