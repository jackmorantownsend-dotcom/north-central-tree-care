export type Faq = { q: string; a: string };

export type ServiceSection = { heading: string; paragraphs: string[] };

export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  sections: ServiceSection[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "tree-removal",
    name: "Tree removal",
    title: "Tree Removal in North Central Massachusetts",
    description:
      "Sectional tree removal for tight mill-city lots and hill-town properties from Fitchburg to Athol. Crane, bucket, or climb, quoted after a site walk.",
    h1: "Tree removal in North Central Massachusetts",
    lede:
      "Most of the trees we remove cannot be felled in one piece. They stand over slate roofs in Clinton, pine rows in Gardner, and side yards in Fitchburg where the neighbor’s driveway is the drop zone. The work is dismantling, rigging, and leaving the ground in a condition you can use.",
    sections: [
      {
        heading: "When removal is the right job",
        paragraphs: [
          "A tree comes down when the target under it matters and the structure of the tree cannot be made trustworthy with pruning or a cable. That includes a white pine with a split trunk over a bedroom, a maple with a hollow union and a recent lean, an ash that emerald ash borer has dried out from the top, and a tree already resting on a roof after ice or wind.",
          "A cavity, a few dead limbs, or a lean that has been there for twenty years is not automatically a removal. We would rather prune a sound tree than sell a takedown. If the tree is a good candidate to keep, we will say so on the walkthrough.",
        ],
      },
      {
        heading: "How the tree actually comes apart",
        paragraphs: [
          "On open ground with a clear lay, a tree can be felled. On the lots we see from Leominster to Winchendon, that is the exception. Climbers piece the tree down with ropes. Where the crown spreads over a house, a crane set from the street or the driveway lifts sections so nothing swings into the roof. A bucket truck is enough when the tree is small and the street can hold it.",
          "The method is chosen after we see the trunk diameter, the lean, the wires, the roof, the septic, the stone wall, and where a truck can sit. A photo is a start. The quote comes from the yard.",
        ],
      },
      {
        heading: "What changes the price",
        paragraphs: [
          "Diameter, targets, and access move the number more than the species name. A small ornamental that can be handled from the ground is a short job. A large pine over a roof, with a crane and full cleanup, is a different day of work. Hauling the wood away costs more than bucking it and leaving it. Grinding the stump is a separate line so you can keep the wood and skip the stump, or do both.",
          "We do not publish a flat price per tree. Two white pines of the same height are different jobs if one stands in a Westminster field and the other stands between a Fitchburg three-decker and the service drop.",
        ],
      },
      {
        heading: "Cleanup and wood",
        paragraphs: [
          "The standard finish is a raked work area, brush chipped, and the trunk either hauled or left in lengths you asked for. Firewood can stay on site if you heat with it, which is common in Winchendon, Ashburnham, and Athol. Chips can stay for paths and beds or leave on the truck.",
          "If a primary electric line runs through the crown, the utility makes the line safe before we cut. National Grid and Unitil both cover parts of this region. We will tell you when that call has to happen first. We do not climb a tree that is still holding a live wire.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you remove a tree that hangs over my house?",
        a: "Yes. Trees over roofs are taken apart in sections, often with ropes or a crane, so the pieces are lowered or lifted clear of the building. The setup depends on street access and where the truck can sit.",
      },
      {
        q: "Do I need a permit to remove a tree in Massachusetts?",
        a: "A tree on your own property is usually yours to remove. Trees in the public way, shade trees the town claims, or work that turns into clearing near a wetland can require the town first. We will flag that when the tree sits on a line, a sidewalk, or the edge of a pond or stream.",
      },
      {
        q: "Will you leave the firewood?",
        a: "Yes, if you want it. Say so when we quote the job. Haul-away is the default only when you ask for the wood to leave.",
      },
    ],
  },
  {
    slug: "tree-pruning",
    name: "Tree pruning",
    title: "Tree Pruning in North Central Massachusetts",
    description:
      "Deadwood, clearance, and crown reduction for maples, oaks, and pines in North Central Massachusetts. Structural pruning without topping.",
    h1: "Tree pruning in North Central Massachusetts",
    lede:
      "A lot of calls start as a removal and should stay a pruning job. Deadwood over a roof, a maple rubbing the siding, a pine that needs a little clearance for the driveway. The cut has to leave a tree that can close the wound and hold the next ice storm.",
    sections: [
      {
        heading: "The cuts we make",
        paragraphs: [
          "Deadwood pruning takes out limbs that are already failing, which is the right first pass on older maples in Fitchburg, Leominster, and Clinton. Clearance pruning lifts limbs off roofs, chimneys, and driveways. Crown reduction shortens heavy ends back to a lateral branch large enough to take over the lead.",
          "We do not top trees. Topping leaves stubs, forces a flush of weak sprouts, and makes the next failure more likely. If someone has told you to “just take the top off,” ask what the tree is supposed to look like in five years. Usually the honest options are a real reduction or a removal.",
        ],
      },
      {
        heading: "Season and species",
        paragraphs: [
          "Deadwood can come out in any month. Live pruning on maples is easier to judge in the dormant season, when the structure is visible and the yards are firmer. Oaks are pruned with an eye on the calendar so fresh cuts are not made in the weeks when sap beetles are most active.",
          "White pines do not respond to heavy heading the way an apple tree does. If more than a small amount of live pine crown has to come off to clear a house, removal is often the better spend. Fruit trees and young shade trees are a lighter visit: a few structural cuts, not a remodel.",
        ],
      },
      {
        heading: "What you should see when we leave",
        paragraphs: [
          "Cuts sit at the branch collar, not flush with the trunk and not an inch out as a peg. The crown should still read as a tree, not a pole with tufts. Brush is chipped. Lower limbs we agreed to keep are still there.",
          "Pruning is also how we handle street trees that the town does not own but that touch your roof. If the trunk is in the public way, we stop and point you to the tree warden before anyone climbs.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is topping cheaper than pruning?",
        a: "Topping can be a shorter visit and a worse tree. The sprouts that follow are weakly attached, and you often pay again after the next storm. A proper reduction or a removal is the clearer choice.",
      },
      {
        q: "How often should a yard tree be pruned?",
        a: "Most mature maples and oaks in this area do well with a look every three to five years, sooner after ice damage. Young trees benefit from lighter structural pruning sooner, while the cuts are still small.",
      },
      {
        q: "Can you prune away from the power lines?",
        a: "We prune clear of service drops to a house when it is safe to do so. Primary lines belong to the utility. If the limbs are growing through those lines, the utility has to clear them.",
      },
    ],
  },
  {
    slug: "stump-grinding",
    name: "Stump grinding",
    title: "Stump Grinding in North Central Massachusetts",
    description:
      "Stump grinding below grade for replanting and mowing in North Central Massachusetts. Dig Safe first, then chips, soil, and seed.",
    h1: "Stump grinding in North Central Massachusetts",
    lede:
      "A stump left at mower height is a broken ankle and a future sprout. Grinding takes the stump below grade so you can soil and seed, or set a new tree a few feet off the old root plate. We grind after the removal or as its own visit if the tree is already gone.",
    sections: [
      {
        heading: "What grinding does and does not do",
        paragraphs: [
          "A stump grinder chews the stump and the large surface roots into chips, typically several inches below the surrounding soil. It does not pull the entire root system out of the ground. Deep roots stay and rot. That is what you want near a foundation, a stone wall, or a septic line, where an excavator would do more damage than the stump.",
          "Sprouts may still try from roots of species that insist on it, especially some maples and poplars. A grind plus a check the following season handles most yard stumps.",
        ],
      },
      {
        heading: "Utilities, septic, and invisible things",
        paragraphs: [
          "Call Dig Safe at 811 before anyone grinds near a service, a driveway, or a property line. Paint and flags are free. We do not grind through a buried line to make a circle of lawn look even. Tell us if you know where the septic tank and the leach field are. Those maps are often wrong, so we stay shallow when the yard is uncertain.",
          "Stone walls in Sterling, Lunenburg, and Townsend sit closer to old stumps than people remember. The grinder stays on the stump, not on the wall.",
        ],
      },
      {
        heading: "After the machine leaves",
        paragraphs: [
          "The hole is a mix of chips and soil. Chips can be raked out and used on beds, or left to settle. For a lawn, we backfill with soil when that is part of the quote and leave the spot ready to seed. Seeding takes better in spring and early fall than in July.",
          "Wait before you plant a new tree in the same hole. The chips settle, and the old root plate is a poor planting pit. Offset the new tree by a few feet and plant it in native soil.",
        ],
      },
    ],
    faqs: [
      {
        q: "How deep do you grind?",
        a: "Deep enough to get below grade for soil and seed, usually several inches under the surrounding lawn. Deeper grinding is possible when you are planting in that spot and there are no buried services.",
      },
      {
        q: "Can you grind a stump and leave the chips?",
        a: "Yes. Chips can stay in the hole, move to a bed, or be hauled. Say which one you want when the job is quoted.",
      },
      {
        q: "Will grass grow over a ground stump?",
        a: "Yes, once the chips are covered with soil and the spot is seeded in a reasonable season. The area may settle once, and a wheelbarrow of loam the next spring finishes it.",
      },
    ],
  },
  {
    slug: "emergency-tree-service",
    name: "Emergency tree service",
    title: "Emergency Tree Service in North Central Massachusetts",
    description:
      "Storm tree response for North Central Massachusetts. Trees on houses and blocked access are triaged first. Utilities clear live wires before we cut.",
    h1: "Emergency tree service in North Central Massachusetts",
    lede:
      "North Central Massachusetts takes ice storms personally. The 2008 ice storm is still the story people tell, and smaller versions show up most winters: white pines folded onto camps in Ashburnham, limbs through roofs in Leominster, a single maple blocking the only driveway in Hubbardston. We sort those calls by what is hitting a house and what is blocking the way out.",
    sections: [
      {
        heading: "What gets answered first",
        paragraphs: [
          "A tree on a roof, a tree through a room, or a tree blocking the only access to the house goes to the front of the list. A limb in the yard, a hanger over the back lawn, or a tree down in the woods can wait for daylight and a normal schedule. Saying that clearly is how everyone gets help in the right order.",
          "If a wire is down or a tree is resting on a primary line, stay off it and call the utility. We do not cut a tree that is still energized. When the line is dead and released, we can take the tree off the house so a roofer can cover the opening.",
        ],
      },
      {
        heading: "What to do before we arrive",
        paragraphs: [
          "Keep people and pets out from under hung limbs. Do not climb a ladder with a chainsaw to “just take the end off.” That is how a manageable failure becomes a second emergency. If you can do it safely from the ground, photos from a few angles help us arrive with the right saws and the right truck.",
          "Insurance companies usually want pictures before the tree is cut up, including a shot that shows the tree touching the structure. Take them, then call. We can leave specific pieces if an adjuster has asked for that, and we can still get the weight off the roof.",
        ],
      },
      {
        heading: "After the storm week",
        paragraphs: [
          "Many trees fail the week after, not during the ice. A split leader, a lifted root plate, or a hanger thirty feet up will come down on the next windy Saturday. If you can see a crack in the trunk or a limb hanging by bark, treat it as a scheduled hazard, not as something to watch through the summer.",
          "We cover Fitchburg, Leominster, Gardner, and the surrounding hill towns. In a region-wide storm, travel and volume slow everyone down. Calls with someone in the house and a tree in the living space are the ones we route first.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a limb on the lawn an emergency?",
        a: "Usually no. If the limb is on the ground and nobody is trapped or blocked, it can be scheduled. If it is hung overhead, still attached, or on the house, call and we will triage it.",
      },
      {
        q: "Can you tarp the roof?",
        a: "We get the tree off the roof so the building can be covered. Roof repair and tarping are a roofer’s work. We will leave the deck clear enough for that trade to do it.",
      },
      {
        q: "Do you work at night?",
        a: "When a tree is in a living space or across the only way out, yes. Yard cleanup waits until morning, when the cuts are safer and the cleanup is faster.",
      },
    ],
  },
  {
    slug: "lot-clearing",
    name: "Lot clearing",
    title: "Lot Clearing in North Central Massachusetts",
    description:
      "Selective lot clearing and view work for home lots in North Central Massachusetts, with wetlands and stone walls identified before equipment arrives.",
    h1: "Lot clearing in North Central Massachusetts",
    lede:
      "Clearing a house lot in Westminster or taking a view back on an Ashburnham shore is not the same job as dropping one hazard pine. More trees, more brush, and a better chance that the wetland line, the stone wall, or the neighbor’s blaze matters. We walk it before the saws come off the truck.",
    sections: [
      {
        heading: "What we clear",
        paragraphs: [
          "Home-lot clearing for a build, a septic area the engineer has already flagged, a driveway corridor, or a view that has closed in with pine and birch. We also thin wooded edges where you want light on a garden or a roof that never dries. Brush, small stems, and marked trees are the usual mix.",
          "Bring the plot plan if you have one. Flags in the woods beat a conversation about “roughly to the stone wall.” Trees you want kept get a mark before anything is cut. It is much harder to put a white oak back.",
        ],
      },
      {
        heading: "Wetlands, roads, and towns",
        paragraphs: [
          "Work next to the Nashua, the Millers, a pond, or a boggy swale can be a conservation commission question once it is more than a single hazardous tree. Shore lots in Ashburnham and reservoir-side properties in Sterling and Clinton deserve that pause. If the job needs a filing, we would rather wait than explain a violation after the fact.",
          "Access is often the limiting factor. Spring mud on hill-town driveways will rut under a chip truck. Frozen ground is sometimes the correct week. We will say so instead of leaving you with a new drainage problem.",
        ],
      },
      {
        heading: "What is left behind",
        paragraphs: [
          "Stumps can be ground, left low, or left for an excavator if a foundation is about to be dug anyway. Chips can be blown into a pile you want for mulch or hauled. We do not leave a tangle of hangers at the edge of the clearing.",
          "We are set up for home lots and view corridors, not hundred-acre forestry contracts. If the job is a timber sale, you want a forester and a logger. If the job is the acre around a house, that is this crew.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you clear a lot before I have a building permit?",
        a: "Sometimes, and sometimes the town wants the wetlands sorted first. If you are about to build, ask the building department and the conservation commission before the trees are on the ground. We can walk the lot and tell you what we see.",
      },
      {
        q: "Will you save specific trees?",
        a: "Yes. Mark them, or walk them with us, before the job starts. Saved trees get a simple protection plan so the trucks are not backing over the roots we just kept.",
      },
      {
        q: "Do you pull stumps with an excavator?",
        a: "We grind stumps. If a cellar hole is going in and an excavator is already hired, it is often cheaper to have that machine pull stumps inside the dig area. We will tell you which stumps are worth grinding and which ones the excavator should take.",
      },
    ],
  },
  {
    slug: "cabling-and-plant-health",
    name: "Cabling and plant health",
    title: "Tree Cabling and Plant Health in North Central MA",
    description:
      "Cabling and bracing for trees worth keeping, plus practical plant-health help for maples, hemlocks, and ash in North Central Massachusetts.",
    h1: "Tree cabling and plant health in North Central Massachusetts",
    lede:
      "Some trees should be kept and helped: a mature oak with a heavy co-dominant stem, a maple the street would miss, a hemlock screen that is still thick enough to save. Cabling only pays when the wood above the union is sound. If the trunk is hollow at the fork, a cable is a decoration.",
    sections: [
      {
        heading: "Support systems",
        paragraphs: [
          "A cable ties two leaders together so a snow or ice load is shared instead of prying the union apart. A brace rod is for a union that has already started to split and is still worth holding. Both are hardware in a living tree, so they get inspected. A cable installed and forgotten is how you find a broken system in the crown ten years later.",
          "We will not cable an ash that emerald ash borer has already killed from the top, and we will not cable a pine with a flat, decayed fork over a roof. In those cases the money belongs in a removal.",
        ],
      },
      {
        heading: "Problems we actually see here",
        paragraphs: [
          "Emerald ash borer is established in Massachusetts. Ash with blonding bark, D-shaped exit holes, woodpecker flecking, and dieback from the top is on a short clock, and the wood gets brittle. Early removals are calmer jobs than waiting for the tree to shed limbs over the driveway.",
          "Hemlock woolly adelgid shows up as small white wool at the base of the needles, especially on the lake roads in Ashburnham and the shaded edges of Winchendon and Ashby. Light infestations can be treated. A hedge that is already gray may not be worth the program. We would rather show you the branches than sell a plan for a tree that is done.",
          "Mulch should look like a doughnut, not a volcano piled on the trunk flare. Volcano mulch holds moisture against the bark and is one of the few yard habits that reliably shortens a tree’s life. New trees need water in a dry August, more than they need fertilizer.",
        ],
      },
      {
        heading: "What we will not pretend",
        paragraphs: [
          "A photo of mushrooms at the base is a reason to look at the tree, not a diagnosis. Some fungi mean the roots are failing. Some mean the mulch is old. The difference is in the trunk flare, the soil, and whether the tree has started to lift.",
          "We do not spray as a default add-on to a pruning visit. If a treatment makes sense, it is specified for that pest and that tree. If it does not, we will say to save the money for the removal you may need later.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can cabling save a split trunk?",
        a: "If the split is small and the wood above it is solid, a cable and sometimes a brace rod can keep a valuable tree. If the union is decayed or the crack already runs down the trunk, removal is the safer spend.",
      },
      {
        q: "Should I treat or remove an ash tree?",
        a: "Ash that is still mostly leafed out can be a treatment candidate if it is worth the ongoing cost. Ash that is more than half dead, or that stands over a house, is usually a removal. Dead ash becomes unpredictable to climb.",
      },
      {
        q: "Do you plant trees as well?",
        a: "We can replant after a removal when you want a smaller species in a better spot. The planting pit goes in native soil, off the old stump, with mulch kept off the bark.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
