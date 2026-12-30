export interface EditableMachineEntry {
  id: string;
  section: string;
  equipmentName: string;
  quantity: string;
  makeOrModel: string;
  capacityOrTravel: string;
  purpose: string;
  image?: string;
  expectedImagePath: string;
  status: "Placeholder — pending verification";
}

/**
 * Editable structured machine directory.
 * Replace placeholder fields below ONLY with verified ALFA Engineering records.
 */
export const EDITABLE_MACHINES: readonly EditableMachineEntry[] = [
  {
    id: "machine-wire-edm",
    section: "CNC Wire Cut Section",
    equipmentName: "CNC Wire Cut (EDM) Machine",
    quantity: "To be confirmed",
    makeOrModel: "To be confirmed",
    capacityOrTravel: "XY travel & max cut height pending confirmation",
    purpose:
      "Profile cutting of hardened die openings, punches, inserts, and intricate conductive contours.",
    image: "/images/services/cnc-wire-cut.jpg",
    expectedImagePath: "/images/infrastructure/wire-cut-machine.jpg",
    status: "Placeholder — pending verification",
  },
  {
    id: "machine-jig-boring",
    section: "Jig Boring Section",
    equipmentName: "Precision Jig Boring Machine",
    quantity: "To be confirmed",
    makeOrModel: "To be confirmed",
    capacityOrTravel: "Table size & XYZ travel pending confirmation",
    purpose:
      "Accurate coordinate boring for guide pillars, bushings, dowels, and critical reference holes.",
    image: "/images/services/jig-boring.jpg",
    expectedImagePath: "/images/infrastructure/jig-boring-machine.jpg",
    status: "Placeholder — pending verification",
  },
  {
    id: "machine-tool-room",
    section: "Tool Room Machining",
    equipmentName: "Milling, Grinding & Tool Room Equipment",
    quantity: "To be confirmed",
    makeOrModel: "To be confirmed",
    capacityOrTravel: "Individual machine envelopes pending confirmation",
    purpose:
      "Plate squaring, surface finishing, fixture fabrication, and custom tool steel component work.",
    image: "/images/gallery/workshop-editorial.jpg",
    expectedImagePath: "/images/infrastructure/tool-room.jpg",
    status: "Placeholder — pending verification",
  },
  {
    id: "machine-inspection",
    section: "Inspection & Assembly",
    equipmentName: "Surface Plate & Measuring Instruments",
    quantity: "To be confirmed",
    makeOrModel: "To be confirmed",
    capacityOrTravel: "Instrument list & calibration details pending confirmation",
    purpose:
      "Dimensional verification, alignment checks, and final tooling assembly fitting.",
    image: "/images/quality/metrology-inspection.jpg",
    expectedImagePath: "/images/quality/inspection-station.jpg",
    status: "Placeholder — pending verification",
  },
] as const;

export const QUALITY_PRACTICES = [
  {
    code: "01",
    title: "Drawing & Datum Review",
    description:
      "Confirming critical dimensions, datum references, and functional mating faces before machining starts so downstream setups share a common reference.",
  },
  {
    code: "02",
    title: "In-Process Verification",
    description:
      "Checking plate flatness, bore alignment, and contour geometry between machining stages to catch deviations early.",
  },
  {
    code: "03",
    title: "Fitment & Assembly Checks",
    description:
      "Verifying smooth guide pillar travel, clamp seating, insert clearances, and component alignment prior to customer handover.",
  },
  {
    code: "04",
    title: "Transparent Documentation",
    description:
      "Only verified inspection records, certificates, and client-approved tolerances are published on this site.",
  },
] as const;

export interface GalleryMediaItem {
  id: string;
  title: string;
  category: "Press & Die" | "Moulds" | "Machining" | "Workshop & Quality";
  src: string;
  alt: string;
  caption: string;
  isRepresentative: true;
}

export const GALLERY_CATEGORIES = [
  "All",
  "Press & Die",
  "Moulds",
  "Machining",
  "Workshop & Quality",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export const GALLERY_MEDIA_ITEMS: readonly GalleryMediaItem[] = [
  {
    id: "gal-hero-cnc",
    title: "CNC Wire Cut & Precision Setup",
    category: "Machining",
    src: "/images/hero/cnc-hero-bg.jpg",
    alt: "Representative wide visual of CNC wire EDM and hardened steel workpiece",
    caption: "Representative machining visual — not a verified ALFA Engineering project photograph.",
    isRepresentative: true,
  },
  {
    id: "gal-press-tools",
    title: "Progressive Press Tool Die",
    category: "Press & Die",
    src: "/images/services/press-tools.jpg",
    alt: "Representative studio visual of a progressive steel stamping press tool die assembly",
    caption: "Representative press tool imagery — awaiting authentic ALFA Engineering project photo.",
    isRepresentative: true,
  },
  {
    id: "gal-plastic-moulds",
    title: "Injection Mould Core & Cavity",
    category: "Moulds",
    src: "/images/services/plastic-moulds.jpg",
    alt: "Representative studio visual of a precision steel plastic injection mould block",
    caption: "Representative plastic mould imagery — awaiting authentic ALFA Engineering project photo.",
    isRepresentative: true,
  },
  {
    id: "gal-jigs-fixtures",
    title: "Industrial Jig & Clamping Fixture",
    category: "Press & Die",
    src: "/images/services/jigs-fixtures.jpg",
    alt: "Representative studio visual of a CNC-machined steel jig and clamping fixture",
    caption: "Representative jig & fixture imagery — awaiting authentic ALFA Engineering project photo.",
    isRepresentative: true,
  },
  {
    id: "gal-die-sets",
    title: "Four-Pillar Standard Die Set",
    category: "Press & Die",
    src: "/images/services/standard-die-sets.jpg",
    alt: "Representative studio visual of a four-pillar steel standard die set assembly",
    caption: "Representative standard die set imagery — awaiting authentic ALFA Engineering project photo.",
    isRepresentative: true,
  },
  {
    id: "gal-tool-room",
    title: "Precision Tool Room Components",
    category: "Workshop & Quality",
    src: "/images/services/precision-tool-room.jpg",
    alt: "Representative visual of ground tool steel V-block, gauge blocks, and micrometer",
    caption: "Representative tool room imagery — awaiting authentic ALFA Engineering project photo.",
    isRepresentative: true,
  },
  {
    id: "gal-jig-boring",
    title: "Vertical Jig Boring Spindle",
    category: "Machining",
    src: "/images/services/jig-boring.jpg",
    alt: "Representative close-up visual of a vertical jig boring spindle over hardened steel plate",
    caption: "Representative jig boring imagery — awaiting authentic ALFA Engineering photo.",
    isRepresentative: true,
  },
  {
    id: "gal-wire-cut",
    title: "CNC Wire Cut EDM Pass",
    category: "Machining",
    src: "/images/services/cnc-wire-cut.jpg",
    alt: "Representative macro visual of brass wire EDM cutting through a hardened steel block",
    caption: "Representative wire cut EDM imagery — awaiting authentic ALFA Engineering photo.",
    isRepresentative: true,
  },
  {
    id: "gal-workshop",
    title: "Tool Room Interior Atmosphere",
    category: "Workshop & Quality",
    src: "/images/gallery/workshop-editorial.jpg",
    alt: "Representative editorial visual of a modern dark tool room workshop interior",
    caption: "Representative workshop interior — awaiting actual Bhosari facility photograph.",
    isRepresentative: true,
  },
  {
    id: "gal-metrology",
    title: "Surface Plate Inspection Setup",
    category: "Workshop & Quality",
    src: "/images/quality/metrology-inspection.jpg",
    alt: "Representative visual of a die component, dial test indicator, and gauge blocks on granite surface plate",
    caption: "Representative inspection setup — awaiting authentic metrology photograph.",
    isRepresentative: true,
  },
] as const;

export const ABOUT_PILLARS = [
  {
    code: "01",
    title: "Engineering Expertise",
    description:
      "Focused across press tools, plastic moulds, jigs & fixtures, standard die sets, mould bases, precision tool room work, jig boring, and CNC wire cut jobs — built around drawing accuracy and practical tool longevity.",
  },
  {
    code: "02",
    title: "Manufacturing Approach",
    description:
      "Structured sequencing from drawing review and steel preparation through precision machining, controlled assembly, and dimensional checks before handover.",
  },
  {
    code: "03",
    title: "Customer Alignment",
    description:
      "Direct communication with our Bhosari, Pune workshop ensures requirements, drawings, modifications, and timelines stay clear throughout each job.",
  },
] as const;
