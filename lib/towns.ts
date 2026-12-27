import type { Faq } from "@/lib/services";

export type Town = {
  slug: string;
  name: string;
  county: "Worcester County" | "Middlesex County";
  title: string;
  description: string;
  h1: string;
  lede: string;
  conditions: string;
  work: string;
  access: string;
  places: string;
  nearby: string[];
  removal: string;
  pruning: string;
  stump: string;
  storm: string;
  faqs: Faq[];
};

export const towns: Town[] = [
  {
    slug: "fitchburg",
    name: "Fitchburg",
    county: "Worcester County",
    title: "Tree Service in Fitchburg, MA",
    description:
      "Tree removal, pruning, and storm cleanup in Fitchburg, MA. Sectional takedowns for hillside lots, mill neighborhoods, and pines on the city edge.",
    h1: "Tree service in Fitchburg, Massachusetts",
    lede:
      "Fitchburg trees grow over tight houses on steep streets. The work is usually a maple older than the porch, or a pine at the edge of the woods, taken apart so the roof and the neighbor’s car stay out of it.",
    conditions:
      "The city steps up from the Nashua River flats to the hills toward Ashby and Westminster. Cleghorn, West Fitchburg, and the streets around the Upper Common are full of Norway and sugar maples planted for mill housing, now large, close to slate and asphalt roofs, and often sharing a yard with a driveway barely wider than a truck. Toward the reservoirs and Coggshall Park, white pine has filled in old edges and now leans over ranches and capes.",
    work:
      "Typical jobs are sectional removals where the first limb is already over the kitchen, crown reductions on maples the owner wants to keep, and storm hangs after wet snow. We also prune clearance off two-family roofs and grind stumps so a small side yard can be lawn again. Dead ash shows up along the outer roads and should come down before it gets brittle.",
    access:
      "Hills, parked cars, and service drops decide the method. Some streets take a bucket truck. Some only take a climb, with the chipper staged downhill. A crane is for the crowns that spread over more than one roof. We look at the setup from the street before we name a price.",
    places:
      "Cleghorn, West Fitchburg, the Upper Common, South Street and Water Street corridors, the college hill streets, Ashburnham Hill, and the wooded edges near Coggshall Park and the reservoirs.",
    nearby: ["leominster", "lunenburg", "westminster", "ashby"],
    removal:
      "Tree removal in Fitchburg is usually a dismantle. Maples on the hill streets sit between houses, and the drop zone is a neighbor’s roof, a parked car, or the service drop. Climbers piece those trees down. A crane comes off the street when the crown covers more than one building and the hill still gives the truck a place to set. Open fells happen on the wooded edges toward the reservoirs, not on Cleghorn side yards.",
    pruning:
      "Pruning in Fitchburg is deadwood and clearance on maples the owner wants to keep. We lift limbs off slate and asphalt, shorten heavy ends back to sound laterals, and leave the crown looking like a tree. Topping a street-facing maple to “get it off the wires” is how the next ice storm finds a fist of weak sprouts.",
    stump:
      "Stump grinding in Fitchburg has to respect narrow side yards, stone steps, and septic that was never drawn on a current plan. We grind below grade so the small yard can be lawn again, and we stay off walks and foundations. Dig Safe comes first when the stump sits near a service or the sidewalk.",
    storm:
      "Storm calls in Fitchburg are wet snow and ice on broad maple crowns, plus pines on the higher edges that fold toward ranches. A limb through a roof or a tree across the only drive goes first. Hung limbs over the sidewalk wait for daylight and ropes, not a ladder from the porch.",
    faqs: [
      {
        q: "Do Fitchburg hillside streets change the tree removal price?",
        a: "Yes. Slope, parked cars, and whether a bucket or crane can set on the street change the method. A climb with the chipper staged downhill is a different day from a tree that can be dropped in an open yard.",
      },
      {
        q: "Who handles a Fitchburg tree in the public way?",
        a: "If the trunk is in the public way or the city treats it as a shade tree, the tree warden comes before a saw. Yard trees on private lots are generally the owner’s. We flag the difference on the walkthrough.",
      },
    ],
  },
  {
    slug: "leominster",
    name: "Leominster",
    county: "Worcester County",
    title: "Tree Service in Leominster, MA",
    description:
      "Tree removal and pruning in Leominster, MA. Tight-lot takedowns, pine cleanups in North Leominster, and stump grinding for older city yards.",
    h1: "Tree service in Leominster, Massachusetts",
    lede:
      "Leominster yards are smaller than the hill towns and the trees are not. North Leominster pines, downtown maples, and oaks in the older sections all need a plan for where the wood lands.",
    conditions:
      "A lot of the housing stock sits close together: capes and ranches in the north end with white pines that were cute twenty years ago, and older blocks where oak and maple crowns meet over the fence. Spring yards along the Monoosnoc Brook corridor stay soft. The drop zone is often a driveway, a pool, or the neighbor’s roof, not a lawn.",
    work:
      "We remove overgrown pines before they split, prune deadwood out of street-facing maples, and take down trees that have started to lean after a wet year. Stump grinding matters here because the yard that remains is small. Storm calls are usually a limb on a roof or a pine top snapped onto a rear deck.",
    access:
      "Fences, pools, and sheds change the rigging more than the tree’s height does. If the bucket cannot get down the drive, the tree is climbed and lowered. We would rather piece it down than promise a fell that the lot cannot hold.",
    places:
      "North Leominster, French Hill, the streets around downtown and Doyle Field, West Leominster toward Sterling, and the neighborhoods off Merriam Avenue and Lindell Avenue.",
    nearby: ["fitchburg", "lunenburg", "lancaster", "sterling"],
    removal:
      "Tree removal in Leominster is a tight-lot job. North Leominster pines stand over decks and pools. Downtown maples and oaks share crowns across the fence. We climb and lower, or set a crane when the street can hold it. A fell is the exception, used only when the yard actually has a lay that does not include the neighbor’s roof.",
    pruning:
      "Pruning in Leominster is deadwood over driveways and clearance off capes. Street-facing maples get a structural pass, not a topping. Oaks are pruned with the calendar in mind so fresh cuts are not made in the weeks sap beetles are most active.",
    stump:
      "Stump grinding in Leominster matters because the yard that remains is small. We grind below grade, keep the machine off fences and pool decks, and ask where the septic is before the wheel comes out. Chips can stay for beds or leave with the truck.",
    storm:
      "Storm work in Leominster is usually a limb on a roof or a pine top on a rear deck. We get the weight off the structure so a roofer can cover it. A limb already on the lawn can be scheduled. A hanger over the only path to the door cannot.",
    faqs: [
      {
        q: "Can you remove a Leominster pine if the bucket cannot reach the backyard?",
        a: "Yes. If the drive or the fence blocks the bucket, the tree is climbed and the pieces are lowered. We plan that on the walkthrough instead of promising a machine the lot cannot hold.",
      },
      {
        q: "Do you grind stumps in small Leominster yards?",
        a: "Yes. Small yards are exactly where a leftover stump steals the usable ground. We grind below grade and stay off fences, walks, and any septic the flags or the owner can identify.",
      },
    ],
  },
  {
    slug: "gardner",
    name: "Gardner",
    county: "Worcester County",
    title: "Tree Service in Gardner, MA",
    description:
      "Tree service in Gardner, MA for ice-loaded pines, windbreak removals, and yard trees on the Chair City’s higher, windier ground.",
    h1: "Tree service in Gardner, Massachusetts",
    lede:
      "Gardner sits higher and takes wind and ice that the valley towns sometimes miss. The signature tree is a white pine in a row somebody planted as a windbreak, now tall enough to reach the house if it fails.",
    conditions:
      "South Gardner, the hills toward Templeton, and the rural edges of the Chair City grow pine, spruce, and old maples on exposed ground. Nor’easters load those crowns. A pine that looks symmetrical in July can open along a co-dominant stem in December. Soils drain better than the river towns, until a camp road turns to mud in March.",
    work:
      "Windbreak removals, broken leaders after ice, and pruning on yard maples the owner wants kept. People also call when a pine row has shaded a roof so completely that the shingles stay wet. We take the trees that threaten the house and leave a row alone when it is still doing its job.",
    access:
      "Many lots have room to drop at least part of a tree, which keeps the crane off the quote. The exceptions are in-town houses where the pine is between the garage and the neighbor. Frozen ground is useful on the longer driveways. We will delay a heavy truck rather than rut a soft drive.",
    places:
      "South Gardner, the West Broadway and Parker Hill sides, the rural fringe toward Templeton and Winchendon, and the in-town yards where a single large pine owns the backyard.",
    nearby: ["westminster", "templeton", "winchendon", "hubbardston"],
    removal:
      "Tree removal in Gardner is often a white pine or a spruce from a windbreak row. On the rural fringe there is room to drop part of the tree. In town, the same pine sits between a garage and the neighbor, and the work becomes sectional. Ice-split leaders are removed back to sound wood or the whole stem comes down if the union is done.",
    pruning:
      "Pruning in Gardner is deadwood on yard maples and light clearance on pines that still have a job as a screen. White pine does not take heavy heading. If the only way to clear the roof is to cut the top off, removal is the honest quote.",
    stump:
      "Stump grinding in Gardner is straightforward on drained soils until March mud arrives. We grind below grade for lawn or a new planting offset from the old root plate. Frozen weeks are often the cleanest time to bring the grinder down a longer drive.",
    storm:
      "Storm calls in Gardner follow ice and nor’easters. Exposed pine and spruce fail as whole stems or hung tops. A tree on a camp or a house is triaged first. A hanger over an empty side yard can wait for a scheduled climb.",
    faqs: [
      {
        q: "Should a Gardner windbreak pine row all come down at once?",
        a: "Not automatically. We take the stems that threaten the house or that have split, and we leave a row alone when it is still sound and still doing its job as a screen.",
      },
      {
        q: "Is winter a good time for Gardner tree work?",
        a: "Often yes, if the drive is plowed and the ground is frozen. Weight on a frozen drive beats ruts in April. Ice on the tree itself is a different question, and hung tops wait for a safe climb.",
      },
    ],
  },
  {
    slug: "westminster",
    name: "Westminster",
    county: "Worcester County",
    title: "Tree Service in Westminster, MA",
    description:
      "Tree removal, view work, and pruning in Westminster, MA. Lake properties, village lots, and wooded home sites around Wachusett.",
    h1: "Tree service in Westminster, Massachusetts",
    lede:
      "Westminster is the mix in the middle: a village, lake properties, and wooded lots between Route 2 and Wachusett. One call is a yard maple. The next is a view that closed in, or a pine over a camp.",
    conditions:
      "The town runs from compact streets near the common to long driveways and shore lots. White pine and oak dominate the newer cuts; older roads still have sugar maples. Ice collects on the exposed lots. Spring access is the recurring constraint, especially where a driveway climbs and the turnaround is lawn.",
    work:
      "Hazard pine removals, selective view clearing, deadwood on oaks, and stump grinding so a yard can be mowed. We also handle storm breakage on the lake roads, where a single tree can block a shared drive. If the work turns into clearing along a wet edge, we stop and talk about the conservation commission before expanding the job.",
    access:
      "Measure the driveway before you assume a chip truck fits. Some camps are a walk with a smaller setup, and the quote should say that. Crane work is reserved for trees over roofs with no lay. Frozen weeks in midwinter are often the cleanest time to bring weight in.",
    places:
      "The village center, lake roads, properties off Route 2A and Route 140, and the wooded home lots between Gardner and the mountain.",
    nearby: ["fitchburg", "gardner", "hubbardston", "princeton"],
    removal:
      "Tree removal in Westminster splits between village maples and pines over camps and lake houses. Village trees are climbed. Shore and wooded lots sometimes allow a partial fell if the lay is open and the bank stays intact. A pine over a camp roof is taken apart, not dropped toward the water.",
    pruning:
      "Pruning in Westminster is deadwood on oaks and maples, plus clearance on trees worth keeping near the house. View work is selective. Stripping every stem for a sightline creates a wind problem and, near a wet edge, a conservation problem.",
    stump:
      "Stump grinding in Westminster has to fit the drive. If the grinder cannot reach the stump, the quote includes the extra handling. We grind below grade and stay off septic fields that sit closer to old stumps than the current owner remembers.",
    storm:
      "Storm work in Westminster includes shared lake drives blocked by a single tree. Access for the neighbors matters as much as the tree on the camp. We clear the way out, then deal with hangers over roofs.",
    faqs: [
      {
        q: "Can you clear a Westminster view without stripping the lot?",
        a: "Yes. View work is selective. We mark the stems that actually block the sightline and leave sound trees that hold the bank or the wind edge.",
      },
      {
        q: "What if a Westminster camp driveway cannot take a chip truck?",
        a: "We stage where the truck can leave and carry or drag brush farther. The quote should say that. A stuck truck and a rutted drive cost more than the extra handling.",
      },
    ],
  },
  {
    slug: "ashburnham",
    name: "Ashburnham",
    county: "Worcester County",
    title: "Tree Service in Ashburnham, MA",
    description:
      "Tree service in Ashburnham, MA for camp roads, shoreline pines, and hemlock around the Naukeag lakes and Lake Watatic.",
    h1: "Tree service in Ashburnham, Massachusetts",
    lede:
      "Ashburnham work happens on camp roads and lake edges as often as it happens in a suburban yard. The trees lean over water, the roads were not built for a loaded truck, and hemlock and white pine are the species in the conversation.",
    conditions:
      "Lower Naukeag, Upper Naukeag, Lake Watatic, and the roads toward Ashburnham State Forest stay cooler and shadier. Hemlock woolly adelgid shows up on those screens. Pines planted or volunteered along the shore now reach over docks and roofs. Seasonal camps sit empty in winter, which is sometimes when the tree fails and nobody is there to hear it.",
    work:
      "Shoreline removals planned so the wood does not end up in the lake, hemlock evaluations before anyone sells a treatment, and whole-tree failures after ice. View work is common and should stay selective. Stripping a bank is a good way to create an erosion problem and a conservation issue in the same afternoon.",
    access:
      "Narrow camp roads, limited turnarounds, and soft shoulders. We stage where the truck can actually leave, even if that means a longer drag to the chipper. Winter access is often better than April. If a road association has weight limits or a gate, tell us when you call.",
    places:
      "The Naukeag lakes, Lake Watatic, the village, and the roads toward Ashby, Winchendon, and Ashburnham State Forest.",
    nearby: ["winchendon", "ashby", "westminster", "gardner"],
    removal:
      "Tree removal in Ashburnham is planned around water and camp roads. Shoreline pines are taken apart so sections do not roll into the lake. Hemlocks that adelgid has thinned are judged before anyone climbs. A failed pine on an empty winter camp is still a roof job, even if nobody heard it fall.",
    pruning:
      "Pruning in Ashburnham is deadwood and light clearance, plus an honest look at hemlock screens. A hedge that is still thick can be kept. A hedge that is already gray may not be worth a treatment program. We show you the branches before anyone sells a spray.",
    stump:
      "Stump grinding in Ashburnham depends on whether the machine can reach the camp. Shore stumps stay out of the water. We grind below grade on yard stumps and leave bank roots alone when pulling them would start erosion.",
    storm:
      "Storm calls in Ashburnham are ice on white pine and spruce, often on camps that sit empty. A tree on a roof or across a shared camp road goes first. Hung tops over a dock wait for a safe setup, not a neighbor with a rope.",
    faqs: [
      {
        q: "Do Ashburnham lake roads limit the truck you can bring?",
        a: "Often yes. Narrow camp roads, gates, and weight limits change the setup. Tell us about the road association when you call so the right equipment shows up.",
      },
      {
        q: "Should I treat hemlock woolly adelgid in Ashburnham?",
        a: "Light infestations on a screen that is still thick can be a treatment candidate. A hedge that is already gray may not be worth the program. We look at the branches before recommending either path.",
      },
    ],
  },
  {
    slug: "lunenburg",
    name: "Lunenburg",
    county: "Worcester County",
    title: "Tree Service in Lunenburg, MA",
    description:
      "Tree removal and pruning in Lunenburg, MA. Mature maples, stone-wall yards, and overgrown pines around the common and Hickory Hills.",
    h1: "Tree service in Lunenburg, Massachusetts",
    lede:
      "Lunenburg still has the trees people picture when they say New England: sugar maples, stone walls, and the occasional white pine that has outgrown a cape. The jobs are careful ones, close to walls, walks, and roofs.",
    conditions:
      "The common and the older roads hold large maples with surface roots and deadwood. Hickory Hills and the surrounding neighborhoods add pines and oaks on smaller house lots. Stone walls run close to trunks that were seedlings when the wall was already old. Those walls do not forgive a sloppy fell.",
    work:
      "Deadwood and structural pruning on maples worth keeping, removal of pines with split stems over bedroom wings, and stump grinding that stays off the wall and the walk. We also take storm-damaged limbs after wet snow, which this town collects because the crowns are broad and old.",
    access:
      "Village streets can take a bucket for the smaller trees. Walls, septic fields, and ornamental gardens decide where the brush can be carried. We ask where the leach field is before the grinder comes out. If the trunk is in the town’s right of way, the tree warden gets the first call.",
    places:
      "The town common, Hickory Hills, the roads toward Townsend and Fitchburg, and the capes and colonials with one dominant yard tree.",
    nearby: ["fitchburg", "leominster", "townsend", "shirley"],
    removal:
      "Tree removal in Lunenburg is careful work beside stone walls and old maples. A pine with a split stem over a bedroom wing is dismantled. A maple the street would miss is pruned if the structure is still sound. Walls do not forgive a fell that was aimed at the lawn and landed on the stone.",
    pruning:
      "Pruning in Lunenburg is the job that keeps the town looking like itself. Deadwood comes out of sugar maples. Heavy ends are reduced back to laterals. We do not top a maple on the common roads and call it maintenance.",
    stump:
      "Stump grinding in Lunenburg stays off stone walls, walks, and leach fields. Old stumps sit closer to walls than people remember. We grind below grade and ask about septic before the wheel starts.",
    storm:
      "Storm calls in Lunenburg follow wet snow on broad, old crowns. Limbs come down on walks and roofs. We clear what is on the structure and schedule the hangers that are still overhead.",
    faqs: [
      {
        q: "Can you remove a Lunenburg tree without damaging a stone wall?",
        a: "That is the plan. Trees beside walls are climbed and lowered, or felled only when the lay is clearly away from the stone. We walk the wall with you before the quote.",
      },
      {
        q: "Who decides on a Lunenburg tree in the right of way?",
        a: "If the trunk is in the town right of way, the tree warden gets the first call. Yard trees on private lots are generally the owner’s.",
      },
    ],
  },
  {
    slug: "townsend",
    name: "Townsend",
    county: "Middlesex County",
    title: "Tree Service in Townsend, MA",
    description:
      "Tree service in Townsend, MA. Pasture oaks, declining ash, and long-driveway removals in the Harbor, West Townsend, and Townsend Hill.",
    h1: "Tree service in Townsend, Massachusetts",
    lede:
      "Townsend has more room to work than Clinton or Fitchburg, until a stone wall, a sugar house, or a lean toward the neighbor’s field is in the way. Ash decline and field-edge oaks are the calls we see most.",
    conditions:
      "The Harbor is the compact center. West Townsend and Townsend Hill open into pasture, woodlots, and long driveways. Emerald ash borer has been taking roadside ash, and those trees get brittle as they die. Oaks at the edge of old fields carry wide limbs over outbuildings. The soils are fine in a dry week and soft on the shoulders in March.",
    work:
      "Ash removals before they fail on their own, oak deadwood, pine takedowns near houses, and cleanup after wind on the exposed hill roads. Firewood is often part of the conversation. We will leave lengths if you want them and haul the brush.",
    access:
      "Tell us if the driveway is seasonal or posted. A truck that fits in July may not belong there in mud season. There is usually a place to lay a tree, which keeps these jobs simpler than mill-city dismantles, but the wood still has to reach the chipper without crossing a wall.",
    places:
      "Townsend Harbor, West Townsend, Townsend Hill, and the roads toward Ashby, Pepperell, and Lunenburg.",
    nearby: ["lunenburg", "pepperell", "ashby", "shirley"],
    removal:
      "Tree removal in Townsend is often ash that emerald ash borer has dried from the top, or a field-edge oak over an outbuilding. Dead ash is brittle, so earlier removals are calmer jobs. There is usually a lay, until a stone wall or a sugar house is in the way. Firewood lengths stay if you heat with them.",
    pruning:
      "Pruning in Townsend is oak deadwood and clearance over drives and barns. Wide field-edge limbs are reduced back to sound wood when the tree is worth keeping. Ash that is more than half dead is a removal conversation, not a pruning visit.",
    stump:
      "Stump grinding in Townsend is easier in a dry week than in March. Long drives need a check on mud and turning room. We grind below grade and stay off walls. Ash stumps can sprout, so a follow-up look the next season is part of a clean finish.",
    storm:
      "Storm work in Townsend follows wind on the exposed hill roads. Whole stems fail more often than single limbs. A tree across a long drive is an access problem first. We clear the way in, then the hangers over buildings.",
    faqs: [
      {
        q: "Should a declining Townsend ash come down before it dies completely?",
        a: "If it stands over a drive or a building, yes, plan it while the wood is still predictable. Dead ash gets brittle and more expensive to climb.",
      },
      {
        q: "Will you leave Townsend firewood on site?",
        a: "Yes, if you want it. Say so when we quote. Brush is hauled. Do not move ash firewood off the property.",
      },
    ],
  },
  {
    slug: "sterling",
    name: "Sterling",
    county: "Worcester County",
    title: "Tree Service in Sterling, MA",
    description:
      "Tree removal and pruning in Sterling, MA. Yard trees, stone walls, and careful access on lots east of the Wachusett Reservoir.",
    h1: "Tree service in Sterling, Massachusetts",
    lede:
      "Sterling jobs are yard trees with consequences: a maple over a colonial, a pine row on a lot that sheds water toward a wetland, a stump two feet from a stone wall. The reservoir is the backdrop. The work is still a house lot.",
    conditions:
      "East of Wachusett Reservoir the town mixes village streets, Justice Hill, and newer homes cut into woods. Maples and oaks are the keepers. White pines are the trees that outgrow the plan. People here notice runoff and walls. A job that ruts a wet lawn in April is a failed job even if the tree fell where we aimed it.",
    work:
      "Removals of hazard pines, pruning on mature maples, and grinding that respects septic layout and walls. We also do selective clearing when a lot has filled in, with a harder stop near streams and reservoir-sensitive edges. If the scope is bigger than a home lot, say so at the start so permits can be sorted.",
    access:
      "Frozen ground is often the right week to cross a yard. We will schedule for that instead of pretending April sod can take a chip truck. Narrow drives off the village need a measured setup. Crane days are for trees the house is sitting under, not for open rear yards.",
    places:
      "Sterling center, Justice Hill, the roads toward Lancaster and Leominster, and home lots on the reservoir side of town where drainage matters.",
    nearby: ["leominster", "clinton", "lancaster", "princeton"],
    removal:
      "Tree removal in Sterling is hazard pines and yard trees over colonials. Reservoir-side lots need a plan that does not rut the lawn or send wood toward a wet edge. Open rear yards can take a partial fell. Trees the house is sitting under are climbed or lifted with a crane.",
    pruning:
      "Pruning in Sterling is structural work on maples and oaks worth keeping. We reduce heavy ends, clear roofs, and leave the crown intact. Pine rows that have outgrown the plan are often a removal, not a topping.",
    stump:
      "Stump grinding in Sterling stays off stone walls and septic. We grind below grade and schedule the grinder for firm ground when the yard is soft. Chips can stay for beds or leave.",
    storm:
      "Storm calls in Sterling are limbs on roofs and pines that opened in ice. We get weight off the house first. Yard cleanup waits for daylight and firm ground if the lawn cannot take the truck.",
    faqs: [
      {
        q: "Do Sterling reservoir-side lots need extra care?",
        a: "Yes. Drainage, walls, and wet edges change access and clearing. A single hazardous yard tree is different from clearing along a stream. We stop and talk permits when the scope grows.",
      },
      {
        q: "Will you wait for frozen ground in Sterling?",
        a: "If April sod cannot take a chip truck, yes. A rutted lawn is a failed job even when the tree came down cleanly.",
      },
    ],
  },
  {
    slug: "clinton",
    name: "Clinton",
    county: "Worcester County",
    title: "Tree Service in Clinton, MA",
    description:
      "Tree removal in Clinton, MA for narrow mill-town lots. Sectional dismantling around houses, fences, and close service wires.",
    h1: "Tree service in Clinton, Massachusetts",
    lede:
      "Clinton is a mill town with short yards and tall trees. The Wachusett Dam is the landmark. The phone call is a maple in a forty-foot-wide lot, with a fence on one side and a wire on the other.",
    conditions:
      "Housing is close. Maples and the occasional pine have been headed back for years and still fill the yard. Sidewalks, parked cars, and service drops leave very little lay. Some trees are in the public way even when they feel like they belong to the house. Those go through the town before a saw starts.",
    work:
      "Almost every removal is sectional. Pruning is deadwood and clearance off roofs and chimneys. Stumps get ground because otherwise the yard is gone. Storm work is a limb on a roof or a split leader over the neighbor, and it needs ropes more than it needs a hero fell.",
    access:
      "If the bucket cannot stage on the street without blocking the block, we climb. We plan the landing zone with you, including whose fence is in play. A crane is justified when the crown covers more than one building and there is a street setup that can hold it.",
    places:
      "The downtown streets, the neighborhoods above the mills, lots near the dam and reservoir roads, and the tight residential blocks toward Lancaster and Bolton.",
    nearby: ["lancaster", "sterling", "berlin", "bolton"],
    removal:
      "Tree removal in Clinton is almost always sectional. Lots are short, fences are close, and service drops sit in the crown. We climb and lower. A crane is for crowns that cover more than one building when the street can hold the setup. Hero fells do not belong on these blocks.",
    pruning:
      "Pruning in Clinton is deadwood and clearance off roofs and chimneys. Many of these maples have been headed back for years. We cut back to sound laterals where we can, and we say so when the tree is too far gone for pruning to help.",
    stump:
      "Stump grinding in Clinton is how the yard comes back. A stump left at mower height takes the whole side yard. We grind below grade and stay off walks, fences, and any service the flags have not cleared.",
    storm:
      "Storm work in Clinton is a limb on a roof or a split leader over the neighbor. Ropes matter more than a saw from a ladder. We clear the structure and leave the roof ready for a roofer.",
    faqs: [
      {
        q: "Can a Clinton tree be felled in one piece?",
        a: "Rarely. Most lots have no lay. The tree is taken apart in sections so pieces do not land on a fence, a wire, or the neighbor’s roof.",
      },
      {
        q: "What if a Clinton tree is in the public way?",
        a: "Some trunks sit in the public way even when they feel like they belong to the house. Those go through the town before a saw starts. We flag that on the walkthrough.",
      },
    ],
  },
  {
    slug: "lancaster",
    name: "Lancaster",
    county: "Worcester County",
    title: "Tree Service in Lancaster, MA",
    description:
      "Tree service in Lancaster, MA for field-edge oaks, river-bottom maples, and pines behind houses off Route 70 and Route 117.",
    h1: "Tree service in Lancaster, Massachusetts",
    lede:
      "Lancaster still reads as orchard and river country. The trees that call us are field-edge oaks, big maples near the older houses, and pine stands behind homes built into former edges along Route 70 and Route 117.",
    conditions:
      "The Nashua River intervales are flatter and wetter. Upland lots dry out and grow pine that is now too close to new roofs. Old orchard parcels often have one wolf tree at the corner of a field, wide and partly hollow, over a shed or a stone wall. Wind has room to work here, so failures can be whole trees rather than single limbs.",
    work:
      "Removals of pines that have leaned toward houses, pruning and cabling on oaks worth keeping, and lot-edge clearing when a stand has crept into the yard. Wood haul-away is a bigger part of the quote than in Clinton because the trees and the piles are larger. We leave firewood when you ask.",
    access:
      "There is usually room to drop at least part of the tree, which keeps the price honest. Wet ground near the river is the catch. We will not cross a soft field to save a five-minute walk. Tell us about culverts and narrow bridges before we send the larger truck.",
    places:
      "South Lancaster, the center, the Route 70 and Route 117 corridors, and properties along the Nashua where the yard turns to river bottom.",
    nearby: ["clinton", "sterling", "leominster", "bolton"],
    removal:
      "Tree removal in Lancaster includes pines that have leaned toward new roofs and wolf trees over sheds. There is often room to drop part of the tree. River-bottom lots change that plan when the ground is soft. We keep trucks off wet fields and walk the wood if we have to.",
    pruning:
      "Pruning in Lancaster is oak deadwood and structural work on trees worth keeping. A sound oak with a heavy co-dominant stem can be a cable candidate. A hollow wolf tree over a shed is usually a removal.",
    stump:
      "Stump grinding in Lancaster follows larger trees, so the holes are larger. We grind below grade and stay off walls. Soft ground near the Nashua can wait for a drier week.",
    storm:
      "Storm calls in Lancaster are often whole-tree failures because the wind has room. A tree across a drive or on a house goes first. Field trees down in the open can be scheduled.",
    faqs: [
      {
        q: "Can you cable a Lancaster oak instead of removing it?",
        a: "If the union is sound and the wood above it is solid, cabling can keep a valuable oak. A hollow or split trunk over a target is a removal.",
      },
      {
        q: "Do wet Lancaster fields limit equipment?",
        a: "Yes. We will not cross a soft field to save a short walk. Tell us about culverts and narrow bridges before we send the larger truck.",
      },
    ],
  },
  {
    slug: "winchendon",
    name: "Winchendon",
    county: "Worcester County",
    title: "Tree Service in Winchendon, MA",
    description:
      "Tree service in Winchendon, MA. High-elevation pine and spruce removals, storm cleanup, and firewood-length cuts on long driveways.",
    h1: "Tree service in Winchendon, Massachusetts",
    lede:
      "Winchendon is colder, higher, and farther between driveways. The trees are pine and spruce, the ice stays, and a lot of households want the wood left in lengths they can split.",
    conditions:
      "Toy Town’s edge lots run toward Ashburnham State Forest and the Royalston line. Exposed spruce and white pine take ice and wind, and failures are often a whole stem or a hung top. Driveways are long, sometimes steep, and not always plowed to the width of a chip truck. The woods are close, so a hazard tree and a woodlot tree get confused until someone walks it.",
    work:
      "Hazard removals near houses and camps, hung tops after ice, and selective clearing along a home’s edge. We buck firewood lengths and haul the brush when that is the deal. Hemlock screens get a health look before a pruning pitch, because adelgid decides whether the hedge is worth keeping.",
    access:
      "Winter can be the easy season if the drive is plowed and frozen, and the hard season if it is icy and narrow. We will ask for the turning spot and the plow width. If the truck stops at the road, the quote includes the extra handling. That is cheaper than a stuck truck and a rutted drive.",
    places:
      "Winchendon center, the roads toward Ashburnham and Royalston, Waterville, and the camp and wooded home lots on the north side of town.",
    nearby: ["ashburnham", "gardner", "templeton", "royalston"],
    removal:
      "Tree removal in Winchendon is hazard pine and spruce near houses and camps. Hung tops after ice are climbed when the stem is safe enough. Firewood lengths stay if you want them. A woodlot tree in the back acre is a different job from a stem over the only heated building.",
    pruning:
      "Pruning in Winchendon is deadwood and clearance, plus a health look at hemlock screens. Adelgid decides whether the hedge is worth keeping. We do not top spruce to make them shorter.",
    stump:
      "Stump grinding in Winchendon depends on plow width and turning room. If the grinder stops at the road, the quote includes the extra handling. We grind below grade on yard stumps.",
    storm:
      "Storm calls in Winchendon follow ice that stays. Hung tops and whole stems fail on exposed lots. A tree on a camp or across the only plowed drive goes first. Woodlot blowdowns can wait.",
    faqs: [
      {
        q: "Do Winchendon driveways need to be plowed before tree work?",
        a: "If the truck has to reach the tree, yes, to a width the equipment can use. Tell us the turning spot. If we stop at the road, the quote includes the extra handling.",
      },
      {
        q: "Will you buck Winchendon trees into firewood lengths?",
        a: "Yes. Say so when we quote. Brush is hauled. Trunk wood can stay in lengths you can split.",
      },
    ],
  },
  {
    slug: "athol",
    name: "Athol",
    county: "Worcester County",
    title: "Tree Service in Athol, MA",
    description:
      "Tree removal and storm cleanup in Athol, MA. Village trees in tight spots and ridge-lot failures above the Millers River.",
    h1: "Tree service in Athol, Massachusetts",
    lede:
      "Athol splits into two kinds of tree work: village trees with no place to fall, and ridge lots above the Millers River where wind takes a whole pine. We price them as different jobs because they are.",
    conditions:
      "The downtown and the older streets are a mill village, with maples over close houses and wires along the road. A mile out, the ground rises toward Phillipston, Royalston, and the Petersham line, and the lots turn to woods. Exposed edges lose leaders in nor’easters. Ash decline is visible on the rural roads and those trees get brittle as they die.",
    work:
      "Sectional removals in the village, whole-tree or partial fells on the ridges when there is a lay, storm cleanup after wind, and pruning on shade trees people want to keep. We also grind stumps in town yards where the remaining space has to function as a yard.",
    access:
      "Village streets need the same care as Clinton: ropes, a plan for cars, and a utility call if a primary line is involved. Rural drives need a check on mud, bridges, and overhead clearance. Tell us which Athol you are in when you call so the right truck shows up.",
    places:
      "Athol center, the streets above the Millers River, and the ridge roads toward Phillipston, Royalston, and Petersham.",
    nearby: ["phillipston", "royalston", "templeton"],
    removal:
      "Tree removal in Athol depends on which Athol you are in. Village maples are climbed and lowered. Ridge pines can sometimes be felled in part when the lay is open. Dead ash on the rural roads comes down before it fails on its own. Tell us the street so the right truck shows up.",
    pruning:
      "Pruning in Athol is deadwood and clearance on village shade trees, and structural work on maples people want to keep. Ridge trees that have lost leaders in a nor’easter are cleaned back to sound wood or removed if the stem is done.",
    stump:
      "Stump grinding in Athol village yards matters because the remaining space has to function as a yard. Rural stumps are simpler unless the drive is soft or the bridge is narrow.",
    storm:
      "Storm work in Athol is village limbs on roofs and ridge failures after wind. We triage trees on houses and blocked access first. A pine down in the back woods can wait.",
    faqs: [
      {
        q: "Why does it matter whether an Athol job is in the village or on a ridge?",
        a: "Village trees have no lay and need ropes. Ridge lots may allow a partial fell and need a check on mud, bridges, and overhead clearance. The truck and the price follow that difference.",
      },
      {
        q: "Do you remove declining ash in Athol?",
        a: "Yes. Ash on the rural roads gets brittle as it dies. Removing it while the wood is still predictable is safer and usually cheaper than waiting for a standing snag.",
      },
    ],
  },
  {
    slug: "ashby",
    name: "Ashby",
    county: "Middlesex County",
    title: "Tree Service in Ashby, MA",
    description:
      "Tree service in Ashby, MA for high, wooded lots, long drives, and white pine between Fitchburg, Ashburnham, and the New Hampshire line.",
    h1: "Tree service in Ashby, Massachusetts",
    lede:
      "Ashby sits high between Fitchburg and the state line. Lots are wooded, drives are long, and white pine and hemlock are the trees that decide the week.",
    conditions:
      "The town climbs away from Fitchburg toward New Ipswich. Houses sit in cuts in the woods more often than on village streets. Ice stays longer. Hemlock screens shade the north sides of camps and newer homes. Mud season is real on the steeper drives.",
    work:
      "Hazard pine removals, hung tops after ice, hemlock evaluations, and selective edge clearing. Firewood is a normal request. We leave lengths when you want them and haul the brush.",
    access:
      "Tell us the plow width and the turning spot. A truck that fits in August may stop at the road in March. If we stage at the pavement, the quote includes the extra handling.",
    places:
      "Ashby center, the roads toward Fitchburg and Ashburnham, and the wooded home lots toward the New Hampshire line.",
    nearby: ["fitchburg", "ashburnham", "townsend", "lunenburg"],
    removal:
      "Tree removal in Ashby is usually a pine or hemlock over a house cut into the woods. There is sometimes a lay behind the building and never a lay toward the drive. We climb when the crown covers the roof. Ice-hung tops wait for a safe stem.",
    pruning:
      "Pruning in Ashby is deadwood and clearance, plus an honest look at hemlock. A screen that is still thick can stay. A screen that adelgid has grayed out is a removal or a treatment conversation, not a topping.",
    stump:
      "Stump grinding in Ashby depends on whether the grinder can reach the yard. We grind below grade on house-lot stumps and leave woodland stumps low when the machine cannot get there.",
    storm:
      "Storm calls in Ashby follow ice that lingers at elevation. A tree on a house or across the only drive goes first. Blowdowns in the back woods can be scheduled.",
    faqs: [
      {
        q: "Do you serve Ashby even though it is off Route 2?",
        a: "Yes. Ashby is inside the same driving range as Fitchburg and Ashburnham. Long drives and plow width are the planning details, not a reason to decline the town.",
      },
      {
        q: "Is mud season a problem for Ashby tree work?",
        a: "On the steeper drives, yes. We will wait for firm or frozen ground rather than rut a driveway that is your only way in.",
      },
    ],
  },
  {
    slug: "templeton",
    name: "Templeton",
    county: "Worcester County",
    title: "Tree Service in Templeton, MA",
    description:
      "Tree service in Templeton, MA. Pine removals, village trees in Baldwinville and Templeton center, and storm cleanup along Route 2.",
    h1: "Tree service in Templeton, Massachusetts",
    lede:
      "Templeton sits between Gardner and Athol, with village trees in Baldwinville and Templeton center and pine lots on the roads between them. Route 2 is the spine. The jobs are still house lots.",
    conditions:
      "Baldwinville and the center hold older maples over closer houses. The roads toward Phillipston and Hubbardston open into pine, oak, and longer drives. Elevation and exposure bring ice. Route 2 noise is not the issue. Access off the side roads is.",
    work:
      "Sectional removals in the villages, pine takedowns on the outer lots, ash removals as trees decline, and storm cleanup after wind. We prune maples people want to keep and grind stumps in the tighter yards.",
    access:
      "Village streets need a plan for cars and wires. Outer drives need a check on mud and turning room. Tell us whether you are in Baldwinville, the center, or out toward the town lines.",
    places:
      "Templeton center, Baldwinville, Otter River, and the roads toward Gardner, Phillipston, and Hubbardston.",
    nearby: ["gardner", "athol", "phillipston", "hubbardston"],
    removal:
      "Tree removal in Templeton is village maples taken apart and pines on the outer lots that can sometimes be felled in part. Baldwinville yards are tighter than the roads toward Hubbardston. The quote follows the lot, not the town name.",
    pruning:
      "Pruning in Templeton is deadwood and clearance on village maples, and structural work on oaks people want to keep. We do not top a center-of-town shade tree to get it off a roof.",
    stump:
      "Stump grinding in Templeton village yards restores the small lawn. Outer-lot stumps are simpler unless the drive is soft. Dig Safe comes first near services.",
    storm:
      "Storm calls in Templeton follow ice and wind along the Route 2 corridor. Village limbs on roofs go first. A pine down on an outer lot is triaged by whether it blocks the drive or sits on a building.",
    faqs: [
      {
        q: "Do you cover both Baldwinville and Templeton center?",
        a: "Yes. They are different lots. Baldwinville and the center are tighter. The outer roads have more room and longer drives. Tell us which one when you call.",
      },
      {
        q: "Can you remove a Templeton pine after an ice storm?",
        a: "Yes. Hung tops and split stems are climbed when the tree is safe enough. A tree on a house is scheduled ahead of yard cleanup.",
      },
    ],
  },
  {
    slug: "hubbardston",
    name: "Hubbardston",
    county: "Worcester County",
    title: "Tree Service in Hubbardston, MA",
    description:
      "Tree service in Hubbardston, MA for rural lots, long drives, and hazard pines between Westminster, Princeton, and Templeton.",
    h1: "Tree service in Hubbardston, Massachusetts",
    lede:
      "Hubbardston is rural on purpose. Houses sit back from the road, drives are long, and a single tree across that drive is the whole emergency.",
    conditions:
      "The town is woods, stone walls, and scattered homes between Westminster, Princeton, and Templeton. White pine, oak, and maple are the yard trees. Ice and wind have room to work. Cell service and plow width both matter when you call.",
    work:
      "Hazard removals near houses, storm cleanup on long drives, oak deadwood, and selective edge clearing. Firewood lengths are a common request. We haul brush and leave trunk wood when that is the deal.",
    access:
      "The driveway is the job site. Tell us if it is steep, seasonal, or posted. We will ask for the turning spot before we send the larger truck.",
    places:
      "Hubbardston center, the roads toward Westminster and Princeton, and the wooded home lots toward Templeton and Rutland.",
    nearby: ["westminster", "princeton", "templeton", "gardner"],
    removal:
      "Tree removal in Hubbardston is hazard pines and oaks near houses set back from the road. There is often room to drop part of the tree. The constraint is getting the truck to the tree and getting the wood back out without crossing a wall.",
    pruning:
      "Pruning in Hubbardston is oak deadwood and clearance over drives and roofs. Wide limbs are reduced back to sound wood when the tree is worth keeping.",
    stump:
      "Stump grinding in Hubbardston depends on drive access. If the grinder can reach the stump, we take it below grade. If it cannot, we say so in the quote.",
    storm:
      "Storm calls in Hubbardston are often a single tree across the only driveway. That is an access emergency even when the house is untouched. We clear the way in, then the hangers over buildings.",
    faqs: [
      {
        q: "Is a tree across a Hubbardston driveway an emergency?",
        a: "If it is the only way in or out, yes. We clear access first. A tree down in the back woods can wait for a scheduled day.",
      },
      {
        q: "Do long Hubbardston drives change the quote?",
        a: "They can. Turning room, plow width, and whether the truck reaches the tree all change handling. We ask those questions before we price the job.",
      },
    ],
  },
  {
    slug: "princeton",
    name: "Princeton",
    county: "Worcester County",
    title: "Tree Service in Princeton, MA",
    description:
      "Tree service in Princeton, MA. High-elevation wind and ice work, Wachusett-side lots, and careful clearing near conservation land.",
    h1: "Tree service in Princeton, Massachusetts",
    lede:
      "Princeton sits against Wachusett. Elevation brings wind and ice, lots are wooded, and conservation land is never far from a backyard edge.",
    conditions:
      "The mountain sets the weather. Exposed lots lose leaders. Newer homes cut into woods have pines that now reach the roof. Older roads hold maples and stone walls. Work near wet edges and conservation boundaries needs a pause before the scope grows.",
    work:
      "Hazard removals after wind and ice, pruning on maples worth keeping, selective view work, and stump grinding on house lots. We do not treat a backyard edge against conservation land as an invitation to clear the woods.",
    access:
      "Steep drives and winter ice change the truck plan. Tell us the grade and the plow width. Crane work is for trees over roofs with no lay.",
    places:
      "Princeton center, the roads toward Wachusett, and home lots toward Westminster, Hubbardston, and Sterling.",
    nearby: ["westminster", "hubbardston", "sterling", "leominster"],
    removal:
      "Tree removal in Princeton is wind and ice damage plus pines that have outgrown house lots cut into the woods. Exposed stems fail as leaders or whole trees. We climb when the roof is under the crown. Open rear lots sometimes allow a partial fell.",
    pruning:
      "Pruning in Princeton is structural work on maples and oaks, and cleanup of broken leaders back to sound wood. View pruning stays selective so the remaining trees still hold the wind edge.",
    stump:
      "Stump grinding in Princeton follows house-lot removals. Steep drives need a check before the grinder comes up. We grind below grade and stay off walls.",
    storm:
      "Storm calls in Princeton follow mountain weather. Hung tops and failed leaders over houses go first. A tree down on conservation land is not our job. A tree down on your drive is.",
    faqs: [
      {
        q: "Does Wachusett weather change Princeton tree work?",
        a: "Yes. Elevation brings more wind and ice, and exposed lots lose leaders more often. We plan climbs and storm calls with that exposure in mind.",
      },
      {
        q: "Can you clear to a Princeton conservation boundary?",
        a: "We clear house lots and hazard trees. Expanding into conservation land or a wet edge is a permit conversation first, not a same-day add-on.",
      },
    ],
  },
  {
    slug: "shirley",
    name: "Shirley",
    county: "Middlesex County",
    title: "Tree Service in Shirley, MA",
    description:
      "Tree service in Shirley, MA. Village maples, yard pines, and storm cleanup between Lunenburg, Ayer, and Groton.",
    h1: "Tree service in Shirley, Massachusetts",
    lede:
      "Shirley is a compact town with village maples, smaller yards, and pines on the edges toward Lunenburg and Ayer. The jobs are close to houses.",
    conditions:
      "The center and the older streets hold maples over capes and colonials. Outer roads open a little, then meet woods and wetlands. Yards are smaller than Townsend and larger than downtown Clinton. Wet ground near the brooks stays soft in spring.",
    work:
      "Sectional removals, deadwood pruning, stump grinding, and storm limbs on roofs. We also take declining ash on the outer roads before it becomes brittle.",
    access:
      "Village streets need a plan for cars. Outer drives need a check on mud. Tell us the street so we know which Shirley you are in.",
    places:
      "Shirley center, Shirley Village, and the roads toward Lunenburg, Ayer, and Groton.",
    nearby: ["lunenburg", "townsend", "lancaster", "pepperell"],
    removal:
      "Tree removal in Shirley is mostly sectional. Maples and pines sit close to houses. We climb and lower. Outer lots sometimes allow a partial fell if the lay is open and the ground is firm.",
    pruning:
      "Pruning in Shirley is deadwood and clearance on village maples. We reduce heavy ends back to laterals and leave the crown intact.",
    stump:
      "Stump grinding in Shirley restores small yards. We grind below grade and stay off walks and septic. Soft ground near the brooks can wait for a drier week.",
    storm:
      "Storm calls in Shirley are limbs on roofs and split leaders over neighbors. We clear structures first. Yard brush can be scheduled.",
    faqs: [
      {
        q: "Do you serve Shirley along with Lunenburg and Townsend?",
        a: "Yes. Shirley is inside the same North Central service area. Village lots and outer roads are quoted as the different jobs they are.",
      },
      {
        q: "Can you grind a stump in a small Shirley yard?",
        a: "Yes. Small yards are where a leftover stump matters most. We grind below grade and stay off walks and septic.",
      },
    ],
  },
  {
    slug: "pepperell",
    name: "Pepperell",
    county: "Middlesex County",
    title: "Tree Service in Pepperell, MA",
    description:
      "Tree service in Pepperell, MA. Village shade trees, Nashua River lots, and pine and oak removals toward Townsend and Groton.",
    h1: "Tree service in Pepperell, Massachusetts",
    lede:
      "Pepperell mixes a village of older shade trees with river lots and wooded edges toward Townsend and Groton. The Nashua is the landmark. The work is still a house lot.",
    conditions:
      "The center holds maples and oaks over older houses. River-side properties stay wetter. Outer roads grow pine and declining ash. Spring access near the river is the recurring constraint.",
    work:
      "Village removals taken apart around houses, ash removals on the outer roads, oak pruning, and storm cleanup. We grind stumps in the tighter yards and leave firewood when you ask.",
    access:
      "Village streets need a plan for cars and wires. River lots need a check on soft ground. Tell us if the drive crosses a wet swale.",
    places:
      "Pepperell center, East Pepperell, and the roads toward Townsend, Groton, and the Nashua River.",
    nearby: ["townsend", "shirley", "lunenburg", "ashby"],
    removal:
      "Tree removal in Pepperell is village maples climbed around houses and outer-road ash and pine that can sometimes be felled in part. River lots change the truck plan when the ground is soft. We keep equipment off wet banks.",
    pruning:
      "Pruning in Pepperell is deadwood and clearance on village shade trees, and structural work on oaks worth keeping. Ash that is more than half dead is a removal conversation.",
    stump:
      "Stump grinding in Pepperell village yards restores the lawn. River-side stumps wait for firm ground if the yard cannot take the machine.",
    storm:
      "Storm calls in Pepperell are limbs on roofs and trees across drives. River-road blowdowns are triaged by whether they block access or sit on a building.",
    faqs: [
      {
        q: "Do Pepperell river lots limit tree equipment?",
        a: "They can. Soft ground and wet banks change where a truck can sit. We will wait for firmer conditions rather than rut a river-side yard.",
      },
      {
        q: "Do you remove declining ash in Pepperell?",
        a: "Yes. Outer-road ash gets brittle as emerald ash borer finishes it. Earlier removals are safer climbs.",
      },
    ],
  },
  {
    slug: "royalston",
    name: "Royalston",
    county: "Worcester County",
    title: "Tree Service in Royalston, MA",
    description:
      "Tree service in Royalston, MA for rural camps, long drives, and ice-damaged pine and spruce near the state forest.",
    h1: "Tree service in Royalston, Massachusetts",
    lede:
      "Royalston is rural, wooded, and farther between calls. Camps, long drives, and ice on pine and spruce are the work. Response time follows the road, and we say so.",
    conditions:
      "State forest and town forest surround scattered homes. Elevation and exposure bring ice. Drives are long and not always plowed to truck width. A tree on a camp can sit for a day before anyone sees it.",
    work:
      "Hazard removals near camps and houses, hung tops after ice, firewood-length bucking, and selective edge clearing. We do not take timber-sale contracts. Home lots and camp lots are the work.",
    access:
      "Tell us the road, the plow width, and whether a gate is locked. If the truck stops at the pavement, the quote includes the extra handling.",
    places:
      "Royalston center, South Royalston, and the camp and home lots toward Athol, Winchendon, and the state forest.",
    nearby: ["athol", "winchendon", "phillipston", "templeton"],
    removal:
      "Tree removal in Royalston is hazard pine and spruce near camps and houses. Hung tops after ice are the winter call. Firewood lengths stay if you want them. A woodlot blowdown away from buildings is a different job from a stem on the camp roof.",
    pruning:
      "Pruning in Royalston is clearance and deadwood on trees near buildings. We do not top spruce. Hemlock screens get a health look before anyone talks about keeping them.",
    stump:
      "Stump grinding in Royalston depends on whether the grinder can reach the camp. Yard stumps are ground below grade when access allows.",
    storm:
      "Storm calls in Royalston follow ice on exposed lots. A tree on a camp or across the only drive goes first. We give a real window based on the road and the structure, not a promise the distance cannot keep.",
    faqs: [
      {
        q: "Do you travel to Royalston for tree work?",
        a: "Yes. Royalston is in the service area. Distance and road conditions affect the schedule, and we will give you a real window.",
      },
      {
        q: "Will you leave Royalston firewood at a camp?",
        a: "Yes, if you want it and the drive can take the handling. Brush is hauled when that is part of the quote.",
      },
    ],
  },
  {
    slug: "phillipston",
    name: "Phillipston",
    county: "Worcester County",
    title: "Tree Service in Phillipston, MA",
    description:
      "Tree service in Phillipston, MA. Rural hazard trees, Route 2 access, and pine and oak work between Athol and Templeton.",
    h1: "Tree service in Phillipston, Massachusetts",
    lede:
      "Phillipston is a small rural town between Athol and Templeton. Lots are wooded, drives are long, and Route 2 is how most people describe where they are.",
    conditions:
      "Homes sit on wooded lots with pine, oak, and maple. Ice and wind have room. The town is small enough that a blocked drive is obvious and far enough out that the truck plan matters.",
    work:
      "Hazard removals, storm cleanup, oak deadwood, and selective edge clearing. Firewood is a normal request. We haul brush and leave lengths when you want them.",
    access:
      "Tell us the road off Route 2, the plow width, and the turning spot. Soft spring drives wait for firmer ground.",
    places:
      "Phillipston center and the roads toward Athol, Templeton, and Royalston.",
    nearby: ["athol", "templeton", "royalston", "hubbardston"],
    removal:
      "Tree removal in Phillipston is hazard pines and oaks near houses on wooded lots. There is often room to drop part of the tree. The constraint is the drive and the walls. Dead ash comes down before it fails.",
    pruning:
      "Pruning in Phillipston is oak deadwood and clearance over roofs and drives. Wide limbs are reduced back to sound wood when the tree is worth keeping.",
    stump:
      "Stump grinding in Phillipston follows access. If the grinder can reach the stump, we take it below grade.",
    storm:
      "Storm calls in Phillipston are trees on houses and trees across drives. Woods blowdowns can be scheduled. We clear access first.",
    faqs: [
      {
        q: "Do you serve Phillipston between Athol and Templeton?",
        a: "Yes. Phillipston is inside the same driving range. Tell us the road off Route 2 so we can plan the truck.",
      },
      {
        q: "Can you leave Phillipston firewood?",
        a: "Yes. Say so when we quote. Brush is hauled. Trunk wood can stay in lengths you can split.",
      },
    ],
  },
  {
    slug: "bolton",
    name: "Bolton",
    county: "Worcester County",
    title: "Tree Service in Bolton, MA",
    description:
      "Tree service in Bolton, MA. Orchard-edge oaks, stone-wall yards, and careful removals on larger lots toward Clinton and Lancaster.",
    h1: "Tree service in Bolton, Massachusetts",
    lede:
      "Bolton still has orchard edges, stone walls, and larger lots than the mill towns. The trees are oaks, maples, and pines that have grown into the view and the roof line.",
    conditions:
      "Larger parcels, walls, and open fields give wind room. Old orchard corners hold wide oaks. Newer homes cut into woods have pines close to the roof. People here notice walls, lawns, and views.",
    work:
      "Oak pruning and cabling where the wood is sound, pine removals over houses, selective view work, and stump grinding that stays off walls. We leave firewood when you ask.",
    access:
      "There is often room to work, until a wall or a septic field is in the way. Frozen ground protects lawns. Tell us about gates and long drives.",
    places:
      "Bolton center, the orchard roads, and home lots toward Clinton, Lancaster, and Berlin.",
    nearby: ["clinton", "lancaster", "berlin", "sterling"],
    removal:
      "Tree removal in Bolton is pines over houses and oaks that have gone hollow over sheds or drives. Larger lots sometimes allow a partial fell. Walls and septic still decide where the wood lands. A sound oak is a prune or cable conversation first.",
    pruning:
      "Pruning in Bolton is structural work on oaks and maples worth keeping. Deadwood comes out. Heavy ends are reduced back to laterals. View pruning stays selective.",
    stump:
      "Stump grinding in Bolton stays off stone walls and septic. We grind below grade and protect lawns by scheduling for firm ground.",
    storm:
      "Storm calls in Bolton are whole-tree failures where wind has room, plus limbs on roofs. A tree on a house or across a drive goes first.",
    faqs: [
      {
        q: "Can a Bolton oak be cabled instead of removed?",
        a: "If the union is sound and the wood above it is solid, yes. A hollow trunk over a target is a removal.",
      },
      {
        q: "Do you protect Bolton lawns and stone walls?",
        a: "Yes. We schedule heavy equipment for firm ground when we can, and we keep fells and grinders off walls.",
      },
    ],
  },
  {
    slug: "berlin",
    name: "Berlin",
    county: "Worcester County",
    title: "Tree Service in Berlin, MA",
    description:
      "Tree service in Berlin, MA. Rural-suburban yard trees, stone walls, and removals between Clinton, Bolton, and Hudson.",
    h1: "Tree service in Berlin, Massachusetts",
    lede:
      "Berlin sits between Clinton, Bolton, and Hudson. Lots are a mix of village yards and wooded edges, with stone walls and maples that have outgrown the house.",
    conditions:
      "The center is compact. Outer roads open into fields and woods. Maples, oaks, and pines are the yard trees. Walls and septic decide grinding and fells more often than the species name does.",
    work:
      "Sectional removals on tighter lots, oak and maple pruning, stump grinding, and storm cleanup. We also take declining ash on the outer roads.",
    access:
      "Village streets need a plan for cars. Outer drives need a check on mud and walls. Tell us the road so we know which Berlin you are in.",
    places:
      "Berlin center and the roads toward Clinton, Bolton, Hudson, and Northborough.",
    nearby: ["clinton", "bolton", "lancaster", "sterling"],
    removal:
      "Tree removal in Berlin is sectional on the tighter center lots and sometimes a partial fell on the outer roads. Walls and neighboring roofs decide the method. We climb when the crown covers the house.",
    pruning:
      "Pruning in Berlin is deadwood and clearance on maples and oaks. We reduce heavy ends back to laterals and do not top shade trees.",
    stump:
      "Stump grinding in Berlin stays off walls and septic. We grind below grade so the yard can be lawn again.",
    storm:
      "Storm calls in Berlin are limbs on roofs and split leaders over neighbors. We clear structures first and schedule yard cleanup.",
    faqs: [
      {
        q: "Do you serve Berlin along with Clinton and Bolton?",
        a: "Yes. Berlin is inside the same service area. Center lots and outer roads are quoted as different setups.",
      },
      {
        q: "Can you work around Berlin stone walls?",
        a: "Yes. Trees beside walls are climbed and lowered, or felled only when the lay is clearly away from the stone.",
      },
    ],
  },
];

export function getTown(slug: string) {
  return towns.find((town) => town.slug === slug);
}

export function getNearbyTowns(town: Town) {
  return town.nearby
    .map((slug) => towns.find((item) => item.slug === slug))
    .filter((item): item is Town => Boolean(item));
}

export const alsoServed = [
  "Ayer",
  "Groton",
  "Harvard",
  "Petersham",
  "Barre",
  "Rutland",
  "West Boylston",
  "Dunstable",
  "Orange",
];
