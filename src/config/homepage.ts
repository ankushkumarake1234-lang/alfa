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
    title: "Engineering Design",
    description:
      "Reviewing component drawings, tooling concepts, datum strategy, and build sequences before machining begins.",
    stageCue: "CAD & tooling layout concept — reserved for 3D exploded view",
  },
  {
    number: "02",
    title: "Material Preparation",
    description:
      "Selecting, squaring, and preparing tool steels and base plates to provide stable reference geometry for downstream work.",
    stageCue: "Raw billet & plate preparation — reserved for 3D stock stage",
  },
  {
    number: "03",
    title: "Precision Manufacturing",
    description:
      "Coordinating tool room machining, jig boring, and CNC wire cut operations to shape dies, moulds, jigs, and fixtures.",
    stageCue: "Machining & wire EDM pass — reserved for 3D motion stage",
  },
  {
    number: "04",
    title: "Quality Inspection",
    description:
      "Checking critical dimensions, fitment, and alignment throughout assembly to support dependable tool performance.",
    stageCue: "Inspection & verification — reserved for 3D datum overlay",
  },
  {
    number: "05",
    title: "Finished Product",
    description:
      "Final assembly, surface finishing, and handover preparation aligned to customer tooling requirements.",
    stageCue: "Completed tooling assembly — reserved for 3D hero reveal",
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
