export interface ServiceDetail {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  anchorIds: readonly string[];
  tagline: string;
  intro: string;
  image?: string;
  secondaryImage?: string;
  placeholderPath: string;
  modelSlot: string;
  processSteps: readonly {
    step: string;
    title: string;
    detail: string;
  }[];
  applications: readonly string[];
  specsNote: string;
  specs: readonly {
    parameter: string;
    value: string;
  }[];
  relatedSlugs: readonly string[];
}

export const SERVICE_DETAILS: readonly ServiceDetail[] = [
  {
    slug: "press-tools",
    code: "01",
    title: "Press Tools",
    shortTitle: "Press Tools",
    anchorIds: ["press-tools"],
    tagline: "Custom sheet-metal stamping, blanking, piercing, and forming tooling.",
    intro:
      "ALFA Engineering supports industrial sheet-metal requirements with custom press tools developed around component drawings, material behavior, and production tooling fitment. Every die assembly emphasizes accurate datum alignment, dependable guiding, and maintainable working inserts.",
    image: "/images/services/press-tools.jpg",
    placeholderPath: "/images/services/press-tools.jpg",
    modelSlot: "/models/press-tool.glb",
    processSteps: [
      {
        step: "01",
        title: "Drawing & Strip Layout Review",
        detail:
          "Reviewing part geometry, bends, piercing locations, and tooling clearances against customer specifications.",
      },
      {
        step: "02",
        title: "Plate Preparation & Squaring",
        detail:
          "Preparing base shoes, stripper plates, and backing plates for stable flatness and alignment.",
      },
      {
        step: "03",
        title: "Die Profile & Punch Machining",
        detail:
          "Coordinating tool room machining, jig boring, and CNC wire cut operations for mating die and punch contours.",
      },
      {
        step: "04",
        title: "Assembly & Alignment Check",
        detail:
          "Fitting guide pillars, bushings, springs, and inserts, followed by clearance and stroke alignment verification.",
      },
    ],
    applications: [
      "Blanking and piercing operations for sheet-metal brackets and enclosures",
      "Bending and forming dies for industrial metal components",
      "Multi-stage progressive tooling concepts",
      "Replacement punches, die buttons, and tool room maintenance parts",
    ],
    specsNote:
      "Verified press bed capacities, maximum tool sizes, and steel grades will be published here once confirmed by ALFA Engineering.",
    specs: [
      { parameter: "Tooling Type", value: "Custom Press Tools (per drawing)" },
      { parameter: "Workpiece Basis", value: "Customer CAD / 2D drawings & samples" },
      { parameter: "Press Capacity / Bed Size", value: "Pending client confirmation" },
      { parameter: "Die Steel Grades", value: "As specified per job requirement" },
    ],
    relatedSlugs: [
      "standard-die-sets-and-mould-bases",
      "cnc-wire-cut-jobs",
      "jigs-and-fixtures",
    ],
  },
  {
    slug: "plastic-moulds",
    code: "02",
    title: "Plastic Moulds",
    shortTitle: "Plastic Moulds",
    anchorIds: ["plastic-moulds"],
    tagline: "Core, cavity, and precision mould assemblies built to component requirements.",
    intro:
      "Our plastic mould capabilities focus on accurate core-and-cavity machining, dependable plate alignment, and careful assembly fitment for repeatable moulding operations. Mould layouts are structured around part geometry, ejection paths, and maintainable tool construction.",
    image: "/images/services/plastic-moulds.jpg",
    placeholderPath: "/images/services/plastic-moulds.jpg",
    modelSlot: "/models/plastic-mould.glb",
    processSteps: [
      {
        step: "01",
        title: "Component & Parting Line Study",
        detail:
          "Reviewing draft angles, wall transitions, parting lines, and ejection access from customer drawings.",
      },
      {
        step: "02",
        title: "Mould Base & Insert Preparation",
        detail:
          "Preparing structural mould plates, guide bores, and steel insert blocks before profile finishing.",
      },
      {
        step: "03",
        title: "Core, Cavity & Feature Machining",
        detail:
          "Executing precision machining, boring, and wire cut inserts for shut-offs and tight-fitting mould details.",
      },
      {
        step: "04",
        title: "Fitting & Inspection",
        detail:
          "Checking parting-line seating, ejector pin movement, and overall plate alignment prior to handover.",
      },
    ],
    applications: [
      "Custom injection mould tooling for industrial plastic components",
      "Core and cavity insert machining and replacement",
      "Precision mould base integration and fitting",
      "Tool room repair, modification, and refurbishment support",
    ],
    specsNote:
      "Confirmed maximum mould weight, tonnage compatibility, and cavity configurations will be added once verified by ALFA Engineering.",
    specs: [
      { parameter: "Tooling Scope", value: "Plastic Moulds & Insert Assemblies" },
      { parameter: "Cavity Layout", value: "Custom per customer drawing" },
      { parameter: "Max Mould Dimensions", value: "Pending client confirmation" },
      { parameter: "Machine Tonnage Support", value: "Pending client confirmation" },
    ],
    relatedSlugs: [
      "standard-die-sets-and-mould-bases",
      "precision-tool-room-work",
      "cnc-wire-cut-jobs",
    ],
  },
  {
    slug: "jigs-and-fixtures",
    code: "03",
    title: "Jigs & Fixtures",
    shortTitle: "Jigs & Fixtures",
    anchorIds: ["jigs-and-fixtures"],
    tagline: "Rigid work-holding, locating, and inspection fixtures for consistent production.",
    intro:
      "Reliable machining and assembly depend on repeatable part location. We build custom jigs and fixtures centered on rigid base geometry, clear datum stops, practical clamping ergonomics, and maintainable wear elements.",
    image: "/images/services/jigs-fixtures.jpg",
    placeholderPath: "/images/services/jigs-fixtures.jpg",
    modelSlot: "/models/jig-fixture.glb",
    processSteps: [
      {
        step: "01",
        title: "Datum & Clamping Definition",
        detail:
          "Confirming locating surfaces, clamp access, chip clearance, and operator loading orientation.",
      },
      {
        step: "02",
        title: "Base & Locator Fabrication",
        detail:
          "Machining rigid base plates, risers, blocks, and hardened locating pads to datum references.",
      },
      {
        step: "03",
        title: "Precision Boring & Dowelling",
        detail:
          "Using jig boring and tool room work to locate bushings, pins, and interchangeable sub-plates.",
      },
      {
        step: "04",
        title: "Fitment & Repeatability Check",
        detail:
          "Assembling clamps and hardware, then verifying alignment and part seating against drawing datums.",
      },
    ],
    applications: [
      "Machining fixtures for milling, drilling, and boring setups",
      "Assembly and welding alignment fixtures",
      "Checking and inspection fixtures for component verification",
      "Custom clamping plates and modular work-holding blocks",
    ],
    specsNote:
      "Confirmed fixture load capacities, envelope limits, and standard clamp hardware brands will be listed upon verification.",
    specs: [
      { parameter: "Fixture Types", value: "Machining, Assembly & Checking Fixtures" },
      { parameter: "Locating Elements", value: "Hardened pins, pads & datum stops" },
      { parameter: "Max Envelope Size", value: "Pending client confirmation" },
      { parameter: "Documentation", value: "Built to customer specifications" },
    ],
    relatedSlugs: ["jig-boring", "precision-tool-room-work", "press-tools"],
  },
  {
    slug: "standard-die-sets-and-mould-bases",
    code: "04",
    title: "Standard Die Sets & Mould Bases",
    shortTitle: "Die Sets & Mould Bases",
    anchorIds: ["standard-die-sets", "mould-bases"],
    tagline: "Surface-prepared die sets and multi-plate mould base assemblies.",
    intro:
      "This combined category brings together ALFA Engineering's standard die sets and mould bases — supplying tool makers with accurately prepared structural plates, precision-bored guide holes, and aligned guide pillars and bushings ready for tooling integration.",
    image: "/images/services/standard-die-sets.jpg",
    placeholderPath: "/images/services/mould-bases.jpg",
    modelSlot: "/models/die-set.glb",
    processSteps: [
      {
        step: "01",
        title: "Plate Sizing & Material Selection",
        detail:
          "Confirming plate footprint, thickness stack, and material requirements from standard or custom layouts.",
      },
      {
        step: "02",
        title: "Squaring & Surface Preparation",
        detail:
          "Machining and preparing upper, lower, and intermediate plates for parallel seating surfaces.",
      },
      {
        step: "03",
        title: "Leader Pin & Guide Bore Alignment",
        detail:
          "Precision boring matched pillar and bushing locations across stacked plates to maintain alignment.",
      },
      {
        step: "04",
        title: "Assembly & Smoothness Verification",
        detail:
          "Fitting guide pillars, bushings, and fasteners, followed by smooth-travel and squareness verification.",
      },
    ],
    applications: [
      "Standard die sets for blanking, piercing, and forming press tools",
      "Multi-plate steel mould bases for injection mould makers",
      "Custom-sized tooling base plates with pre-machined guide bores",
      "Replacement guide plates and structural base refurbishment",
    ],
    specsNote:
      "Verified standard plate size tables, thickness ranges, and steel grades will be added once supplied by ALFA Engineering.",
    specs: [
      { parameter: "Offerings Covered", value: "Standard Die Sets & Mould Bases" },
      { parameter: "Configuration", value: "Standard & custom plate stacks" },
      { parameter: "Size Range", value: "Pending client confirmation" },
      { parameter: "Steel Grades", value: "Pending client confirmation" },
    ],
    relatedSlugs: ["press-tools", "plastic-moulds", "jig-boring"],
  },
  {
    slug: "precision-tool-room-work",
    code: "05",
    title: "Precision Tool Room Work",
    shortTitle: "Tool Room Work",
    anchorIds: ["precision-tool-room-work"],
    tagline: "Custom hardened components, precision fitting, rework, and tooling support.",
    intro:
      "ALFA Engineering provides general and specialized precision tool room work to support both new tooling builds and ongoing industrial maintenance. Jobs are handled directly against drawings, mating assemblies, or sample components.",
    image: "/images/services/precision-tool-room.jpg",
    placeholderPath: "/images/services/precision-tool-room.jpg",
    modelSlot: "/models/tool-room.glb",
    processSteps: [
      {
        step: "01",
        title: "Requirement & Sample Review",
        detail:
          "Evaluating component drawings, worn parts, or assembly mating requirements before planning operations.",
      },
      {
        step: "02",
        title: "Operation Sequencing",
        detail:
          "Scheduling machining, heat-treatment coordination if required, grinding, boring, and wire cut passes.",
      },
      {
        step: "03",
        title: "Component Machining & Fitting",
        detail:
          "Producing replacement inserts, plates, blocks, and custom tool elements with careful bench fitting.",
      },
      {
        step: "04",
        title: "Dimensional Check & Handover",
        detail:
          "Inspecting key features and mating clearances prior to dispatch or customer trial.",
      },
    ],
    applications: [
      "Custom machined tool steel blocks, spacers, and wear plates",
      "Die and mould spare inserts and maintenance components",
      "Small-batch precision industrial parts per drawing",
      "Bench fitting, rework, and assembly modification jobs",
    ],
    specsNote:
      "Confirmed machine list, grinding limits, and achievable tolerance ranges will be added once verified by ALFA Engineering.",
    specs: [
      { parameter: "Job Scope", value: "New parts, spares, rework & fitting" },
      { parameter: "Input Accepted", value: "Drawings or physical sample components" },
      { parameter: "Grinding / Machining Envelope", value: "Pending client confirmation" },
      { parameter: "Typical Batch Size", value: "One-off to small tooling batches" },
    ],
    relatedSlugs: ["jig-boring", "cnc-wire-cut-jobs", "jigs-and-fixtures"],
  },
  {
    slug: "jig-boring",
    code: "06",
    title: "Jig Boring",
    shortTitle: "Jig Boring",
    anchorIds: ["jig-boring"],
    tagline: "Accurate hole-coordinate boring and critical reference features on tool plates.",
    intro:
      "Jig boring supports tooling assemblies where bore positioning, concentricity, and plate-to-plate alignment directly affect tool life and part quality. Our focus covers die plates, mould inserts, fixtures, and precision industrial housings.",
    image: "/images/services/jig-boring.jpg",
    placeholderPath: "/images/services/jig-boring.jpg",
    modelSlot: "/models/jig-boring.glb",
    processSteps: [
      {
        step: "01",
        title: "Datum & Coordinate Verification",
        detail:
          "Establishing reference edges and hole-center coordinates directly from customer drawings.",
      },
      {
        step: "02",
        title: "Rigid Clamping & Alignment",
        detail:
          "Squaring and clamping tool plates squarely on the machine table to protect datum integrity.",
      },
      {
        step: "03",
        title: "Precision Boring Passes",
        detail:
          "Roughing and finishing guide holes, dowel locations, and bearing seats using controlled boring steps.",
      },
      {
        step: "04",
        title: "Bore & Pitch Verification",
        detail:
          "Checking hole diameters, roundness, and center-to-center coordinates before unloading.",
      },
    ],
    applications: [
      "Guide pillar and bushing bores in die sets and mould bases",
      "Dowel and locating pin holes in jigs and fixtures",
      "Precision bearing seats and housing bores",
      "Die plate hole matching and tooling repair work",
    ],
    specsNote:
      "Verified jig boring table size, XYZ travel, and positioning accuracy specs will be added once supplied by ALFA Engineering.",
    specs: [
      { parameter: "Primary Process", value: "Precision coordinate jig boring" },
      { parameter: "Table Size / Travel", value: "Pending client confirmation" },
      { parameter: "Max Workpiece Weight", value: "Pending client confirmation" },
      { parameter: "Typical Workpieces", value: "Die plates, mould blocks, fixtures" },
    ],
    relatedSlugs: [
      "standard-die-sets-and-mould-bases",
      "jigs-and-fixtures",
      "precision-tool-room-work",
    ],
  },
  {
    slug: "cnc-wire-cut-jobs",
    code: "07",
    title: "CNC Wire Cut Jobs",
    shortTitle: "CNC Wire Cut",
    anchorIds: ["cnc-wire-cut-jobs"],
    tagline: "Fine-contour wire EDM profile cutting for hardened tool steels and intricate inserts.",
    intro:
      "CNC wire cut (EDM) enables clean, low-force profile cutting through hardened steels and electrically conductive materials — suited for sharp internal corners, complex die apertures, punches, and matched insert geometries.",
    image: "/images/services/cnc-wire-cut.jpg",
    placeholderPath: "/images/services/cnc-wire-cut.jpg",
    modelSlot: "/models/cnc-wire-cut.glb",
    processSteps: [
      {
        step: "01",
        title: "CAD Contour & Start-Hole Review",
        detail:
          "Preparing 2D contour geometry, cutting clearances, taper angles (where required), and wire start holes.",
      },
      {
        step: "02",
        title: "Workpiece Setup & Referencing",
        detail:
          "Clamping hardened plates securely and picking up datum edges prior to submerged or flushed cutting.",
      },
      {
        step: "03",
        title: "Wire EDM Profile & Skim Passes",
        detail:
          "Executing rough cut and finishing skim passes along the programmed toolpath for clean edge quality.",
      },
      {
        step: "04",
        title: "Profile & Fit Check",
        detail:
          "Inspecting critical profile dimensions and mating punch-to-die clearances before dispatch.",
      },
    ],
    applications: [
      "Hardened die openings, blanking apertures, and progressive inserts",
      "Precision punches, trim inserts, and special profile gauges",
      "Complex slots, keyways, and sharp internal corner profiles",
      "Custom conductive tool steel components per DXF/CAD drawings",
    ],
    specsNote:
      "Verified wire EDM travel, maximum cut height, taper angle, and wire diameter specs will be published once confirmed by ALFA Engineering.",
    specs: [
      { parameter: "Process", value: "CNC Wire Cut EDM job work" },
      { parameter: "Travel / Max Cut Height", value: "Pending client confirmation" },
      { parameter: "Wire Diameter / Taper", value: "Pending client confirmation" },
      { parameter: "Input Files", value: "Customer CAD / DXF / 2D drawings" },
    ],
    relatedSlugs: ["press-tools", "plastic-moulds", "precision-tool-room-work"],
  },
] as const;

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((service) => service.slug === slug);
}

/**
 * Resolves either a Phase 4 service slug or a legacy Phase 1/2 anchor ID
 * (e.g., "standard-die-sets" or "mould-bases") to a valid Contact form service slug.
 */
export function resolveServiceSlug(raw: string | null | undefined): string {
  if (!raw) return "";
  const normalized = raw.trim().toLowerCase();
  const match = SERVICE_DETAILS.find(
    (s) => s.slug === normalized || s.anchorIds.includes(normalized),
  );
  return match?.slug ?? "";
}
