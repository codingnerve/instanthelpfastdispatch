import type { Problem } from "./callback";

export type ServiceDetails = {
  /** What the specialist usually does once they arrive. */
  visit: string[];
  /** What pushes the price up or down. */
  price: string[];
  /** How to make it less likely next time. */
  prevent: string[];
};

export const serviceDetails: Record<Problem, ServiceDetails> = {
  plumbing: {
    visit: [
      "Finds where the water is coming from and stops it.",
      "Explains the repair and gives you the price.",
      "Fixes it, or makes it safe until the right part arrives.",
      "Turns the water back on and checks for drips.",
    ],
    price: [
      "The time of day, and whether it’s a weekend",
      "How easy the pipe is to reach",
      "The parts needed",
      "Whether a second visit is needed",
    ],
    prevent: [
      "Find your stopcock now and check that it turns.",
      "Lag pipes in the loft and outside before winter.",
      "Going away in cold weather? Leave the heating on low.",
    ],
  },
  locksmith: {
    visit: [
      "Looks at the lock and tells you the options.",
      "Gives you a price before touching the door.",
      "Gets you in, trying non-destructive methods first.",
      "Checks your ID, and fits a new lock if you need one.",
    ],
    price: [
      "The time of day",
      "The type of door and lock",
      "Whether the lock has to be replaced",
      "The security rating of the new lock",
    ],
    prevent: [
      "Leave a spare key with someone you trust.",
      "Get a stiff lock looked at before the key snaps.",
      "Change the locks when you move in.",
    ],
  },
  boiler: {
    visit: [
      "Shows you their Gas Safe ID card.",
      "Tests the boiler and finds the fault.",
      "Explains the repair and the price, so you can decide.",
      "Makes the repair and checks the boiler is running safely.",
    ],
    price: [
      "The diagnosis or call-out fee",
      "The part, and how quickly it can be found",
      "The age and make of the boiler",
      "The time of day",
    ],
    prevent: [
      "Have the boiler serviced every year by a Gas Safe engineer.",
      "Check the pressure gauge now and then. Your manual gives the right range.",
      "Fit a carbon monoxide alarm and test it regularly.",
    ],
  },
  "pest-control": {
    visit: [
      "Works out what the pest is and how far it has spread.",
      "Looks for where they’re getting in.",
      "Explains the treatment, the safety advice and the price.",
      "Treats the problem and tells you if a return visit is needed.",
    ],
    price: [
      "The type of pest",
      "The size of the area to treat",
      "How many visits it takes",
      "Any work to seal gaps",
    ],
    prevent: [
      "Seal gaps around pipes. A mouse can fit through a hole the width of a pencil.",
      "Keep food in closed containers and lids on the bins.",
      "Check second-hand furniture and luggage for bed bugs.",
    ],
  },
  drains: {
    visit: [
      "Lifts the covers and finds where the blockage is.",
      "Explains how they’ll clear it, and the price.",
      "Clears it with rods or water jetting.",
      "Runs water through to check it’s flowing.",
    ],
    price: [
      "How easy the drain is to get to",
      "Whether it needs rods or jetting",
      "Whether you want a camera survey",
      "The time of day",
    ],
    prevent: [
      "Put cooking fat in the bin, not down the sink.",
      "Only flush toilet paper. Wipes block drains, whatever the packet says.",
      "Clear leaves from outside gullies in autumn.",
    ],
  },
  breakdown: {
    visit: [
      "Confirms where you are and what’s happened.",
      "Gives you a quote before setting off.",
      "Gets you going at the roadside if that’s possible.",
      "If not, takes the car where you’ve agreed.",
    ],
    price: [
      "How far the truck has to travel",
      "How far the car needs to go",
      "The size and weight of the vehicle",
      "The time of day, and how hard it is to reach",
    ],
    prevent: [
      "Check tyre pressures and tread before a long drive.",
      "Have the battery tested if the car is slow to start.",
      "Keep a phone charger, a torch and a warm layer in the car.",
    ],
  },
  windscreen: {
    visit: [
      "Looks at the damage and says if it can be repaired.",
      "Confirms the price, and how to claim if you’re insured.",
      "Fills the chip, or fits the new glass.",
      "Clears up and tells you when it’s safe to drive.",
    ],
    price: [
      "Whether it’s a repair or a replacement",
      "The make and model of the car",
      "Heated glass, rain sensors and cameras",
      "Your insurance excess, if you claim",
    ],
    prevent: [
      "Get chips filled early, before cold weather spreads them.",
      "Keep your distance on freshly gritted or resurfaced roads.",
      "Never pour hot water on a frozen windscreen.",
    ],
  },
};
