export const CATEGORIES = [
  {
    id: "lead-apparel",
    name: "Lead Apparel",
    description: "Ergonomic protective aprons, vests, thyroid collars, and radiation apparel for clinicians.",
    icon: "ShieldAlert",
    count: 6,
  },
  {
    id: "radiation-protection",
    name: "Radiation Protection",
    description: "Heavy-duty lead glass, mobile lead shields, surgical gloves, and perimeter barriers.",
    icon: "ShieldCheck",
    count: 5,
  },
  {
    id: "xray-equipment",
    name: "X-Ray Equipment",
    description: "Diagnostic imaging suites, silver recovery systems, digitizers, and radiographic hardware.",
    icon: "Activity",
    count: 4,
  },
  {
    id: "phantoms-test",
    name: "Phantoms & Test Tools",
    description: "Quality assurance phantoms, line-pair resolution tools, and MRI calibration standards.",
    icon: "Target",
    count: 5,
  },
  {
    id: "xray-grids",
    name: "X-Ray Grids",
    description: "High-ratio aluminum and carbon fiber interspaced grids for clean, scatter-free diagnostic images.",
    icon: "Grid",
    count: 4,
  },
  {
    id: "medical-accessories",
    name: "Medical Accessories",
    description: "Merchant boards, radiolucent table pads, animal immobilizers, and positioning aides.",
    icon: "Layers",
    count: 4,
  },
];

export const PRODUCTS = [
  {
    id: "infab-revolution-apron",
    name: "Infab Revolution Front-Protection Lead Apron",
    category: "Lead Apparel",
    categoryId: "lead-apparel",
    sku: "PNWX-LA-REV100",
    leadEquiv: "0.5mm Pb",
    badge: "Most Popular",
    isPopular: true,
    rating: 4.9,
    shortDescription: "Ultra-comfortable frontal protection apron with ergonomic weight distribution.",
    description: "The Revolution Series frontal lead apron is engineered specifically for extended radiological procedures. Built with multi-layered composite core material, it balances 99.9% scatter radiation attenuation with superior lumbar support. Features anti-microbial outer fabric and adjustable shoulder padding.",
    specs: {
      "Core Material": "Lightweight Composite Lead Matrix",
      "Protection Level": "0.50 mm Pb equivalency at 100 kVp",
      "Closure Type": "Dual criss-cross lumbar support belt",
      "Fabric": "Stain-resistant, anti-microbial nylon",
      "Available Sizes": "XS, S, M, L, XL, XXL",
      "Weight": "Approx. 5.2 lbs (Medium)"
    },
    features: [
      "Ergonomic weight distribution reduces lower back fatigue",
      "Certified 0.5mm Pb equivalent protection",
      "Fluid and chemical resistant outer shell",
      "Includes integrated thyroid shield attachment ring"
    ],
    svgType: "apron"
  },
  {
    id: "lightning-fast-apron",
    name: "LightningFast Quick-Ship Frontal Apron",
    category: "Lead Apparel",
    categoryId: "lead-apparel",
    sku: "PNWX-LA-LF200",
    leadEquiv: "0.35mm Pb",
    badge: "Fast Shipping",
    isPopular: true,
    rating: 4.8,
    shortDescription: "Pre-manufactured frontal apron ready for expedited dispatch to urgent facilities.",
    description: "When your facility needs certified radiation protection immediately, the LightningFast apron offers guaranteed dispatch within 24-48 hours. Manufactured to the same strict tolerances as custom orders, offering reliable protection for diagnostic X-ray labs and dental operatories.",
    specs: {
      "Core Material": "Standard Homogeneous Lead Foil",
      "Protection Level": "0.35 mm Pb equivalency at 90 kVp",
      "Closure Type": "Velcro side-closure and elastic back band",
      "Fabric": "Heavy-duty 400D diamond ripstop nylon",
      "Sizes in Stock": "Small, Medium, Large",
      "Weight": "4.8 lbs"
    },
    features: [
      "Ships within 24 hours of PO verification",
      "Non-slip shoulder pads prevent shifting during procedures",
      "Reinforced heavy-stress seam construction",
      "Standard royal medical blue finish"
    ],
    svgType: "apron"
  },
  {
    id: "proguard-surgical-gloves",
    name: "Proguard Radiation Reducing Surgical Gloves",
    category: "Radiation Protection",
    categoryId: "radiation-protection",
    sku: "PNWX-RP-GLV05",
    leadEquiv: "0.04mm Pb",
    badge: "Clinical Favorite",
    isPopular: true,
    rating: 4.9,
    shortDescription: "Ultra-thin, tactile radiation attenuation sterile gloves for interventional procedures.",
    description: "Designed specifically for fluoroscopy-guided interventional radiology, cardiology, and orthopedics. Proguard gloves maximize tactile sensitivity and fingertip grip while significantly attenuating scatter radiation without sacrificing dexterity.",
    specs: {
      "Attenuation Factor": "Up to 58% beam attenuation at 80 kVp",
      "Material": "Lead oxide composite with sterile hypoallergenic inner coating",
      "Packaging": "Box of 5 sterile pairs, individually sealed",
      "Sizes Available": "6.5 through 9.0 (half sizes included)",
      "Thickness": "0.22 mm fingertips for micro-tactile feel"
    },
    features: [
      "Textured fingers and palm for secure instrument hold",
      "Lead-loaded polymer reduces operator scatter exposure",
      "Powder-free, gamma radiation sterilized",
      "Beaded cuff prevents roll-down over surgical gowns"
    ],
    svgType: "gloves"
  },
  {
    id: "high-density-lead-glass",
    name: "High-Density Lead Shielding Glass Window",
    category: "Radiation Protection",
    categoryId: "radiation-protection",
    sku: "PNWX-RP-GLS500",
    leadEquiv: "1.6mm - 3.2mm Pb",
    badge: "Architectural Grade",
    isPopular: true,
    rating: 5.0,
    shortDescription: "Optical-clarity heavy lead glass for control room observation windows.",
    description: "PNWX high-density lead glass provides superb optical clarity with unmatched ionizing radiation attenuation. Custom-cut to architectural blueprints for hospital control booths, veterinary X-ray operator rooms, and CT scanner viewing partitions.",
    specs: {
      "Density": "5.05 g/cm³ high barium and lead content glass",
      "Lead Equivalency": "1.6 mm Pb minimum (standard), up to 3.2 mm Pb",
      "Light Transmission": "Over 86% visible light spectrum",
      "Standard Cut Dimensions": "12x12 in up to 48x96 in custom cuts",
      "Framing": "Compatible with standard telescopic lead-lined steel frames"
    },
    features: [
      "Polished optical surfaces on both sides",
      "Strict compliance with NCRP radiation shielding reports",
      "Precision diamond-edge beveling available",
      "Packaged in reinforced timber freight crates"
    ],
    svgType: "glass"
  },
  {
    id: "mobile-lead-barrier",
    name: "Mobile Clear-Pb Radiation Shielding Barrier",
    category: "Radiation Protection",
    categoryId: "radiation-protection",
    sku: "PNWX-RP-BAR30",
    leadEquiv: "2.0mm Pb / 0.5mm Window",
    badge: "Versatile Protection",
    isPopular: true,
    rating: 4.8,
    shortDescription: "Smooth-rolling mobile shield with shatter-resistant viewing window for OR and ICU.",
    description: "An indispensable barrier for patient bays, hybrid operating rooms, emergency departments, and cardiac catheterization suites. Features a heavy-gauge steel base with medical casters and an expansive transparent viewing upper section.",
    specs: {
      "Lower Barrier Shielding": "1.5 mm solid lead core plate",
      "Upper Window Shielding": "0.5 mm Pb equivalent Clear-Pb acrylic",
      "Total Dimensions": "75 inches high x 30 inches wide",
      "Casters": "Four 4-inch hospital grade swivel casters with dual locks",
      "Frame Finish": "Powder-coated medical white enamel"
    },
    features: [
      "Effortless one-person mobility across room thresholds",
      "Distortion-free wide-angle operator observation window",
      "Dual foot-operated locking brakes",
      "Cleanable with hospital-grade disinfectant solutions"
    ],
    svgType: "barrier"
  },
  {
    id: "line-pair-resolution-phantom",
    name: "Precision Line-Pair Resolution Test Tool / Phantom",
    category: "Phantoms & Test Tools",
    categoryId: "phantoms-test",
    sku: "PNWX-PT-LP01",
    leadEquiv: "0.1mm - 0.05mm Lead Foil",
    badge: "QC Essential",
    isPopular: true,
    rating: 4.9,
    shortDescription: "Industry benchmark resolution test pattern for X-ray focal spot and detector QA.",
    description: "Essential diagnostic QA tool for medical physicists, service engineers, and radiology quality assurance inspectors. Accurately determines spatial resolution limits of fluoroscopy systems, digital radiography (DR) detectors, and traditional film screen systems.",
    specs: {
      "Resolution Range": "0.5 to 5.0 Line Pairs per Millimeter (lp/mm)",
      "Pattern Composition": "Precision etched pure lead foil (0.05mm or 0.1mm thickness)",
      "Enclosure": "High-durability radiolucent acrylic casing",
      "Calibration Standard": "Traceable to national measurement standards",
      "Dimensions": "50 mm x 50 mm x 4 mm"
    },
    features: [
      "Clear permanent group identification markers",
      "Indispensable for annual state inspection compliance",
      "Non-degrading precision photolithographic manufacturing",
      "Protective foam-lined aluminum carrying case included"
    ],
    svgType: "phantom"
  },
  {
    id: "acr-medium-mri-phantom",
    name: "ACR Medium Diagnostic MRI Phantom",
    category: "Phantoms & Test Tools",
    categoryId: "phantoms-test",
    sku: "PNWX-PT-ACR2",
    leadEquiv: "N/A (MRI Quality)",
    badge: "Accreditation Tool",
    isPopular: false,
    rating: 4.9,
    shortDescription: "Official geometry phantom for American College of Radiology MRI accreditation programs.",
    description: "Designed specifically to satisfy ACR MRI quality control procedures. Tests slice thickness accuracy, geometric distortion, low-contrast object detectability, high-contrast resolution, and RF coil signal uniformity across diagnostic magnetic resonance systems.",
    specs: {
      "Cylinder Dimensions": "Diameter: 165 mm, Length: 148 mm",
      "Body Material": "Molded polymethyl methacrylate (PMMA)",
      "Solution Composition": "Nickel chloride & sodium chloride aqueous solution",
      "Compatibility": "1.5T and 3.0T MRI field strengths",
      "Test Structures": "Includes spatial resolution grids and slice thickness wedges"
    },
    features: [
      "Conforms strictly to ACR accreditation guidance",
      "Integrated leveling bubbles and alignment fixtures",
      "Sealed leak-proof construction with pressure relief valve",
      "Includes comprehensive analysis protocol user guide"
    ],
    svgType: "phantom"
  },
  {
    id: "xray-grid-aluminum",
    name: "Ultra-Dense Aluminum Interspaced X-Ray Grid",
    category: "X-Ray Grids",
    categoryId: "xray-grids",
    sku: "PNWX-GR-AL101",
    leadEquiv: "Grid Ratio 10:1",
    badge: "High Contrast",
    isPopular: true,
    rating: 4.8,
    shortDescription: "Precision focused X-ray grid removing secondary scatter for razor-sharp radiography.",
    description: "PNWX precision grids are constructed with micro-thin lead strips separated by uniform aluminum spacers. Produces superior image contrast and diagnostic detail on table buckies, upright chest stands, and mobile cassette holders.",
    specs: {
      "Grid Ratio": "10:1 (also available in 8:1 and 12:1)",
      "Line Rate": "103 lines per inch (40 lines/cm)",
      "Focal Range": "40 to 72 inches focused geometry",
      "Interspace Material": "Structural grade pure aluminum",
      "Enclosure": "Smooth sealed aluminum covers moisture sealed"
    },
    features: [
      "Eliminates up to 94% of secondary scatter radiation",
      "Consistent strip alignment across entire detector field",
      "Durable drop-resistant aluminum protective casing",
      "Available in standard 14x17 inch and 17x17 inch bucky sizes"
    ],
    svgType: "grid"
  },
  {
    id: "carbon-fiber-grid",
    name: "Carbon Fiber Low-Dose Diagnostic X-Ray Grid",
    category: "X-Ray Grids",
    categoryId: "xray-grids",
    sku: "PNWX-GR-CF200",
    leadEquiv: "Grid Ratio 8:1",
    badge: "Dose Reduction",
    isPopular: false,
    rating: 4.9,
    shortDescription: "Ultra-low absorption carbon fiber covers for ALARA dose reduction protocols.",
    description: "By utilizing aerospace-grade carbon fiber interspaces and outer skins, this grid cuts primary beam X-ray absorption significantly compared to aluminum. Ideal for pediatric imaging and high-volume trauma clinics seeking to minimize patient radiation dose.",
    specs: {
      "Grid Ratio": "8:1 focused",
      "Line Density": "130 lines per inch (51 lines/cm)",
      "Skin Material": "High-purity carbon fiber composite",
      "Primary Transmission": "> 68% direct beam penetration",
      "Focal Distance": "Focus 40 inch"
    },
    features: [
      "Significantly reduces patient mAs dose requirements",
      "Superior signal-to-noise ratio for flat-panel DR detectors",
      "Impervious to moisture and cleaning chemicals",
      "Rounded edge design prevents cassette sleeve snags"
    ],
    svgType: "grid"
  },
  {
    id: "xray-table-pad",
    name: "High-Resilience Medical Grade X-Ray Table Pad",
    category: "Medical Accessories",
    categoryId: "medical-accessories",
    sku: "PNWX-AC-PAD72",
    leadEquiv: "Radiolucent",
    badge: "Patient Comfort",
    isPopular: true,
    rating: 4.7,
    shortDescription: "Radiolucent high-density foam pad designed for maximum comfort and artifact-free imaging.",
    description: "Built for diagnostic imaging tables, fluoroscopy tables, and stretcher transfers. The radiolucent foam formulation creates zero imaging artifacts while providing gentle pressure redistribution for elderly, trauma, or pediatric patients.",
    specs: {
      "Dimensions": "72 inches long x 24 inches wide x 1.5 inches thick",
      "Covering": "Heavyweight medical vinyl with welded fluid-proof seams",
      "Foam Core": "High-resilience open-cell polyurethane foam",
      "Radiolucency": "Artifact-free at all clinical kVp settings",
      "Safety": "Flame retardant (CAL 117 certified)"
    },
    features: [
      "Sealed antimicrobial vinyl prevents fluid ingress",
      "Anti-skid bottom material keeps pad firmly anchored to table",
      "Includes brass hanging grommets for vertical storage",
      "Easy sanitization with standard bleach wipes"
    ],
    svgType: "pad"
  },
  {
    id: "merchant-board-positioner",
    name: "Precision Radiographic Merchant Board Positioner",
    category: "Medical Accessories",
    categoryId: "medical-accessories",
    sku: "PNWX-AC-MB45",
    leadEquiv: "Radiolucent",
    badge: "Orthopedic Pro",
    isPopular: false,
    rating: 4.8,
    shortDescription: "Engineered positioning board for bilateral patellofemoral skyline knee projections.",
    description: "The classic radiographic merchant board provides repeatable, standardized leg flexion angles (30°, 45°, and 60°) for axial patellofemoral joint imaging. Accommodates standard CR/DR digital cassettes and imaging plates without requiring patient hand-holding.",
    specs: {
      "Angles Supported": "30°, 45°, and 60° predetermined flexion stops",
      "Cassette Channel": "Accommodates 10x12 in and 14x17 in imaging detectors",
      "Construction": "Radiolucent durable high-impact polymer and hardwood core",
      "Weight Capacity": "Tested for patients up to 400 lbs",
      "Strapping": "Velcro security retention strap included"
    },
    features: [
      "Standardizes skyline view projection angles",
      "Eliminates cassette tilting and motion artifacts",
      "Eliminates operator radiation exposure during exposure",
      "Compact fold-down design for convenient storage"
    ],
    svgType: "board"
  },
  {
    id: "silver-recovery-system",
    name: "Rotex Electrolytic Silver Recovery System Unit",
    category: "X-Ray Equipment",
    categoryId: "xray-equipment",
    sku: "PNWX-EQ-SRX10",
    leadEquiv: "Environmental Unit",
    badge: "Recovery System",
    isPopular: false,
    rating: 4.8,
    shortDescription: "High-efficiency electrolytic silver recovery unit for radiology chemistry and fixer effluents.",
    description: "For facilities utilizing wet processing chemistry or legacy radiographic film development, the Rotex electrolytic recovery system recovers pure 99%+ metallic silver flakes while bringing effluent wastewater into strict municipal EPA compliance.",
    specs: {
      "Cathode Type": "Quick-change rotating stainless steel drum",
      "Recovery Capacity": "Up to 0.75 troy ounces of silver per operational hour",
      "Power Requirements": "115V AC, 60Hz, 3.5 Amps",
      "Flow Mechanism": "Automated metering pump with sensor auto-shutoff",
      "Compliance": "Meets EPA and Clean Water Act standards"
    },
    features: [
      "Generates revenue by recovering high-purity metallic silver",
      "Prevents hazardous heavy metal sewer contamination",
      "Zero-downtime quick change recovery canisters",
      "Quiet continuous operation with electronic controller"
    ],
    svgType: "recovery"
  },
  {
    id: "small-animal-immobilizer",
    name: "Pet-Sitioner Veterinary Small Animal Immobilizer",
    category: "Medical Accessories",
    categoryId: "medical-accessories",
    sku: "PNWX-AC-PS04",
    leadEquiv: "Radiolucent Foam",
    badge: "Veterinary Specialist",
    isPopular: false,
    rating: 4.8,
    shortDescription: "Contoured sponge positioning cradles for veterinary and pediatric imaging.",
    description: "Specially contoured V-shaped sponge positioner enables gentle, steady immobilization of small animals (canine, feline, exotic) or pediatric extremities. Coated with fluid-proof, non-allergenic polyurethane.",
    specs: {
      "Configurations": "Set of 3 sizes: Small, Medium, Large",
      "Coating": "Impervious seamless medical dip-coating",
      "Color": "High-visibility clinic teal",
      "Radiolucency": "100% radiolucent, zero shadow artifacts"
    },
    features: [
      "Deep contour keeps patient stably aligned in dorsal recumbency",
      "Wipe-clean fluid-proof sanitary barrier",
      "Resistant to disinfectant fluids and animal claws",
      "Reduces repeat exposures from patient movement"
    ],
    svgType: "immobilizer"
  },
  {
    id: "lead-curtain-system",
    name: "Heavy-Duty Track-Mounted Lead Shielding Curtain",
    category: "Radiation Protection",
    categoryId: "radiation-protection",
    sku: "PNWX-RP-CRT80",
    leadEquiv: "0.5mm / 1.0mm Pb",
    badge: "Custom Shielding",
    isPopular: false,
    rating: 4.7,
    shortDescription: "Modular overlapping lead curtains with stainless steel roller track assemblies.",
    description: "Provides flexible, repositionable radiation isolation for fluoroscopy rooms, C-arm operating suites, and industrial nondestructive testing bays. Panels overlap by 2 inches to ensure zero radiation leakage along seam junctions.",
    specs: {
      "Core Material": "Lead-vinyl matrix sheeting",
      "Lead Protection": "0.5mm or 1.0mm Pb equivalency",
      "Hardware": "Heavy-duty aluminum or stainless steel ceiling tracks",
      "Panel Width": "Standard 24-inch or 48-inch modular panels",
      "Weight Support": "Heavy-duty dual nylon ball-bearing rollers"
    },
    features: [
      "Overlapping vertical strips prevent scatter pass-through",
      "Smooth glide rollers require minimal pulling effort",
      "Fire-retardant outer vinyl casing",
      "Custom height drops tailored to your room ceiling height"
    ],
    svgType: "curtain"
  }
];

export const COMPANY_INFO = {
  name: "Pacific Northwest X-Ray Inc.",
  shortName: "PNWX",
  tagline: "Your Trusted Partner in X-Ray Equipment & Radiology Supplies",
  established: 1997,
  address: {
    line1: "P.O. Box 625",
    city: "Gresham",
    state: "OR",
    zip: "97030",
    country: "USA"
  },
  contact: {
    phone: "503-667-3000",
    tollFree: "800-827-9729",
    fax: "503-666-8855",
    email: "sales@pnwx.com",
    quotesEmail: "quotes@pnwx.com",
    hours: "Monday – Friday: 8:00 AM – 5:00 PM PST"
  },
  catalogNote: "This website is our comprehensive online catalog! No printed catalog is available, ensuring our product listings, specifications and offerings are always accurate and up-to-date.",
  copyright: "© 1997-2026 Pacific Northwest X-Ray Inc. - Sales & Marketing Division - All Rights Reserved."
};
