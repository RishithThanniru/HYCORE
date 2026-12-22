import type {
  AboutPageContent,
  ContactPageContent,
  HomePageContent,
  IndustriesPageContent,
  SiteSettings,
} from "@/types/content";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: "HyCore Networks",
  legalName: "HyCore Networks [TO CONFIRM: Legal Entity Name e.g. Pvt. Ltd. / LLP]",
  tagline: "Connect. Integrate. Scale.",
  logoUrl: "/images/hycore-logo-clean.png",
  phone: "+91 95739 53355",
  whatsappNumber: "919573953355",
  enquiryEmailDisplay: "[TO CONFIRM: ENQUIRY EMAIL]",
  address: {
    line1: "#104, First Floor, Malik Chambers,",
    line2: "Opp. Swathi Coffee Shop, Basheerbagh, Hyderguda,",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500029",
    country: "India",
    fullText:
      "#104, First Floor, Malik Chambers, Opp. Swathi Coffee Shop, Basheerbagh, Hyderguda, Hyderabad, Telangana 500029",
  },
  officeHours: "[TO CONFIRM: e.g. Mon – Sat, 9:30 AM – 6:30 PM IST]",
  southIndiaStates: [
    "Telangana",
    "Andhra Pradesh",
    "Karnataka",
    "Tamil Nadu",
    "Kerala",
    "Puducherry",
  ],
  socialLinks: {
    linkedin: "[TO CONFIRM]",
    x: "[TO CONFIRM]",
    instagram: "[TO CONFIRM]",
    youtube: "[TO CONFIRM]",
  },
  calcomLink: process.env.NEXT_PUBLIC_CALCOM_LINK || "",
  seo: {
    defaultTitle:
      "HyCore Networks | Enterprise IT Infrastructure, Networking, Computing, Software & AV Solutions in South India",
    defaultDescription:
      "HyCore Networks delivers end-to-end IT infrastructure, enterprise networking, computing hardware, software licensing, and audio-visual (AV) integration from Hyderabad across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, and Kerala.",
    keywords: [
      "IT infrastructure company Hyderabad",
      "enterprise networking solutions South India",
      "AV integration Hyderabad Bangalore Chennai",
      "server and storage solutions Telangana",
      "next-gen firewall and Wi-Fi deployment India",
      "corporate computing hardware supplier Hyderabad",
      "enterprise software licensing South India",
      "HyCore Networks",
    ],
  },
};

export const DEFAULT_HOME_CONTENT: HomePageContent = {
  hero: {
    eyebrow: "Hyderabad HQ • Serving Southern India",
    headline: "Unified IT Infrastructure, Networking & AV Engineering Built to Scale",
    subheadline:
      "HyCore Networks partners with enterprises, SMBs, government bodies, and modern workspaces across South India to design, deploy, and support resilient computing, software, network, and audio-visual ecosystems.",
    primaryCtaLabel: "Request a Consultation",
    secondaryCtaLabel: "Explore Our Company",
  },
  serviceAreasIntro: {
    eyebrow: "Five Core Practice Areas",
    headline: "End-to-End Technology Under One Accountable Partner",
    description:
      "Filter by service pillar to review how HyCore Networks supports your infrastructure from core server rooms to executive boardrooms. Dedicated Service and Product catalogs launch in Phase 2.",
  },
  serviceAreas: [
    {
      id: "it-infrastructure",
      shortTitle: "IT Infrastructure",
      title: "IT Infrastructure & Data Center Foundations",
      tagline: "Resilient compute, storage, structured cabling, and lifecycle maintenance.",
      description:
        "From on-premises and hybrid server deployments to structured copper/fiber cabling, rack integration, power backup, and Annual Maintenance Contracts (AMC), we build dependable infrastructure backbones.",
      overviewParagraphs: [
        "Every digital initiative—from ERP platforms and databases to campus Wi-Fi and video conferencing—depends on stable physical and virtual infrastructure. Unplanned downtime, tangled server racks, and under-protected storage silently erode productivity across offices and plants.",
        "HyCore Networks designs and deploys modular, right-sized server, storage, cabling, and backup foundations for organizations across Southern India. Our engineering approach prioritizes clean rack layout, labeled cabling, documented configurations, and clear escalation paths so your internal team can manage operations confidently.",
        "Whether you are setting up a brand-new server room in Hyderabad, refreshing aging hardware across branch offices, or consolidating storage with Disaster Recovery (DR) planning, we act as one accountable partner from site survey through ongoing Annual Maintenance Contracts (AMC).",
      ],
      capabilities: [
        "Enterprise & modular server deployment (on-prem, hybrid & edge)",
        "High-availability storage, backup & Disaster Recovery (DR) architecture",
        "Structured Cat6A / fiber optic cabling & server rack integration",
        "Multi-OEM Annual Maintenance Contracts (AMC), helpdesk & IT consulting",
      ],
      deliverables: [
        "Server room layout & rack elevation diagram",
        "Labeled Cat6A copper & fiber optic cabling termination schedule",
        "Storage sizing, RAID & backup / DR retention blueprint",
        "BIOS, firmware & OS baseline configuration checklist",
        "Asset register with warranty dates & serial tracking",
        "Handover runbook & AMC preventive-maintenance schedule",
      ],
      useCases: [
        {
          title: "New Office & Campus Fit-Outs",
          detail: "End-to-end passive cabling, server rack build-out, UPS-ready power planning, and core compute commissioning.",
        },
        {
          title: "Server & Storage Refresh",
          detail: "Zero-disruption migration from aging towers or racks to modular, energy-efficient virtualized servers and shared storage.",
        },
        {
          title: "Backup & Disaster Recovery",
          detail: "Protecting critical ERP, healthcare, pharma, and financial datasets with local + hybrid backup topologies.",
        },
        {
          title: "Multi-OEM AMC & Support",
          detail: "Single-window preventive maintenance, hardware health checks, and coordinated OEM warranty handling.",
        },
      ],
      deliverySteps: [
        { step: "01", title: "Site & Load Audit", detail: "Review rack space, cooling, power, cabling paths, and current workload utilization." },
        { step: "02", title: "Architecture & BOM", detail: "Prepare a vendor-neutral bill of materials with clear expansion headroom." },
        { step: "03", title: "Build & Commission", detail: "Install racks, terminate/test cabling, configure servers/storage, and verify failover." },
        { step: "04", title: "Document & Maintain", detail: "Deliver as-built documentation and transition into ongoing AMC coverage." },
      ],
      faqs: [
        {
          q: "Which server and storage brands do you supply?",
          a: "We follow a multi-OEM advisory model matched to your workload and budget. Our verified partner brand list is [TO CONFIRM] and will be shared during consultation.",
        },
        {
          q: "Do you handle structured cabling for multi-floor offices?",
          a: "Yes. We plan, lay, terminate, label, and test Cat6/Cat6A copper and single/multi-mode fiber backbones between server rooms, IDF closets, and floor workstations.",
        },
        {
          q: "Can we engage HyCore Networks for AMC on existing hardware?",
          a: "Yes. After a baseline health inspection, we can propose Annual Maintenance Contract (AMC) coverage covering preventive checks, troubleshooting, and vendor coordination.",
        },
      ],
      audiences: ["enterprise", "smb", "government"],
      southIndiaFocus:
        "Campus-scale and multi-branch infrastructure rollouts across Hyderabad, Bengaluru, Chennai, and Tier-2 southern hubs.",
      seoKeywords: [
        "enterprise IT infrastructure Hyderabad",
        "server and storage solutions South India",
        "structured cabling Hyderabad",
        "IT AMC services Telangana",
      ],
    },
    {
      id: "computing",
      shortTitle: "Computing",
      title: "Enterprise & Personal Computing Systems",
      tagline: "Right-sized workstations, laptops, desktops, and VDI endpoints.",
      description:
        "We source, configure, and standardize endpoint hardware for engineering teams, corporate offices, public-sector desks, and individual power users—balancing performance, security, and total cost of ownership.",
      overviewParagraphs: [
        "Choosing the wrong mix of laptops, desktops, and workstations leads to either overspending on unused capacity or frustrating slowdowns for engineers, designers, and analysts. Unstandardized hardware fleets also create constant headaches for IT support teams managing drivers, spares, and warranties.",
        "HyCore Networks helps enterprises, SMBs, educational labs, government offices, and individual professionals select dependable computing systems tailored to each role—from lightweight business ultrabooks and secure thin clients to high-memory CAD/AI workstations.",
        "Before delivery, we can coordinate standardized OS imaging, basic policy readiness, accessory bundles (docks, monitors, peripherals), and clear warranty tracking so every seat is productive from day one.",
      ],
      capabilities: [
        "Commercial laptops, desktops & high-performance workstations",
        "Thin clients & Virtual Desktop Infrastructure (VDI) endpoints",
        "Standardized imaging, deployment & warranty coordination",
        "Consumer & creator-grade computing hardware supply",
      ],
      deliverables: [
        "Role-based hardware sizing matrix (office, dev, CAD/render, lab)",
        "Pre-deployment BIOS, OS & core driver verification",
        "Serial-wise asset sheet with OEM warranty start/end dates",
        "Dock, dual-monitor & ergonomic peripheral bundles",
        "Standardized VDI / thin-client endpoint setup plan",
        "Lifecycle refresh & trade-in advisory [TO CONFIRM]",
      ],
      useCases: [
        {
          title: "Enterprise & GCC Onboarding",
          detail: "Bulk commercial laptop and monitor rollouts configured consistently for new hires and hybrid teams.",
        },
        {
          title: "Engineering & Creator Workstations",
          detail: "High-core CPU, ECC memory, and GPU-accelerated workstations for architecture, media, pharma R&D, and analytics.",
        },
        {
          title: "Computer Labs & Public Sector Desks",
          detail: "Durable, low-maintenance desktops and VDI thin clients built for colleges, training centers, and government offices.",
        },
        {
          title: "Individual & Home-Office Setups",
          detail: "Genuine laptops, desktops, and clean multi-display desks for founders, consultants, and prosumers.",
        },
      ],
      deliverySteps: [
        { step: "01", title: "Profile Roles", detail: "Map CPU, RAM, storage, graphics, and mobility needs by department or user type." },
        { step: "02", title: "Recommend Stack", detail: "Shortlist genuine commercial or consumer models balancing budget and warranty." },
        { step: "03", title: "Stage & Deliver", detail: "Verify configurations, prepare accessories, and coordinate phased on-site delivery." },
        { step: "04", title: "Track Lifecycle", detail: "Provide serial/warranty documentation for smooth future support and refreshes." },
      ],
      faqs: [
        {
          q: "Do you supply single laptops for individuals as well as bulk corporate orders?",
          a: "Yes. HyCore Networks supports both bulk enterprise/institutional procurement and individual consumer/professional computing requirements.",
        },
        {
          q: "Can you help choose between laptops and VDI thin clients?",
          a: "Yes. We compare upfront hardware cost, security/centralization requirements, internet reliability, and user mobility to recommend the right mix.",
        },
        {
          q: "Are hardware warranties included?",
          a: "Yes. All systems are supplied with standard manufacturer warranty options, with extended on-site warranty tiers available depending on model and OEM.",
        },
      ],
      audiences: ["enterprise", "smb", "government", "consumers"],
      southIndiaFocus:
        "Bulk enterprise procurement and individual system advisory delivered from our Hyderabad hub.",
      seoKeywords: [
        "corporate laptop and workstation supplier Hyderabad",
        "enterprise computing hardware South India",
        "VDI thin client deployment India",
      ],
    },
    {
      id: "software",
      shortTitle: "Software",
      title: "Software Licensing, Cloud & Security Suites",
      tagline: "Compliant licensing, productivity platforms, and endpoint protection.",
      description:
        "Navigate complex enterprise software licensing with clarity. We assist organizations with productivity suites, operating systems, virtualization, backup software, and endpoint cybersecurity licensing.",
      overviewParagraphs: [
        "Software licensing errors—whether over-buying unused seats or falling out of compliance during renewals—cost organizations significantly every year. At the same time, fragmented antivirus, backup, and email tools leave blind spots that modern ransomware exploits.",
        "HyCore Networks simplifies procurement and renewal planning for operating systems, productivity and collaboration suites, virtualization platforms, backup software, and endpoint cybersecurity. We also assist with planning hybrid, public, or private cloud migrations with an eye on performance and ongoing cost optimization.",
        "By aligning your software subscriptions with your hardware refresh cycles, you get one predictable calendar for renewals, clearer compliance records, and stronger protection across laptops, servers, and cloud workloads.",
      ],
      capabilities: [
        "Enterprise OS, office productivity & collaboration licensing",
        "Hybrid, public & private cloud migration and cost optimization",
        "Endpoint detection, antivirus & email security suites",
        "Virtualization, backup & server software renewals",
      ],
      deliverables: [
        "Seat & subscription entitlement audit checklist",
        "Licensing comparison (perpetual vs. subscription options)",
        "Renewal calendar & cost-optimization recommendations",
        "Hybrid/cloud migration readiness plan & phasing roadmap",
        "Endpoint security & backup policy starter baseline",
        "Compliance-ready invoicing & license summary sheet",
      ],
      useCases: [
        {
          title: "Office Productivity & Collaboration",
          detail: "Licensing and onboarding advisory for business email, cloud storage, document suites, and video meeting platforms.",
        },
        {
          title: "Endpoint & Email Security",
          detail: "Next-gen antivirus, EDR, and anti-phishing protection covering office desktops, remote laptops, and servers.",
        },
        {
          title: "Virtualization & Backup Suites",
          detail: "Core hypervisor licensing, image-level server backups, and immutable/off-site recovery planning.",
        },
        {
          title: "Cloud Migration & Optimization",
          detail: "Right-sizing workloads moving between on-premises servers and hybrid/public cloud environments.",
        },
      ],
      deliverySteps: [
        { step: "01", title: "Inventory Review", detail: "Catalog existing licenses, active seats, renewal dates, and overlapping tools." },
        { step: "02", title: "Optimize Plan", detail: "Align editions and tiers strictly to what teams actually use." },
        { step: "03", title: "Procure & Onboard", detail: "Deliver compliant license entitlements and coordinate activation readiness." },
        { step: "04", title: "Renewal Governance", detail: "Track upcoming renewals and revisit seat counts as your team grows." },
      ],
      faqs: [
        {
          q: "Can you help consolidate scattered software renewals?",
          a: "Yes. We map out existing entitlements and renewal dates to reduce surprise charges and eliminate unused or duplicate subscriptions.",
        },
        {
          q: "Do you handle cloud migration as well as licensing?",
          a: "Yes. We advise on hybrid, public, and private cloud migration paths, workload sizing, and cost monitoring alongside software licensing.",
        },
        {
          q: "Which software vendors are you authorized for?",
          a: "Our verified authorized reseller list is [TO CONFIRM]. Share the software stack you need and we will confirm availability and licensing options.",
        },
      ],
      audiences: ["enterprise", "smb", "government", "consumers"],
      southIndiaFocus:
        "Transparent licensing procurement and renewal management for growing teams across Southern India.",
      seoKeywords: [
        "enterprise software licensing Hyderabad",
        "endpoint security software reseller South India",
        "business software procurement India",
      ],
    },
    {
      id: "networking",
      shortTitle: "Networking",
      title: "Enterprise Networking & Cybersecurity",
      tagline: "High-throughput switching, campus Wi-Fi, SD-WAN, and next-gen firewalls.",
      description:
        "Keep distributed offices, campuses, and operations securely connected. We architect wired and wireless networks engineered for uptime, zero-trust perimeter defense, and seamless multi-site visibility.",
      overviewParagraphs: [
        "Modern workplaces depend on fast, predictable, and secure connectivity—for cloud apps, VoIP calls, video boardrooms, IoT devices, and remote branches. Dropped Wi-Fi calls, flat unsegmented LANs, and under-configured firewalls quickly become operational and security risks.",
        "HyCore Networks designs and integrates complete wired, wireless, and perimeter-security architectures: core/distribution/PoE access switching, managed Wi-Fi 6/6E/7 access points and controllers, Next-Generation Firewalls (NGFW) with deep-packet and intrusion prevention, and secure SD-WAN/VPN links between branches.",
        "Every deployment is segmented by role (corporate, guest, voice, CCTV/IoT, OT) and handed over with IP schemas, port maps, and firewall rule documentation so your network stays clean and auditable.",
      ],
      capabilities: [
        "Core, distribution & PoE access switching and routing",
        "Next-Generation Firewalls (NGFW) with deep-packet & intrusion prevention",
        "Enterprise Wi-Fi 6 / 6E / 7 access points & controller management",
        "SD-WAN, VPN, network segmentation & proactive security audits",
      ],
      deliverables: [
        "Network topology diagram (core, IDF, access & WAN)",
        "VLAN & IP addressing schema (Corp / Guest / Voice / IoT / OT)",
        "Wi-Fi access point placement & coverage planning",
        "NGFW firewall policy baseline, VPN & IPS configuration sheet",
        "Switch port map & labeled patch-panel schedule",
        "Post-deployment throughput & failover verification notes",
      ],
      useCases: [
        {
          title: "High-Density Office & Campus Wi-Fi",
          detail: "Seamless roaming Wi-Fi 6/6E/7 coverage across open offices, colleges, hospitals, and hotels with centralized controller management.",
        },
        {
          title: "Next-Gen Firewall & Branch Security",
          detail: "Replacing basic routers with NGFW deep-packet inspection, web filtering, intrusion prevention, and secure remote-worker VPN.",
        },
        {
          title: "Multi-Site SD-WAN Connectivity",
          detail: "Bonding dual ISP links and encrypting branch-to-HQ traffic for retail chains, clinics, warehouses, and enterprises.",
        },
        {
          title: "Network Hardening & Audits",
          detail: "Segmenting flat networks, removing legacy bottlenecks, and improving visibility across critical switches and uplinks.",
        },
      ],
      deliverySteps: [
        { step: "01", title: "RF & Traffic Survey", detail: "Evaluate floor materials, user density, ISP links, and existing switching bottlenecks." },
        { step: "02", title: "Topology & Security Design", detail: "Define VLANs, PoE budgets, uplink redundancy, Wi-Fi layout, and NGFW policy rules." },
        { step: "03", title: "Stage, Install & Tune", detail: "Pre-configure switches/firewalls, mount APs, verify roaming, and run failover tests." },
        { step: "04", title: "Handover & AMC", detail: "Deliver IP/port documentation and ongoing network health support options." },
      ],
      faqs: [
        {
          q: "What is the difference between a standard router and a Next-Generation Firewall (NGFW)?",
          a: "Beyond basic routing and port blocking, an NGFW inspects traffic at the application layer, detects and blocks intrusions, enforces web/app policies, and secures site-to-site or remote VPN connections.",
        },
        {
          q: "Can you upgrade our office Wi-Fi without replacing all cabling?",
          a: "Often yes—we inspect existing Cat6/Cat6A runs and PoE switch capacity first so you only upgrade cabling where bandwidth or PoE power genuinely requires it.",
        },
        {
          q: "Do you handle guest Wi-Fi isolation separately from corporate devices?",
          a: "Yes. We isolate guest, corporate, voice, and IoT/CCTV traffic onto separate VLANs with strict firewall rules between them.",
        },
      ],
      audiences: ["enterprise", "smb", "government"],
      southIndiaFocus:
        "High-density campus wireless and secure branch networking for IT parks, factories, and institutions.",
      seoKeywords: [
        "enterprise network integration Hyderabad",
        "next-gen firewall deployment South India",
        "campus Wi-Fi solutions Bangalore Chennai",
      ],
    },
    {
      id: "av",
      shortTitle: "AV Solutions",
      title: "Audio-Visual (AV) & Smart Collaboration Spaces",
      tagline: "Boardrooms, hybrid conferencing, digital signage, and auditorium AV.",
      description:
        "Transform meeting rooms and public venues into effortless collaboration environments. We design and integrate acoustic-ready AV systems, video conferencing rooms, large-format displays, and control systems.",
      overviewParagraphs: [
        "Nothing slows down an executive meeting faster than tangled HDMI adapters, echoing microphones, or cameras that miss half the room. Modern hybrid workplaces expect one-touch conferencing where audio is crystal clear and content sharing works every time.",
        "HyCore Networks designs, supplies, installs, and commissions turnkey audio-visual ecosystems across Southern India—from compact huddle rooms and executive boardrooms to training classrooms, digital signage networks, town-hall spaces, and auditoriums.",
        "Because we also engineer the underlying LAN, PoE switching, and structured cabling, your AV systems are built on clean network infrastructure from the start—reducing troubleshooting friction between IT and facilities teams.",
      ],
      capabilities: [
        "Executive boardrooms & hybrid video conferencing rooms",
        "Interactive flat panels, video walls & commercial digital signage",
        "Auditorium, town hall & classroom sound reinforcement",
        "Centralized AV control, wireless presentation & room scheduling",
      ],
      deliverables: [
        "Room-by-room AV layout & sightline/display sizing plan",
        "Audio coverage & microphone pickup zone design",
        "Complete AV signal-flow & cabling schematic",
        "Clean concealed cable routing & wall/table box integration",
        "Video conferencing platform setup & echo/acoustic tuning",
        "Operator quick-start guide & post-install AMC options",
      ],
      useCases: [
        {
          title: "Boardrooms & Huddle Spaces",
          detail: "One-touch hybrid video conferencing rooms with crisp beamforming microphones, auto-framing cameras, and wireless screen sharing.",
        },
        {
          title: "Smart Classrooms & Training Halls",
          detail: "Interactive flat panels, lecture capture readiness, podium mics, and even room audio distribution.",
        },
        {
          title: "Digital Signage & Video Walls",
          detail: "Commercial-grade displays for corporate lobbies, retail stores, hospital queues, and command/monitoring centers.",
        },
        {
          title: "Auditoriums & Town Halls",
          detail: "Large-format projection or LED walls, balanced sound reinforcement, stage connectivity, and centralized control.",
        },
      ],
      deliverySteps: [
        { step: "01", title: "Room & Acoustic Walk-Through", detail: "Measure room dimensions, seating layout, ambient noise, lighting, and wall mounts." },
        { step: "02", title: "AV Signal & Display Design", detail: "Specify display size, camera FOV, mic pickup, speaker placement, and control flow." },
        { step: "03", title: "Install & Commission", detail: "Mount displays, dress cabling cleanly, calibrate audio/DSP, and run live call tests." },
        { step: "04", title: "Train & Support", detail: "Walk users through simple room controls and offer ongoing AV maintenance coverage." },
      ],
      faqs: [
        {
          q: "Can you integrate rooms compatible with Teams, Zoom, and Google Meet?",
          a: "Yes. Depending on your requirement, we design either dedicated native room systems or flexible BYOD/USB-based setups that work across major conferencing platforms.",
        },
        {
          q: "Do you handle cabling and network readiness for AV rooms?",
          a: "Yes. Our combined IT Networking and AV team ensures PoE switches, VLANs, and concealed cabling are planned together—no finger-pointing between separate vendors.",
        },
        {
          q: "Do you also support home-office or personal AV setups?",
          a: "Yes. Beyond corporate boardrooms and venues, we advise individuals and prosumers on crisp personal display, camera, and audio setups.",
        },
      ],
      audiences: ["enterprise", "smb", "government", "consumers"],
      southIndiaFocus:
        "Turnkey boardroom and campus AV integration across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, and Kerala.",
      seoKeywords: [
        "boardroom AV integration Hyderabad",
        "video conferencing room setup Bangalore Chennai",
        "corporate digital signage South India",
      ],
    },
  ],
  audiences: [
    {
      id: "enterprise",
      title: "Enterprises & GCCs",
      description:
        "Multi-site IT infrastructure, high-availability networking, and standardized AV boardrooms built for scale and strict uptime expectations.",
      highlights: ["Multi-branch rollouts", "Data center & NGFW", "Executive AV rooms"],
    },
    {
      id: "smb",
      title: "Growing SMBs",
      description:
        "Practical, budget-transparent technology foundations—from office Wi-Fi and firewalls to workstations and ongoing AMC support.",
      highlights: ["Right-sized budgets", "Single-vendor simplicity", "Responsive AMC"],
    },
    {
      id: "government",
      title: "Government & Public Sector",
      description:
        "Compliant, standards-driven computing, campus networking, surveillance-ready infrastructure, and auditorium AV for public institutions.",
      highlights: ["Documentation-ready", "Campus connectivity", "Public venue AV"],
    },
    {
      id: "consumers",
      title: "Consumers & Prosumers",
      description:
        "Genuine computing systems, licensed software, reliable home-office networking, and specialized personal audio-visual setups.",
      highlights: ["Genuine hardware", "Home-office Wi-Fi", "Personal AV & displays"],
    },
  ],
  industriesSummary: {
    eyebrow: "Industries We Serve",
    headline: "Sector-Focused Solutions Across Southern India",
    description:
      "We align infrastructure, networking, computing, software, and AV integration to the operational demands of each industry.",
    sectors: [
      "Corporate Offices & GCCs",
      "Manufacturing & Logistics",
      "Healthcare & Pharma",
      "Education & Campuses",
      "Government & Public Sector",
      "Retail, Hospitality & Consumers",
    ],
  },
  projects: [],
  regionalCoverage: {
    eyebrow: "Southern India Footprint",
    headline: "Headquartered in Hyderabad. Built for South India.",
    description:
      "Operating from Basheerbagh, Hyderabad, HyCore Networks supports deployments and technology consulting across India's southern growth corridors.",
    hubs: [
      {
        state: "Telangana",
        cities: "Hyderabad (HQ), Secunderabad, Warangal",
        focus: "Corporate HQ, IT/Pharma corridors, enterprise networking & AV",
      },
      {
        state: "Andhra Pradesh",
        cities: "Visakhapatnam, Vijayawada, Amaravati, Tirupati",
        focus: "Industrial infrastructure, education campuses & public sector",
      },
      {
        state: "Karnataka",
        cities: "Bengaluru, Mysuru, Mangaluru",
        focus: "GCC workspaces, hybrid AV rooms & high-density Wi-Fi",
      },
      {
        state: "Tamil Nadu",
        cities: "Chennai, Coimbatore, Hosur",
        focus: "Manufacturing networks, servers & enterprise AMC",
      },
      {
        state: "Kerala & Puducherry",
        cities: "Kochi, Thiruvananthapuram, Puducherry",
        focus: "Healthcare, hospitality signage & commercial computing",
      },
    ],
  },
  mediaSlots: {
    heroShowcase: {
      slotId: "home-hero-photo",
      kind: "photo",
      label: "Company Infrastructure / Engineering Showcase Photo",
      recommendedSize: "1600 × 1000 px",
      aspectRatio: "16:10",
      notes:
        "[PHOTO SLOT] Replace via Sanity CMS with an authentic photograph of HyCore Networks' engineering team, server rack installation, or smart boardroom project.",
    },
    companyVideo: {
      slotId: "home-company-video",
      kind: "video",
      label: "HyCore Networks Corporate Overview Video",
      recommendedSize: "1920 × 1080 px (MP4 / Embed)",
      aspectRatio: "16:9",
      notes:
        "[VIDEO SLOT] Upload or link a 60–90 second introduction video covering HyCore's capabilities across IT Infrastructure, Networking, Computing, Software, and AV.",
    },
  },
};

export const DEFAULT_ABOUT_CONTENT: AboutPageContent = {
  hero: {
    eyebrow: "About HyCore Networks",
    headline: "Engineering Reliable Technology Foundations Across Southern India",
    subheadline:
      "Based in Hyderabad, HyCore Networks brings together IT infrastructure, computing, software, enterprise networking, and audio-visual integration under one cohesive engineering mindset: Connect. Integrate. Scale.",
  },
  overview: {
    eyebrow: "Who We Are",
    headline: "One Partner Across Core IT and Modern AV Workspaces",
    paragraphs: [
      "Organizations today rarely struggle from a lack of technology—they struggle with fragmented vendors. One supplier handles laptops, another handles cabling and firewalls, and a third manages boardroom video conferencing. HyCore Networks was established to close that gap with unified architecture, procurement, integration, and ongoing support.",
      "From our office in Basheerbagh, Hyderabad, we work closely with enterprise IT teams, SMB founders, government institutions, and individual professionals across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, and Kerala.",
      "Every engagement begins with clarity: understanding your operational environment, recommending proven hardware and software stacks without unnecessary complexity, and documenting every deployment so your systems remain maintainable as you grow.",
    ],
    keyFacts: [
      {
        label: "Headquarters",
        value: "Basheerbagh, Hyderabad (Telangana)",
        isToConfirm: false,
      },
      {
        label: "Year Established",
        value: "[TO CONFIRM]",
        isToConfirm: true,
      },
      {
        label: "Core Practice Areas",
        value: "5 (IT Infra, Computing, Software, Networking, AV)",
        isToConfirm: false,
      },
      {
        label: "Team & Certifications",
        value: "[TO CONFIRM]",
        isToConfirm: true,
      },
    ],
  },
  missionVisionValues: {
    mission: {
      title: "Our Mission",
      description:
        "To deliver dependable, security-conscious IT infrastructure, networking, computing, software, and AV solutions that simplify operations and scale with our clients across Southern India.",
    },
    vision: {
      title: "Our Vision",
      description:
        "To be Southern India's most trusted single-window technology integrator for connected workplaces—recognized for engineering rigor, transparent advice, and responsive lifecycle support.",
    },
    values: [
      {
        title: "Connect",
        description:
          "Design resilient wired, wireless, and collaboration networks that keep teams, branches, and communities reliably linked.",
      },
      {
        title: "Integrate",
        description:
          "Bridge hardware, software, security, and audio-visual systems into cohesive environments without vendor finger-pointing.",
      },
      {
        title: "Scale",
        description:
          "Recommend modular, standards-based architectures that grow smoothly from a single office to multi-state operations.",
      },
      {
        title: "Accountability",
        description:
          "Commit only to what we can verify and deliver—clear scopes, honest timelines, and documented handovers.",
      },
    ],
  },
  partnerships: {
    eyebrow: "Ecosystem & Standards",
    headline: "Multi-OEM Architecture & Compliance Readiness",
    description:
      "We remain vendor-neutral in our advisory so recommendations fit your workload and budget rather than a single catalog.",
    oemNote:
      "[TO CONFIRM: Authorized OEM & technology partner list — e.g., server, networking, endpoint, software, and AV brands will be published once verified.]",
    certificationsNote:
      "[TO CONFIRM: Company registrations, ISO certifications, MSME/Udyam, or GeM portal credentials will be listed here once confirmed.]",
  },
  mediaSlots: {
    officePhoto: {
      slotId: "about-office-photo",
      kind: "photo",
      label: "Hyderabad Office & Operations Desk",
      recommendedSize: "1400 × 900 px",
      aspectRatio: "16:10",
      notes:
        "[PHOTO SLOT] Add a real photo of the Basheerbagh, Hyderabad office or engineering lab via Sanity CMS.",
    },
    leadershipPhoto: {
      slotId: "about-leadership-photo",
      kind: "photo",
      label: "Leadership & Engineering Team",
      recommendedSize: "1200 × 900 px",
      aspectRatio: "4:3",
      notes:
        "[PHOTO SLOT] Add founder/leadership portrait and team bio details ([TO CONFIRM]).",
    },
    officeVideo: {
      slotId: "about-office-video",
      kind: "video",
      label: "Inside HyCore Networks — Walkthrough Video",
      recommendedSize: "1920 × 1080 px",
      aspectRatio: "16:9",
      notes:
        "[VIDEO SLOT] Optional company walkthrough or AV demo room showcase video.",
    },
    companyBrochure: {
      slotId: "about-company-brochure",
      kind: "brochure",
      label: "HyCore Networks Corporate Profile (Visual Preview Slot)",
      recommendedSize: "A4 Cover / Preview Card",
      aspectRatio: "3:4",
      notes:
        "[BROCHURE SLOT] Placeholder for company profile preview. (Direct file downloads are disabled per project scope; prospects can request a profile via the Contact form.)",
    },
  },
};

export const DEFAULT_INDUSTRIES_CONTENT: IndustriesPageContent = {
  hero: {
    eyebrow: "Industries We Serve",
    headline: "Tailored IT, Networking & AV Solutions Across Key Sectors",
    subheadline:
      "Every industry balances different uptime, compliance, and collaboration pressures. Filter below to see how HyCore Networks aligns infrastructure, computing, software, networking, and AV to your sector.",
  },
  sectors: [
    {
      id: "corporate-it-gcc",
      slug: "corporate-it-gcc",
      name: "Corporate Offices, IT Parks & GCCs",
      category: "enterprise",
      headline: "High-Density Workspaces & Hybrid Collaboration",
      summary:
        "Supporting Global Capability Centres, software firms, and multi-floor corporate offices across Hyderabad, Bengaluru, and Chennai.",
      challenges: [
        "Supporting hundreds of concurrent wireless devices without drop-offs",
        "Standardizing hybrid video-conferencing rooms for distributed teams",
        "Securing corporate endpoints and branch-to-HQ traffic",
      ],
      solutions: [
        "High-density Wi-Fi 6/7, PoE switching & NGFW perimeter security",
        "Turnkey boardrooms, huddle spaces & town-hall AV systems",
        "Standardized enterprise laptop/workstation fleets & OS/security licensing",
      ],
      relevantPillars: ["networking", "av", "computing", "software"],
    },
    {
      id: "manufacturing-logistics",
      slug: "manufacturing-logistics",
      name: "Manufacturing, Warehousing & Logistics",
      category: "industrial",
      headline: "Resilient Plant Networks & On-Premises Compute",
      summary:
        "Connecting factory floors, warehouses, and administrative blocks across Tamil Nadu, Telangana, and Andhra Pradesh industrial corridors.",
      challenges: [
        "Maintaining reliable wired/fiber links across large industrial campuses",
        "Running local ERP, inventory, and production servers with minimal downtime",
        "Protecting OT/IT boundaries against network threats",
      ],
      solutions: [
        "Fiber optic backbones, ruggedized switching & segmented NGFW policies",
        "On-premises / hybrid servers, storage & structured rack cabling",
        "Proactive AMC support and control-room display walls",
      ],
      relevantPillars: ["it-infrastructure", "networking", "av"],
    },
    {
      id: "healthcare-pharma",
      slug: "healthcare-pharma",
      name: "Healthcare, Diagnostics & Pharmaceuticals",
      category: "enterprise",
      headline: "Always-On Clinical Networks & Data Integrity",
      summary:
        "Serving hospitals, diagnostic chains, and pharma R&D facilities—especially across Hyderabad's life-sciences ecosystem.",
      challenges: [
        "Zero-tolerance for network outages across clinical and lab systems",
        "Securing sensitive patient and research data at endpoints and storage",
        "Clear audio-visual communication for medical briefings and training",
      ],
      solutions: [
        "Redundant switching, secure Wi-Fi & backup/DR storage architecture",
        "Endpoint security software, compliant OS licensing & workstations",
        "Telemedicine, conference room & digital queue signage AV",
      ],
      relevantPillars: ["it-infrastructure", "networking", "software", "av"],
    },
    {
      id: "education-campuses",
      slug: "education-campuses",
      name: "Education, Universities & Training Institutes",
      category: "public",
      headline: "Connected Campuses & Smart Classrooms",
      summary:
        "Equipping schools, engineering colleges, universities, and corporate training academies across South India.",
      challenges: [
        "Delivering uniform Wi-Fi across hostels, libraries, and lecture blocks",
        "Outfitting computer labs and smart classrooms within annual budgets",
        "Managing auditorium acoustics and campus-wide announcements",
      ],
      solutions: [
        "Campus fiber & managed Wi-Fi with role-based access control",
        "Computer lab desktops, thin clients & licensed academic software",
        "Interactive flat panels, smart podiums & auditorium AV systems",
      ],
      relevantPillars: ["computing", "networking", "av", "software"],
    },
    {
      id: "government-public",
      slug: "government-public",
      name: "Government & Public Sector",
      category: "public",
      headline: "Dependable Infrastructure for Public Institutions",
      summary:
        "Delivering standards-aligned computing, networking, and venue AV for municipal offices, PSUs, and public-service facilities.",
      challenges: [
        "Meeting strict procurement documentation and multi-year reliability needs",
        "Modernizing legacy office networks and server rooms",
        "Equipping conference halls and citizen-service displays",
      ],
      solutions: [
        "Structured cabling, servers, UPS-ready racks & AMC coverage",
        "Secure NGFW routing, commercial desktops & licensed software",
        "Council hall conferencing, public address & digital signage",
      ],
      relevantPillars: ["it-infrastructure", "computing", "networking", "av"],
    },
    {
      id: "retail-hospitality-consumers",
      slug: "retail-hospitality-consumers",
      name: "Retail, Hospitality & Individual Consumers",
      category: "consumer",
      headline: "Commercial Signage, Guest Wi-Fi & Personal Tech",
      summary:
        "Supporting retail chains, hotels, clinics, and individual professionals seeking genuine hardware and dependable setups.",
      challenges: [
        "Delivering seamless guest Wi-Fi and eye-catching digital signage",
        "Sourcing reliable POS/office computing and genuine software",
        "Setting up distraction-free home offices and personal AV spaces",
      ],
      solutions: [
        "Commercial displays, digital signage & background audio systems",
        "Managed Wi-Fi, laptops, desktops & licensed productivity software",
        "Custom personal computing & home-office networking advisory",
      ],
      relevantPillars: ["av", "computing", "networking", "software"],
    },
  ],
};

export const DEFAULT_CONTACT_CONTENT: ContactPageContent = {
  hero: {
    eyebrow: "Contact HyCore Networks",
    headline: "Start a Conversation With Our Engineering Team",
    subheadline:
      "Share your requirements for IT infrastructure, computing, software, networking, or AV integration—or book a consultation slot directly.",
  },
  enquiryForm: {
    headline: "Send an Enquiry",
    description:
      "Complete the form below and your enquiry will be routed directly to our team. We respond personally during business hours.",
    serviceOptions: [
      "IT Infrastructure & Servers / Storage",
      "Enterprise & Personal Computing",
      "Software Licensing & Security",
      "Networking, Firewalls & Wi-Fi",
      "Audio-Visual (AV) & Boardrooms",
      "Annual Maintenance Contract (AMC)",
      "Multi-Service / Turnkey Project",
    ],
  },
  meetingBooking: {
    headline: "Book a Consultation",
    description:
      "Schedule a 30-minute discovery call to discuss your site survey, architecture, or procurement timeline.",
    durationLabel: "30 Min • Video or Phone Call",
  },
  mapSlot: {
    slotId: "contact-hyderabad-map",
    kind: "photo",
    label: "Basheerbagh, Hyderabad Office Location Map",
    recommendedSize: "1200 × 600 px",
    aspectRatio: "16:9",
    notes:
      "Embedded location card for #104, First Floor, Malik Chambers, Opp. Swathi Coffee Shop, Basheerbagh, Hyderguda, Hyderabad 500029. Replace with live Google Maps embed or verified pin coordinates.",
  },
};
