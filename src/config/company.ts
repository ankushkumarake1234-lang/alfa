export interface ServiceDefinition {
  id: string;
  code: string;
  title: string;
  shortDescription: string;
  summary: string;
  image: string;
  placeholderImage: string;
  modelSlot: string;
  isRepresentativeMedia: boolean;
}

export const COMPANY = {
  name: "ALFA Engineering",
  legalDisplayName: "ALFA Engineering",
  tagline: "Precision Tooling & Engineering Services",
  shortDescription:
    "Industrial tooling and precision engineering services in Bhosari, Pune, specializing in Press Tools, Plastic Moulds, Jigs & Fixtures, Standard Die Sets, Mould Bases, Precision Tool Room Work, Jig Boring, and CNC Wire Cut Jobs.",
  locationShort: "Bhosari, Pune, India",
  address: {
    line1: "Sr. No. 14/2, Anand Nagar, Shantinagar",
    line2: "Bhosari, Pune – 411026",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "411026",
    country: "India",
    full: "Sr. No. 14/2, Anand Nagar, Shantinagar, Bhosari, Pune – 411026.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sr.+No.+14%2F2+Anand+Nagar+Shantinagar+Bhosari+Pune+411026+India",
  },
  phones: [
    {
      display: "+91 9325479845",
      href: "tel:+919325479845",
      e164: "919325479845",
      isPrimaryWhatsApp: true,
    },
    {
      display: "+91 9631938660",
      href: "tel:+919631938660",
      e164: "919631938660",
      isPrimaryWhatsApp: false,
    },
  ],
  email: {
    address: "alphaengineering49@gmail.com",
    href: "mailto:alphaengineering49@gmail.com",
  },
  whatsapp: {
    number: "919325479845",
    defaultMessage:
      "Hello ALFA Engineering, I would like to enquire about your tooling and precision engineering services.",
    get url(): string {
      const text = encodeURIComponent(this.defaultMessage);
      return `https://wa.me/${this.number}?text=${text}`;
    },
  },
  services: [
    {
      id: "press-tools",
      code: "01",
      title: "Press Tools",
      shortDescription:
        "Custom sheet-metal blanking, piercing, bending, and forming tooling engineered to component drawings.",
      summary:
        "Press tool design and manufacturing tailored to component geometry and production requirements. Detailed specifications and verified photography will be added upon confirmation.",
      image: "/images/services/press-tools.jpg",
      placeholderImage: "/images/services/press-tools.jpg",
      modelSlot: "/models/press-tool.glb",
      isRepresentativeMedia: true,
    },
    {
      id: "plastic-moulds",
      code: "02",
      title: "Plastic Moulds",
      shortDescription:
        "Precision cavity and core tooling built for repeatable plastic component moulding.",
      summary:
        "Plastic mould manufacturing with focused attention on alignment, surface finish, and mould assembly fitment. Verified specifications will be added upon confirmation.",
      image: "/images/services/plastic-moulds.jpg",
      placeholderImage: "/images/services/plastic-moulds.jpg",
      modelSlot: "/models/plastic-mould.glb",
      isRepresentativeMedia: true,
    },
    {
      id: "jigs-and-fixtures",
      code: "03",
      title: "Jigs & Fixtures",
      shortDescription:
        "Rigid work-holding, locating, and checking fixtures built for consistent machining and assembly.",
      summary:
        "Custom jigs and fixtures designed around accurate datum location and dependable operator handling. Verified project records will be added upon confirmation.",
      image: "/images/services/jigs-fixtures.jpg",
      placeholderImage: "/images/services/jigs-fixtures.jpg",
      modelSlot: "/models/jig-fixture.glb",
      isRepresentativeMedia: true,
    },
    {
      id: "standard-die-sets",
      code: "04",
      title: "Standard Die Sets",
      shortDescription:
        "Ground top and bottom plates with precision-aligned guide elements for dependable press tool mounting.",
      summary:
        "Standard die sets engineered for accurate plate parallelism and smooth guided alignment. Dimensional ranges will be published upon client confirmation.",
      image: "/images/services/standard-die-sets.jpg",
      placeholderImage: "/images/services/standard-die-sets.jpg",
      modelSlot: "/models/die-set.glb",
      isRepresentativeMedia: true,
    },
    {
      id: "mould-bases",
      code: "05",
      title: "Mould Bases",
      shortDescription:
        "Multi-plate steel mould base assemblies prepared for cavity machining and long-run alignment.",
      summary:
        "Machined steel mould bases built to support mould makers and production tool rooms. Verified sizing and steel grades will be added upon confirmation.",
      image: "/images/services/mould-bases.jpg",
      placeholderImage: "/images/services/mould-bases.jpg",
      modelSlot: "/models/mould-base.glb",
      isRepresentativeMedia: true,
    },
    {
      id: "precision-tool-room-work",
      code: "06",
      title: "Precision Tool Room Work",
      shortDescription:
        "Custom tool room machining, grinding, fitting, and component rework to customer specifications.",
      summary:
        "Comprehensive tool room support covering custom hardened components, repair, and precision fitting. Confirmed machine capabilities will be added upon verification.",
      image: "/images/services/precision-tool-room.jpg",
      placeholderImage: "/images/services/precision-tool-room.jpg",
      modelSlot: "/models/tool-room.glb",
      isRepresentativeMedia: true,
    },
    {
      id: "jig-boring",
      code: "07",
      title: "Jig Boring",
      shortDescription:
        "Accurate hole-location boring and reference feature machining for critical tool plates and housings.",
      summary:
        "Precision jig boring jobs supporting die plates, mould inserts, fixtures, and industrial tooling components. Verified travel capacities will be added upon confirmation.",
      image: "/images/services/jig-boring.jpg",
      placeholderImage: "/images/services/jig-boring.jpg",
      modelSlot: "/models/jig-boring.glb",
      isRepresentativeMedia: true,
    },
    {
      id: "cnc-wire-cut-jobs",
      code: "08",
      title: "CNC Wire Cut Jobs",
      shortDescription:
        "Fine-contour wire EDM profile cutting for hardened tool steels, dies, punches, and intricate inserts.",
      summary:
        "CNC wire cut job work for sharp internal profiles and accurate die-and-punch geometries in hardened steel. Verified machine specs will be published upon confirmation.",
      image: "/images/services/cnc-wire-cut.jpg",
      placeholderImage: "/images/services/cnc-wire-cut.jpg",
      modelSlot: "/models/cnc-wire-cut.glb",
      isRepresentativeMedia: true,
    },
  ] as readonly ServiceDefinition[],
} as const;
