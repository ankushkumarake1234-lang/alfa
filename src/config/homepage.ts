export interface JourneyStep {
  number: string;
  title: string;
  description: string;
  stageCue: string;
}

export interface WhyChoosePillar {
  number: string;
  title: string;
  description: string;
}

export interface EditableIndustry {
  code: string;
  name: string;
  note: string;
}

export interface InfrastructureSlot {
  id: string;
  category: string;
  status: string;
  expectedMedia: string;
}

export const MANUFACTURING_JOURNEY: readonly JourneyStep[] = [
  {
    number: "01",
    title: "Raw Metallic Material",
    description:
      "Every tooling build begins with a squared, surface-prepared block of tool steel — establishing stable material stock and reference surfaces before engineering layout.",
    stageCue: "Illustrative steel billet · physically based metallic shaders",
  },
  {
    number: "02",
    title: "Engineering Design",
    description:
      "Technical drawing overlays, datum axes, and geometry outlines define cavity clearances, guide alignment, and machining sequences before cutting starts.",
    stageCue: "Orthographic wireframe & datum overlays around stock block",
  },
  {
    number: "03",
    title: "Manufacturing",
    description:
      "Precision tool room work, jig boring, and CNC wire cut operations shape hardened pockets, dowel holes, and mating plate faces from the prepared steel.",
    stageCue: "Machined lower die plate & pocketed insert transition",
  },
  {
    number: "04",
    title: "Assembly",
    description:
      "Hardened guide pillars, bronze bushings, stripper plate, die springs, piercing punches, and upper holder plate are aligned and fitted in controlled sequence.",
    stageCue: "Controlled exploded-view tooling assembly",
  },
  {
    number: "05",
    title: "Finished Product",
    description:
      "Components seat together into a complete, aligned press tool assembly presented ready for inspection and handover.",
    stageCue: "Assembled illustrative press tool · 360° interactive view",
  },
] as const;

export interface ModelHotspot {
  id: string;
  label: string;
  title: string;
  description: string;
  position: readonly [number, number, number];
  explodedOffsetY: number;
}

export const DIE_ASSEMBLY_HOTSPOTS: readonly ModelHotspot[] = [
  {
    id: "lower-shoe",
    label: "1",
    title: "Lower Die Shoe",
    description:
      "Heavy chamfered base plate providing rigid support, press mounting flanges, and datum stability.",
    position: [1.55, -0.78, 0.72],
    explodedOffsetY: -0.95,
  },
  {
    id: "die-matrix",
    label: "2",
    title: "Die Matrix Insert",
    description:
      "Precision-pocketed working block representing the hardened profile cutting or forming region.",
    position: [-0.25, -0.22, 0.55],
    explodedOffsetY: -0.25,
  },
  {
    id: "guide-system",
    label: "3",
    title: "Guide Pillars & Bushings",
    description:
      "Hardened chrome guide pillars paired with bronze-lined bushings to maintain stroke alignment.",
    position: [-1.25, 0.15, -0.72],
    explodedOffsetY: 0.45,
  },
  {
    id: "stripper-springs",
    label: "4",
    title: "Stripper Plate & Springs",
    description:
      "Spring-guided intermediate plate that holds material flat and strips the part cleanly after forming.",
    position: [1.18, 0.35, -0.45],
    explodedOffsetY: 0.95,
  },
  {
    id: "upper-shank",
    label: "5",
    title: "Upper Holder & Shank",
    description:
      "Top punch-holder plate carrying the central press mounting shank and hardened punch array.",
    position: [0, 1.18, 0.15],
    explodedOffsetY: 1.75,
  },
] as const;

export const WHY_CHOOSE_PILLARS: readonly WhyChoosePillar[] = [
  {
    number: "01",
    title: "Customized Tooling Solutions",
    description:
      "Every press tool, mould, jig, or fixture is planned around the customer's part geometry, material, and production workflow rather than a one-size-fits-all template.",
  },
  {
    number: "02",
    title: "Engineering & Manufacturing Capabilities",
    description:
      "From standard die sets and mould bases to jig boring and CNC wire cut jobs, core tooling operations are coordinated under one engineering focus in Bhosari, Pune.",
  },
  {
    number: "03",
    title: "Precision-Focused Approach",
    description:
      "Disciplined preparation, methodical machining, and careful fitment verification guide every stage from initial drawing review to finished tooling delivery.",
  },
] as const;

/**
 * Editable placeholder categories — pending explicit client confirmation.
 * Do not represent as verified customer sectors until approved by ALFA Engineering.
 */
export const EDITABLE_INDUSTRIES: readonly EditableIndustry[] = [
  {
    code: "01",
    name: "Automotive & Ancillaries",
    note: "To be confirmed",
  },
  {
    code: "02",
    name: "Electrical & Electronics",
    note: "To be confirmed",
  },
  {
    code: "03",
    name: "Sheet Metal & Stamping",
    note: "To be confirmed",
  },
  {
    code: "04",
    name: "Plastic & Injection Moulding",
    note: "To be confirmed",
  },
  {
    code: "05",
    name: "Industrial Equipment & Machinery",
    note: "To be confirmed",
  },
  {
    code: "06",
    name: "General Precision Engineering",
    note: "To be confirmed",
  },
] as const;

export const INFRASTRUCTURE_SLOTS: readonly InfrastructureSlot[] = [
  {
    id: "slot-workshop",
    category: "Primary Shop Floor & Assembly Bay",
    status: "Awaiting verified facility photograph & floor area details",
    expectedMedia: "/images/infrastructure/shop-floor.jpg",
  },
  {
    id: "slot-toolroom",
    category: "Precision Tool Room Machines",
    status: "Awaiting confirmed machine list (make, model, travel & quantity)",
    expectedMedia: "/images/infrastructure/tool-room.jpg",
  },
  {
    id: "slot-wire-edm",
    category: "CNC Wire Cut & Jig Boring Section",
    status: "Awaiting verified machine specifications & workshop media",
    expectedMedia: "/images/infrastructure/wire-cut-bay.jpg",
  },
  {
    id: "slot-inspection",
    category: "Inspection & Surface Plate Area",
    status: "Awaiting verified metrology instrument list & photographs",
    expectedMedia: "/images/quality/inspection-station.jpg",
  },
] as const;

export const QUALITY_CERTIFICATE_SLOTS = [
  {
    id: "cert-slot-01",
    label: "Quality Management Certificate",
    status: "Reserved — upload verified document if applicable",
  },
  {
    id: "cert-slot-02",
    label: "Calibration & Inspection Documentation",
    status: "Reserved — upload verified document if applicable",
  },
  {
    id: "cert-slot-03",
    label: "Additional Compliance Records",
    status: "Reserved — upload verified document if applicable",
  },
] as const;
