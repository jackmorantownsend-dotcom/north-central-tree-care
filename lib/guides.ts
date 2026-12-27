export type GuideSection = { heading: string; paragraphs: string[] };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  date: string;
  lede: string;
  sections: GuideSection[];
};

export const guides: Guide[] = [
  {
    slug: "after-an-ice-storm",
    title: "What to Do After an Ice Storm",
    description:
      "How to handle ice-storm tree damage in North Central Massachusetts: wires, hung limbs, insurance photos, and what can wait until morning.",
    h1: "What to do after an ice storm damages a tree",
    date: "2026-12-01",
    lede:
      "Ice is the storm this region is built around. White pines fold, maple leaders split, and a limb that looks stable at dusk is on the roof at 2 a.m. The useful moves are simple, and most of them happen before a saw comes out.",
    sections: [
      {
        heading: "Start with the wires",
        paragraphs: [
          "If a line is down, or a tree is resting on a line, stay clear and call the utility. National Grid and Unitil split this region between them. A tree on a wire is their emergency until they say the line is dead and they have cleared you to work. Do not move a limb off a sagging drop to “see what happens.”",
          "Service drops to a house and the primary lines on the street are different. Either one can hurt you. Treat both as live.",
        ],
      },
      {
        heading: "Sort the damage before you call three companies",
        paragraphs: [
          "A tree in the living space, on the roof, or across the only driveway is the call to make now. A limb on the lawn, a small birch down in the side woods, or brush covering the garden can wait for a regular schedule. In a region-wide storm, crews work that list in that order. Saying which kind you have gets you a straighter answer.",
          "Hung limbs are the ones people underestimate. A branch caught in the crown is still loaded. Do not walk under it, and do not pull on it with a rope from the ground unless you are fine with it landing on you.",
        ],
      },
      {
        heading: "Photos, then cutting",
        paragraphs: [
          "If the tree hit a structure, photograph it before it is cut up. Include a wide shot that shows the tree touching the house and a closer shot of the damage. Insurers ask for this constantly after ice events. You can still have the weight removed the same day.",
          "Leave the ladder and the chainsaw in the garage. Cutting overhead from a ladder is how a yard limb becomes a medical call. Ground-level brush you can drag without standing under the break is the only DIY that usually makes sense.",
        ],
      },
      {
        heading: "The week after",
        paragraphs: [
          "Trees fail on the next windy day, not only during the ice. Walk the yard in daylight and look for cracks along a leader, fresh soil at the base, and limbs hanging by a strip of bark. Those are scheduled hazards. A tree that only lost a few small tips can be pruned back to sound wood when the calendar calms down.",
          "If you are in Fitchburg, Leominster, Gardner, or the hill towns north of them, send the town and whether anything is on the house when you call. That is enough to triage.",
        ],
      },
    ],
  },
  {
    slug: "white-pines",
    title: "White Pines on Small Lots",
    description:
      "When a white pine in North Central Massachusetts should be pruned, cabled, or removed. Ice, shallow roots, and houses that were built in the drop zone.",
    h1: "White pines on small North Central lots",
    date: "2026-11-12",
    lede:
      "Eastern white pine is the tree that makes and breaks yards from Gardner to Ashburnham. It grows fast, stands in rows, and fails in ice in ways that maples usually do not. On a large woodlot that is fine. Over a cape, it is a decision.",
    sections: [
      {
        heading: "How these pines actually fail",
        paragraphs: [
          "White pines have shallow roots and long levers. Wet years tip them. Ice loads the foliage and opens weak forks. A co-dominant stem with a tight V and included bark is the classic failure over a roof. They also snap mid-stem in wind when a decay pocket or a old lightning scar is hiding under the bark.",
          "A pine that has always had a lean is not the same as a pine that leaned this month. Fresh soil, a crack, or a change you can see from the kitchen window matters more than a lean that has been in every family photo since 1998.",
        ],
      },
      {
        heading: "Prune, cable, or remove",
        paragraphs: [
          "Clearance pruning can take a few limbs off a roof or a driveway. It cannot turn a 90-foot pine into a polite 40-foot tree. Heavy heading on white pine leaves a worse crown. If the only way to “make it safe” is to cut the top off, removal is the honest job.",
          "Cabling a pine is rarely the right tool unless the union is sound and the tree is worth more than the house risk. Most of the pines people ask to cable are already the wrong tree in the wrong place. An oak or a maple with a good union is a better cable candidate.",
        ],
      },
      {
        heading: "Living with the ones you keep",
        paragraphs: [
          "Pines you keep need deadwood managed and a little room at the base. Do not stack fill or a new patio over the root plate. Do not trench a utility through the near roots and then blame the tree when it leans. On shore lots, leave something living on the bank if you take one pine. A cleared bank in Ashburnham becomes an erosion project.",
          "If the pine is over the neighbor’s house rather than yours, talk to them before anyone quotes a removal. The trunk’s owner is the one who can approve the cut. The person under the limbs is the one who is nervous. Both conversations go better before a storm makes them urgent.",
        ],
      },
    ],
  },
  {
    slug: "emerald-ash-borer",
    title: "Ash Trees and Emerald Ash Borer",
    description:
      "How to recognize emerald ash borer in North Central Massachusetts and when a declining ash should be removed before it fails.",
    h1: "Ash trees and emerald ash borer in North Central Massachusetts",
    date: "2026-10-20",
    lede:
      "Emerald ash borer is established in Massachusetts. If you have an ash over a driveway in Townsend, Athol, or the rural edges of Fitchburg, the question is no longer whether the insect is “in the area.” It is whether this tree is still sound enough to keep.",
    sections: [
      {
        heading: "What decline looks like",
        paragraphs: [
          "Look up first. Ash dieback often starts in the top. The crown thins, leaves get small, and epicormic sprouts pop out of the trunk and large limbs as the tree starves. Closer up, woodpeckers fleck the bark while they hunt larvae. Blonding patches and D-shaped exit holes, about an eighth of an inch, are the classic signs.",
          "Other problems thin ash too. The combination of top-down dieback, woodpecker activity, and those exit holes is enough to plan, not enough to require a lab. If the tree stands over a target, plan as if it will get worse, because it will.",
        ],
      },
      {
        heading: "Treat or take it down",
        paragraphs: [
          "A valuable ash that is still mostly alive can be a treatment candidate, and treatment is ongoing, not a one-time spray. A tree that is half dead, hollow, or parked over a bedroom is a removal. Money spent treating that tree is money you will also spend taking it down.",
          "Dead ash is brittle. Climbers feel the difference. Removals are more predictable while the tree still has some live wood and a predictable hinge. Waiting until it is a standing snag makes the job more expensive and the failure more random.",
        ],
      },
      {
        heading: "Firewood and the next tree",
        paragraphs: [
          "Do not haul ash firewood to the camp in New Hampshire or down to a friend’s house in another county. Moving the wood is how this insect, and the next one, gets a ride. Burn it on the property, or let the crew haul it with the job.",
          "Replace an ash with something that fits the yard. A smaller native shade tree set off the stump, mulched like a doughnut rather than a volcano, will outlive a new ash planted in the same hole. If you want a recommendation for the spot, that conversation is part of the estimate.",
        ],
      },
    ],
  },
  {
    slug: "hazard-tree-signs",
    title: "Signs a Tree Is Becoming a Hazard",
    description:
      "Practical signs a yard tree in North Central Massachusetts needs a look: fresh leans, cracks, decay at the flare, and targets underneath.",
    h1: "Signs a yard tree is becoming a hazard",
    date: "2026-09-15",
    lede:
      "A hazard is a tree that is likely to fail, plus something it would hit. Woods falling in the woods are a forest. The same tree over a bedroom is a job. You do not need a forestry degree to notice the changes that are worth a call.",
    sections: [
      {
        heading: "Changes, not character",
        paragraphs: [
          "A lean the tree grew with, a burled trunk, or a few small dead twigs are ordinary. A lean that showed up after a storm, a crack that was not there in the fall, or a sudden thinning in the top are changes. Changes are what you photograph and ask about.",
          "Walk the tree after ice, after a multi-day wind, and once in the middle of summer. Summer is when a failing tree cannot hide. If one side leafs out and the other does not, something in the stem or the roots has stopped delivering.",
        ],
      },
      {
        heading: "What to look at",
        paragraphs: [
          "At the base, look for soil lifted on one side, fungal shelves growing from the flare, and cavities you can see into. Mushrooms in the mulch are not the same thing as a conk on the wood. At the trunk, look for vertical cracks, missing bark with soft wood behind it, and old topping cuts that sprouted a fist of weak stems.",
          "In the crown, look for a hanger, a split fork, and deadwood larger than your wrist over a target. Targets are the house, the driveway where people stand, the neighbor’s bedroom, the sidewalk, and the power service. A dead limb over an empty field is a different priority.",
        ],
      },
      {
        heading: "What a visit can tell you",
        paragraphs: [
          "Not every cavity means removal. Not every mushroom means the roots are gone. A site walk can separate “prune the deadwood” from “this union is done” from “cable it and look again in two years.” Photos help us prepare. They do not replace seeing the flare and the ground.",
          "If you are deciding before a sale, a refinance, or a new roof, do it before the contractor is standing there. Tree work is easier when it is not jammed between two other trades and a dumpster.",
        ],
      },
    ],
  },
  {
    slug: "tree-removal-cost",
    title: "What Changes the Cost of Tree Removal",
    description:
      "What actually changes a tree removal quote in North Central Massachusetts: diameter, targets, access, crane time, haul-away, and stump grinding.",
    h1: "What changes the cost of tree removal in North Central Massachusetts",
    date: "2026-12-10",
    lede:
      "Two white pines of the same height are different jobs if one stands in a Westminster field and the other stands between a Fitchburg three-decker and the service drop. A useful quote explains the method, not a flat price per tree.",
    sections: [
      {
        heading: "Diameter, targets, and access",
        paragraphs: [
          "The trunk size sets how much wood has to move. The targets under the tree set how carefully it has to move. A small ornamental that can be handled from the ground is a short visit. A large pine over a roof, with a neighbor’s house in the landing zone, is a climb or a crane day.",
          "Access is the third number. A chip truck that can sit beside the tree is cheaper than a climb with the chipper staged downhill on a Fitchburg hill street, or a camp road in Ashburnham where the truck stops at the gate. Photos help us schedule. The yard sets the price.",
        ],
      },
      {
        heading: "Crane, haul-away, and the stump",
        paragraphs: [
          "A crane is for crowns that spread over more than one roof when the street can hold the setup. It is not a default add-on. Hauling the trunk costs more than bucking it and leaving firewood, which is a common request in Winchendon, Ashburnham, and Athol.",
          "Stump grinding is a separate line so you can keep the wood and skip the stump, or do both. Grinding needs Dig Safe when the stump sits near a service, a driveway, or a property line. Septic and stone walls change how close the machine can work.",
        ],
      },
      {
        heading: "What a low number usually leaves out",
        paragraphs: [
          "A quote that is far below the others often leaves out haul-away, stump grinding, or the crane the lot actually needs. Ask what happens to the wood, whether the stump is included, and whether the price assumes a fell the yard cannot hold.",
          "Ask for the certificate of insurance before work starts, including liability and workers’ compensation. A cheap crew on your roof line is not a bargain if the paperwork is missing.",
        ],
      },
    ],
  },
  {
    slug: "massachusetts-tree-permits",
    title: "Tree Permits and Tree Wardens in Massachusetts",
    description:
      "When a Massachusetts tree removal needs the town: public shade trees, the public way, and clearing near wetlands in North Central Massachusetts.",
    h1: "When a Massachusetts tree job needs the town first",
    date: "2026-12-18",
    lede:
      "A tree in your own yard is usually yours to remove. The exceptions are the ones that catch people after the saw is already on the truck: a trunk in the public way, a shade tree the town claims, or clearing that turns into work beside a wetland.",
    sections: [
      {
        heading: "Yard trees and public trees",
        paragraphs: [
          "Massachusetts towns have tree wardens for public shade trees. If the trunk sits in the public way, or the town treats the tree as a shade tree, that office comes before a saw. A tree that feels like it belongs to the house can still be a public tree. We flag that on the walkthrough in Fitchburg, Clinton, Lunenburg, and the other towns we serve.",
          "A tree entirely on private property, away from the right of way, is generally the owner’s decision. Neighbors still matter when the crown hangs over their roof. Talk to them before the quote, not after a limb is already moving.",
        ],
      },
      {
        heading: "Wetlands, shores, and conservation",
        paragraphs: [
          "Work next to the Nashua, the Millers, a pond, or a boggy swale can become a conservation commission question once it is more than a single hazardous tree. Shore lots in Ashburnham and reservoir-side properties in Sterling and Clinton deserve that pause. If the job needs a filing, waiting is cheaper than explaining a violation.",
          "Bring a plot plan if you have one. Flags in the woods beat a conversation about roughly where the wet edge is. Trees you want kept get a mark before anything is cut.",
        ],
      },
      {
        heading: "Utilities and Dig Safe",
        paragraphs: [
          "Primary power lines belong to the utility. National Grid and Unitil both serve parts of this region. If limbs are growing through those lines, the utility clears them. We do not climb a tree that is still holding a live wire.",
          "Stump grinding near a service, a driveway, or a property line needs Dig Safe at 811. Paint and flags are free. We do not grind through a buried line to make a circle of lawn look even.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
