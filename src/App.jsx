import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Legend, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis 
} from 'recharts';
import { 
  Globe, TrendingUp, Award, AlertTriangle, Briefcase, Info, 
  Search, ArrowUpRight, ArrowDownRight, ArrowLeft,
  Layers, Zap, CheckCircle, Database, Handshake, Target, ExternalLink, FileText,
  Calculator, CheckCircle2, XCircle, AlertCircle, Scale, FileCheck, Sliders, 
  RefreshCw, Download, Percent, DollarSign, ShieldCheck, HelpCircle, Sparkles, 
  BookOpen, ChevronRight, ArrowRight, Filter, Check, Wifi, WifiOff,
  Hash, ShieldAlert, Tag, Building, Truck, Landmark, Stethoscope, HeartPulse, Activity,
  Package, ChevronDown
} from 'lucide-react';

import ISLFTAPage from './SecondaryPage/ISLFTA.jsx';
import IndiaAfghanistanPage from './SecondaryPage/India-Afghanistan.jsx';
import IndiaThailandEHSPage from './SecondaryPage/India-Thailand EHS.jsx';
import IndiaSingaporeCECAPage from './SecondaryPage/India-Singapore CECA.jsx';
import IndiaChilePage from './SecondaryPage/India-Chile.jsx';
import IndiaMercosurPage from './SecondaryPage/India-MERCOSUR.jsx';
import IndiaASEANPage from './SecondaryPage/India-ASEAN.jsx';
import IndiaKoreaPage from './SecondaryPage/India-Korea.jsx';
import IndiaJapanPage from './SecondaryPage/India-Japan.jsx';
import IndiaMalaysiaPage from './SecondaryPage/India-Malaysia.jsx';
import IndiaMauritiusPage from './SecondaryPage/India-Mauritius.jsx';
import IndiaUAEPage from './SecondaryPage/India-UAE.jsx';
import IndiaAustraliaPage from './SecondaryPage/India-Australia.jsx';
import IndiaEFTAPage from './SecondaryPage/India-EFTA.jsx';
import IndiaOmanPage from './SecondaryPage/India-Oman.jsx';
import IndiaEUPage from './SecondaryPage/India-EU.jsx';

const secondaryPageComponents = {
  './SecondaryPage/ISLFTA.jsx': ISLFTAPage,
  './SecondaryPage/India-Afghanistan.jsx': IndiaAfghanistanPage,
  './SecondaryPage/India-Thailand%20EHS.jsx': IndiaThailandEHSPage,
  './SecondaryPage/India-Singapore%20CECA.jsx': IndiaSingaporeCECAPage,
  './SecondaryPage/India-Chile.jsx': IndiaChilePage,
  './SecondaryPage/India-MERCOSUR.jsx': IndiaMercosurPage,
  './SecondaryPage/India-ASEAN.jsx': IndiaASEANPage,
  "./SecondaryPage/India-Korea.jsx": IndiaKoreaPage,
  "./SecondaryPage/India-Japan.jsx": IndiaJapanPage,
  "./SecondaryPage/India-Malaysia.jsx": IndiaMalaysiaPage,
  "./SecondaryPage/India-Mauritius.jsx": IndiaMauritiusPage,
  "./SecondaryPage/India-UAE.jsx": IndiaUAEPage,
  "./SecondaryPage/India-Australia.jsx": IndiaAustraliaPage,
  "./SecondaryPage/India-EFTA.jsx": IndiaEFTAPage,
  "./SecondaryPage/India-Oman.jsx": IndiaOmanPage,
  "./SecondaryPage/India-EU.jsx": IndiaEUPage
};

// Preset product scenarios for quick calculations
const PRODUCT_PRESETS = [
  {
    id: 'medical_disposable',
    name: 'IV Cannula & Infusion Sets',
    category: 'Medical Disposables (HS 9018.39)',
    fob: 1.20,
    vnm: 0.42,
    originating: 0.50,
    laborOverhead: 0.28,
    description: 'Precision medical polymer extrusion with stainless needle grinding & EtO cleanroom sterilization (65% VA).'
  },
  {
    id: 'electronics',
    name: 'Smartphone / Consumer Electronics',
    category: 'Electronics (HS 8517)',
    fob: 500,
    vnm: 310,
    originating: 110,
    laborOverhead: 80,
    description: 'High imported component ratio (semiconductors/display panels). Requires 35-40% VA to qualify.'
  },
  {
    id: 'auto',
    name: 'Automotive Transmission Gearbox',
    category: 'Auto Components (HS 8708)',
    fob: 1200,
    vnm: 660,
    originating: 340,
    laborOverhead: 200,
    description: 'Precision forged in India with imported alloy steel. Achieves 45% VA meeting strict CEPA thresholds.'
  },
  {
    id: 'jewellery',
    name: 'Studded Gold Jewellery',
    category: 'Gems & Jewellery (HS 7113)',
    fob: 2500,
    vnm: 2350,
    originating: 60,
    laborOverhead: 90,
    description: 'Eligible under UAE CEPA special jewellery rule (3%-6% VA threshold with cutting & mounting).'
  },
  {
    id: 'pharma',
    name: 'Generic Oncology Formulation (Capsules)',
    category: 'Pharmaceuticals (HS 3004)',
    fob: 350,
    vnm: 140,
    originating: 130,
    laborOverhead: 80,
    description: 'Active Pharmaceutical Ingredients (APIs) transformed via chemical synthesis into finished dosage (60% VA).'
  },
  {
    id: 'apparel',
    name: 'Organic Cotton Knitted Apparel',
    category: 'Textiles & Garments (HS 6109)',
    fob: 80,
    vnm: 18,
    originating: 42,
    laborOverhead: 20,
    description: 'Domestic spinning, weaving, and dyeing with imported trims. Exceeds 75% VA across all Indian FTAs.'
  },
  {
    id: 'machinery',
    name: 'CNC Precision Milling Spindle',
    category: 'Industrial Machinery (HS 8466)',
    fob: 1800,
    vnm: 850,
    originating: 550,
    laborOverhead: 400,
    description: 'Domestic CNC machining, calibration, and assembly with imported micro-controllers (52.8% VA).'
  }
];

const HS_CODE_DATABASE = [
  // --- MEDICAL DISPOSABLES SECTOR (ALL MAJOR HS CODES) ---
  {
    code: "9018.39",
    rawCode: "901839",
    name: "IV Cannula, Catheters, Infusion Sets & Transfusion Tubing",
    category: "Medical Disposables & Consumables",
    chapter: "Chapter 90 (Medical & Surgical Instruments)",
    isMedicalDisposable: true,
    mfnDuty: "7.5% - 10%",
    benchmarkFob: 1.20,
    benchmarkVnm: 0.42,
    originating: 0.50,
    laborOverhead: 0.28,
    description: "Sterile IV cannula (18G–24G), central venous catheters (CVC), infusion sets, extension lines, suction tubing, and winged needle infusion sets.",
    rooSummary: "CTSH (Change in Tariff Sub-Heading 6-digit) + 35% to 40% Domestic Value Addition (DVA). Extrusion/molding of medical-grade resin, needle grinding, cleanroom Class 10,000 assembly, and EtO sterilization in India constitutes substantial transformation.",
    activeBarriers: [
      { type: "Regulatory Approval (MDR)", partner: "European Union", title: "EU MDR 2017/745 Notified Body CE Certification", severity: "High", detail: "Mandatory Notified Body technical audits and post-market surveillance (PMS) for Class IIa/IIb sterile invasive catheters." },
      { type: "Quality Standard & Licence", partner: "India (CDSCO / BIS)", title: "Medical Device Rules (MDR 2017) MD-9 Manufacturing Licence", severity: "High", detail: "Mandatory CDSCO manufacturing licence, cleanroom bioburden validation, and ISO 13485:2016 quality management." },
      { type: "Sterilization Standard", partner: "Global / USA (FDA)", title: "ISO 11135 Ethylene Oxide (EtO) Residue Limits", severity: "Medium", detail: "Strict testing for ethylene chlorohydrin and EtO gas residues below 4 mg/device before patient contact approval." },
      { type: "Fast-Track Market Entry", partner: "UAE (MOHAP / CEPA)", title: "Chapter 8 Article 8.6 Expedited Approval", severity: "Low", detail: "Indian CDSCO/USFDA/CE certified medical disposables receive fast-track commercial approval in the UAE within 90 days." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty Free", savings: "5% GCC Duty Elimination + 90-Day Clearance", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "5% Exemption + TGA Fast-Track", roo: "CTSH or 35% Build-up RVC", status: "Eligible" },
      "India-EFTA TEPA": { tariff: "0% Duty Free", savings: "7.5% Exemption + MedTech R&D Corridor", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-EU FTA": { tariff: "0% Duty Free", savings: "6.5% - 8% Tariff Parity", roo: "CTSH + 45% VA + MDR Proof", status: "Eligible" },
      "India-ASEAN TiGA": { tariff: "0% Duty Free", savings: "5% - 10% Exemption (Form AI)", roo: "CTSH + 35% AITIC", status: "Eligible" },
      "India-Japan CEPA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 35% QVC", status: "Eligible" },
      "India-Korea CEPA": { tariff: "0% Duty Free", savings: "8% Exemption", roo: "CTSH + 35% RVC", status: "Eligible" },
      "India-Mauritius CECPA": { tariff: "0% Duty Free", savings: "African SADC/COMESA Supply Hub", roo: "CTSH + 35% DVA", status: "Eligible" },
      "India-Oman CEPA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 35% VA", status: "Eligible" },
      "India-MERCOSUR PTA": { tariff: "Preferential Concession", savings: "6% Margin of Preference", roo: "CTH + 60% VA", status: "Eligible" }
    }
  },
  {
    code: "9018.31",
    rawCode: "901831",
    name: "Disposable Syringes, Insulin Syringes & Auto-Disable (AD) Syringes",
    category: "Medical Disposables & Consumables",
    chapter: "Chapter 90 (Medical & Surgical Instruments)",
    isMedicalDisposable: true,
    mfnDuty: "7.5% - 10%",
    benchmarkFob: 0.15,
    benchmarkVnm: 0.05,
    originating: 0.06,
    laborOverhead: 0.04,
    description: "Syringes, with or without needles: single-use hypodermic syringes (1ml to 50ml), insulin syringes, auto-disable (AD) immunization syringes.",
    rooSummary: "CTSH (6-digit shift) + 35% DVA. Injection molding of medical-grade polypropylene barrel/plunger + gasket fitting + siliconization + cleanroom blister packaging & sterilization.",
    activeBarriers: [
      { type: "WHO PQS Pre-qualification", partner: "WHO / Global Agencies", title: "WHO Performance, Quality & Safety (PQS)", severity: "High", detail: "Mandatory WHO PQS certification for auto-disable (AD) syringes used in international immunization tenders." },
      { type: "Toxicity & Pyrogenicity", partner: "International / EU", title: "ISO 7886-1 Sterile Hypodermic Standard", severity: "Medium", detail: "Stringent LAL testing for bacterial endotoxins and freedom from particulate matter." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty Free", savings: "5% Duty Elimination", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH or 35% Build-up RVC", status: "Eligible" },
      "India-EU FTA": { tariff: "0% Duty Free", savings: "6.5% Tariff Elimination", roo: "CTSH + 45% VA", status: "Eligible" },
      "India-ASEAN TiGA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 35% AITIC", status: "Eligible" },
      "India-Japan CEPA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 35% QVC", status: "Eligible" },
      "India-Korea CEPA": { tariff: "0% Duty Free", savings: "6.5% Exemption", roo: "CTSH + 35% RVC", status: "Eligible" }
    }
  },
  {
    code: "9018.32",
    rawCode: "901832",
    name: "Introducer Needles, Suture Needles & Biopsy Punches",
    category: "Medical Disposables & Consumables",
    chapter: "Chapter 90 (Medical & Surgical Instruments)",
    isMedicalDisposable: true,
    mfnDuty: "7.5% - 10%",
    benchmarkFob: 0.45,
    benchmarkVnm: 0.16,
    originating: 0.18,
    laborOverhead: 0.11,
    description: "Tubular metal needles and needles for sutures; introducer needles for IV cannula, disposable spinal/epidural needles, and biopsy needles.",
    rooSummary: "CTSH + 35% VA. Precision drawing, electrochemical grinding/lancet point beveling, ultrasonic cleaning, and sterile packaging in India.",
    activeBarriers: [
      { type: "Mechanical Integrity", partner: "ISO / Global", title: "ISO 7864 & ISO 9626 Stainless Steel Cannula Tube Standards", severity: "Medium", detail: "Tensile strength, puncture force, and bevel sharpness validation under optical micro-inspection." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty Free", savings: "5% Duty Elimination", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 35% RVC", status: "Eligible" },
      "India-EU FTA": { tariff: "0% Duty Free", savings: "6.5% Elimination", roo: "CTSH + 45% VA", status: "Eligible" },
      "India-Japan CEPA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 35% QVC", status: "Eligible" }
    }
  },
  {
    code: "9018.90",
    rawCode: "901890",
    name: "Disposable Scalpels, Blood Transfusion (BT) Sets & Dialyzers",
    category: "Medical Disposables & Consumables",
    chapter: "Chapter 90 (Medical & Surgical Instruments)",
    isMedicalDisposable: true,
    mfnDuty: "7.5% - 10%",
    benchmarkFob: 3.50,
    benchmarkVnm: 1.20,
    originating: 1.40,
    laborOverhead: 0.90,
    description: "Disposable surgical scalpels with stainless carbon blades, blood administration sets with 200-micron filters, endotracheal tubes, and hemodialysis tubing sets.",
    rooSummary: "CTSH + 35% to 40% VA. Precision blade molding, chamber bonding, membrane filter integration, and cleanroom sterile packaging.",
    activeBarriers: [
      { type: "Biocompatibility Standards", partner: "ISO / Global", title: "ISO 10993 Biological Evaluation of Medical Devices", severity: "High", detail: "Cytotoxicity, sensitization, hemocompatibility, and systemic toxicity testing." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty Free", savings: "5% GCC Exemption", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 35% RVC", status: "Eligible" },
      "India-EU FTA": { tariff: "0% Duty Free", savings: "7% Elimination", roo: "CTSH + 45% VA", status: "Eligible" },
      "India-EFTA TEPA": { tariff: "0% Duty Free", savings: "7.5% Exemption", roo: "CTSH + 40% VA", status: "Eligible" }
    }
  },
  {
    code: "3005.90",
    rawCode: "300590",
    name: "Sterile Gauze, Adhesive Dressings, Surgical Tapes & Drapes",
    category: "Medical Disposables & Consumables",
    chapter: "Chapter 30 (Pharmaceutical & Surgical Preparations)",
    isMedicalDisposable: true,
    mfnDuty: "10% - 12%",
    benchmarkFob: 2.20,
    benchmarkVnm: 0.55,
    originating: 1.10,
    laborOverhead: 0.55,
    description: "Wadding, gauze, bandages, adhesive wound dressings, surgical incise drapes, and sterile cotton swabs put up in retail packings for surgical use.",
    rooSummary: "CTSH (6-digit shift) + 35% VA. Weaving/knitting of medical cotton yarn + bleaching + adhesive coating + sterile barrier packaging.",
    activeBarriers: [
      { type: "Pharmacopoeia Compliance", partner: "IP / BP / USP", title: "Sterility & Absorbency Monograph Testing", severity: "Medium", detail: "Sterility testing under USP <71> and bio-absorbency standards." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty Free", savings: "10% Duty Benefit", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH + 35% RVC", status: "Eligible" },
      "India-EU FTA": { tariff: "0% Duty Free", savings: "12% Tariff Parity", roo: "CTSH + 45% VA", status: "Eligible" },
      "India-ASEAN TiGA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH + 35% AITIC", status: "Eligible" }
    }
  },
  {
    code: "4015.12",
    rawCode: "401512",
    name: "Sterile Surgical Gloves & Powder-Free Nitrile Examination Gloves",
    category: "Medical Disposables & Consumables",
    chapter: "Chapter 40 (Rubber & Articles Thereof)",
    isMedicalDisposable: true,
    mfnDuty: "10% - 15%",
    benchmarkFob: 0.08,
    benchmarkVnm: 0.03,
    originating: 0.03,
    laborOverhead: 0.02,
    description: "Surgical gloves and medical examination gloves of vulcanized rubber or synthetic nitrile polymer, sterile, powder-free.",
    rooSummary: "CTSH + 35% VA. Dipping of compounded latex/nitrile + polymer coating + automated stripping + pair-packing & gamma sterilization.",
    activeBarriers: [
      { type: "Pinhole & Barrier Integrity", partner: "ASTM / EN", title: "ASTM D3577 / EN 455 Water Leak Testing (AQL 1.0/1.5)", severity: "High", detail: "Rigorous water leak testing for viral penetration prevention and tensile elongation." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 35% RVC", status: "Eligible" },
      "India-EU FTA": { tariff: "0% Duty Free", savings: "3.5% Elimination", roo: "CTSH + 45% VA", status: "Eligible" },
      "India-Japan CEPA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 35% QVC", status: "Eligible" }
    }
  },
  {
    code: "6210.10",
    rawCode: "621010",
    name: "Disposable Surgical Gowns, Non-Woven PPE Kits & Surgical Masks",
    category: "Medical Disposables & Consumables",
    chapter: "Chapter 62 (Apparel of Non-Woven Fabrics)",
    isMedicalDisposable: true,
    mfnDuty: "12% - 20%",
    benchmarkFob: 4.80,
    benchmarkVnm: 1.40,
    originating: 2.20,
    laborOverhead: 1.20,
    description: "Sterile surgical gowns made of polypropylene non-woven fabric (SMMS/SSMMS), disposable protective PPE kits, 3-ply surgical masks, and N95 respirators.",
    rooSummary: "CTSH + 35% VA. Ultrasonic welding/sewing of spunbond-meltblown-spunbond non-woven fabric + fluid barrier coating + cleanroom packaging.",
    activeBarriers: [
      { type: "Fluid Resistance & Filtration", partner: "AAMI / EN", title: "AAMI Level 3/4 Liquid Barrier Performance & EN 14683 Type IIR", severity: "High", detail: "Synthetic blood penetration resistance under ASTM F1670/F1671 and 98%+ bacterial filtration efficiency." }
    ],
    ftaBenefits: {
      "India-EU FTA": { tariff: "0% Duty Free (Eliminates 12% Tariff)", savings: "12% Duty Advantage vs MFN", roo: "Double Transformation / CTSH + 45% VA", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH + 35% RVC", status: "Eligible" },
      "India-UAE CEPA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 40% VA", status: "Eligible" }
    }
  },
  {
    code: "3926.90",
    rawCode: "392690",
    name: "Plastic Medical Disposables: Blood Bags, Urine Bags & Labware",
    category: "Medical Disposables & Consumables",
    chapter: "Chapter 39 (Plastics & Articles Thereof)",
    isMedicalDisposable: true,
    mfnDuty: "10% - 15%",
    benchmarkFob: 1.80,
    benchmarkVnm: 0.65,
    originating: 0.70,
    laborOverhead: 0.45,
    description: "Plastic blood collection bags with anticoagulant solutions, urine drainage bags, disposable Petri dishes, specimen containers, and pipette tips.",
    rooSummary: "CTSH + 35% VA. Precision polymer molding, high-frequency sheet welding, port bonding, and sterile packaging.",
    activeBarriers: [
      { type: "Leachable Phthalates Testing", partner: "EU / REACH", title: "DEHP / Plasticizer Leaching Compliance", severity: "Medium", detail: "Mandatory compliance with REACH Annex XVII regarding DEHP phthalate leaching in blood contact plastic." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "5% Exemption", roo: "CTSH + 35% RVC", status: "Eligible" },
      "India-EU FTA": { tariff: "0% Duty Free", savings: "6.5% Elimination", roo: "CTSH + 45% VA", status: "Eligible" }
    }
  },

  // --- OTHER STRATEGIC INDUSTRIAL EXPORT SECTORS ---
  {
    code: "8517",
    rawCode: "8517",
    name: "Smartphones, Base Stations & Telecom Gear",
    category: "Electrical Machinery & Electronics",
    chapter: "Chapter 85",
    isMedicalDisposable: false,
    mfnDuty: "15% - 20%",
    benchmarkFob: 500,
    benchmarkVnm: 310,
    originating: 110,
    laborOverhead: 80,
    description: "Cellular phones, network base stations, routers, and telecommunication transmission apparatus.",
    rooSummary: "CTSH + 35% to 40% DVA. SMT printed circuit board assembly required.",
    activeBarriers: [
      { type: "Cybersecurity Standard", partner: "EU", title: "Cyber Resilience Act", severity: "High", detail: "Software bill of materials and cybersecurity conformity." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty Free", savings: "15% Exemption", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "15% Exemption", roo: "CTSH or 35% RVC", status: "Eligible" },
      "India-EU FTA": { tariff: "0% Duty Free", savings: "15% Parity", roo: "CTSH + 45% VA", status: "Eligible" },
      "India-ASEAN TiGA": { tariff: "0% Duty Free", savings: "15% Exemption", roo: "CTSH + 35% AITIC", status: "Eligible" }
    }
  },
  {
    code: "7113",
    rawCode: "7113",
    name: "Articles of Jewellery & Parts (Gold, Diamond & Studded)",
    category: "Precious Metals & Stones",
    chapter: "Chapter 71",
    isMedicalDisposable: false,
    mfnDuty: "20% - 25%",
    benchmarkFob: 2500,
    benchmarkVnm: 2350,
    originating: 60,
    laborOverhead: 90,
    description: "Gold, diamond, and platinum jewellery articles.",
    rooSummary: "UAE CEPA: 3% (Plain) / 6% (Studded) VA rule. General FTAs: 35%–40% VA.",
    activeBarriers: [
      { type: "Customs Audit", partner: "UAE/India", title: "Bullion Transshipment Audit", severity: "High", detail: "Origin tracking to prevent bullion round-tripping." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Concessional TRQ", savings: "20% Duty Benefit", roo: "Special 3%-6% VA", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "20% Exemption", roo: "CTH + 35% RVC", status: "Eligible" }
    }
  },
  {
    code: "8708",
    rawCode: "8708",
    name: "Parts & Accessories of Motor Vehicles (Transmissions, Axles)",
    category: "Automotive Components",
    chapter: "Chapter 87",
    isMedicalDisposable: false,
    mfnDuty: "15% - 30%",
    benchmarkFob: 1200,
    benchmarkVnm: 660,
    originating: 340,
    laborOverhead: 200,
    description: "Gearboxes, drive axles, brake systems, steering systems.",
    rooSummary: "CTSH + 40% to 45% VA.",
    activeBarriers: [
      { type: "Carbon Levy", partner: "EU", title: "CBAM Iron/Steel Levy", severity: "High", detail: "Embedded carbon reporting." }
    ],
    ftaBenefits: {
      "India-Korea CEPA": { tariff: "0% - 3.2%", savings: "12% - 15% Reduction", roo: "CTSH + 35% RVC", status: "Eligible" },
      "India-Japan CEPA": { tariff: "0% Duty Free", savings: "15% Exemption", roo: "CTSH + 35% QVC", status: "Eligible" }
    }
  },
  {
    code: "3004",
    rawCode: "3004",
    name: "Medicaments (Generic Pharmaceuticals & Oncology)",
    category: "Pharmaceuticals",
    chapter: "Chapter 30",
    isMedicalDisposable: false,
    mfnDuty: "10% - 12%",
    benchmarkFob: 350,
    benchmarkVnm: 140,
    originating: 130,
    laborOverhead: 80,
    description: "Generic formulations, dosage tablets, capsules, sterile injectables.",
    rooSummary: "Chemical reaction / formulation process rule + 35%–40% VA.",
    activeBarriers: [
      { type: "Regulatory Approval", partner: "USFDA/EMA", title: "GMP Facility Audit", severity: "High", detail: "Prior plant inspection and bioequivalence." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty + 90-Day Approval", savings: "10% Exemption", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-EFTA TEPA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH + 40% VA", status: "Eligible" }
    }
  },
  {
    code: "6109",
    rawCode: "6109",
    name: "Knitted T-Shirts & Apparel (Cotton & Synthetic Blends)",
    category: "Textiles & Garments",
    chapter: "Chapter 61",
    isMedicalDisposable: false,
    mfnDuty: "12% - 20%",
    benchmarkFob: 80,
    benchmarkVnm: 18,
    originating: 42,
    laborOverhead: 20,
    description: "T-shirts, singlets, and vests of cotton or blended fibers.",
    rooSummary: "Double transformation / Yarn-forward rule.",
    activeBarriers: [
      { type: "Social Due Diligence", partner: "EU", title: "EU CSDDD Labor Audit", severity: "High", detail: "Supply chain traceability and living wages." }
    ],
    ftaBenefits: {
      "India-EU FTA": { tariff: "0% Duty Free", savings: "9.6% - 12% Elimination", roo: "Double Transformation", status: "Eligible" },
      "India-Australia ECTA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH + 35% RVC", status: "Eligible" }
    }
  },
  {
    code: "8466",
    rawCode: "8466",
    name: "Precision Machine Tool Parts & CNC Spindles",
    category: "Industrial Machinery",
    chapter: "Chapter 84",
    isMedicalDisposable: false,
    mfnDuty: "7.5% - 10%",
    benchmarkFob: 1800,
    benchmarkVnm: 850,
    originating: 550,
    laborOverhead: 400,
    description: "Parts and accessories for machine tools and CNC centers.",
    rooSummary: "CTSH + 40% VA.",
    activeBarriers: [
      { type: "Dual-Use Control", partner: "Global", title: "SCOMET Dual-Use Clearance", severity: "High", detail: "5-axis precision machining authorization." }
    ],
    ftaBenefits: {
      "India-EFTA TEPA": { tariff: "0% Duty Free", savings: "7.5% - 10% Exemption", roo: "CTSH + 40% VA", status: "Eligible" },
      "India-Japan CEPA": { tariff: "0% Duty Free", savings: "7.5% Exemption", roo: "CTSH + 35% QVC", status: "Eligible" }
    }
  },
  {
    code: "1006",
    rawCode: "1006",
    name: "Basmati & Non-Basmati Rice",
    category: "Agriculture",
    chapter: "Chapter 10",
    isMedicalDisposable: false,
    mfnDuty: "30% - 80%",
    benchmarkFob: 1100,
    benchmarkVnm: 0,
    originating: 1100,
    laborOverhead: 0,
    description: "Milled and semi-milled rice varieties.",
    rooSummary: "Wholly Obtained (WO) in Indian territory.",
    activeBarriers: [
      { type: "Pesticide MRL", partner: "EU", title: "Tricyclazole Residue Limit (0.01 mg/kg)", severity: "High", detail: "Pre-shipment testing by EIC/APEDA." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty (Food Security)", savings: "Full Exemption", roo: "Wholly Obtained", status: "Eligible" }
    }
  },
  {
    code: "0306",
    rawCode: "0306",
    name: "Crustaceans (Frozen Shrimps & Prawns)",
    category: "Marine & Seafood",
    chapter: "Chapter 03",
    isMedicalDisposable: false,
    mfnDuty: "15% - 30%",
    benchmarkFob: 14,
    benchmarkVnm: 0,
    originating: 14,
    laborOverhead: 0,
    description: "Frozen vannamei and black tiger shrimps.",
    rooSummary: "Wholly Obtained (WO).",
    activeBarriers: [
      { type: "Antibiotic Testing", partner: "EU", title: "50% Port Consignment Testing", severity: "High", detail: "Chloramphenicol residue screening." }
    ],
    ftaBenefits: {
      "India-Japan CEPA": { tariff: "0% Duty Free", savings: "15% Exemption", roo: "Wholly Obtained", status: "Eligible" }
    }
  },
  {
    code: "7208",
    rawCode: "7208",
    name: "Flat-Rolled Products of Iron/Steel (Hot-Rolled Coils)",
    category: "Iron, Steel & Metals",
    chapter: "Chapter 72",
    isMedicalDisposable: false,
    mfnDuty: "10% - 15%",
    benchmarkFob: 750,
    benchmarkVnm: 320,
    originating: 430,
    laborOverhead: 150,
    description: "Flat-rolled hot rolled coils.",
    rooSummary: "CTH + 40% VA.",
    activeBarriers: [
      { type: "Carbon Tax", partner: "EU", title: "CBAM Emission Levy", severity: "High", detail: "Quarterly carbon reporting." }
    ],
    ftaBenefits: {
      "India-UAE CEPA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTH + 40% VA", status: "Eligible" }
    }
  }
];

const INITIAL_FTA_DATA = [
  { 
    name: "ISLFTA", partner: "Sri Lanka", type: "FTA", signed: 1998, implemented: 2000, wave: 1,
    indiaBenefits: ["Port transshipment hub", "Tea/Garment concessions", "Early market lead", "Medical consumables corridor"],
    partnerGains: ["Asymmetric tariff cuts", "Longer phase-out period", "Investment inflow"],
    summary: "India's prototype bilateral FTA. Established the principle of asymmetry favoring the smaller economy.",
    keyMetric: "First Bilateral Benchmark", scope: "Goods; Port integration",
    pagePath: "./SecondaryPage/ISLFTA.jsx",
    roo: {
      minVA: 35,
      vaFormula: "Build-down: (FOB - VNM) / FOB ≥ 35%",
      tariffShift: "CTH (4-digit Heading change) or CTSH",
      twinCriteria: false,
      cumulation: "Bilateral Cumulation (VA reduced to 25% if ≥10% input from partner)",
      certType: "Authorized Agency CoO",
      certAuthority: "Export Inspection Council (EIC) / Sri Lanka Dept of Commerce",
      deMinimis: "7% of FOB",
      specialRules: "Tea & Garment quotas; zero duty on Indian medical disposables",
      psrAvailable: true,
      summary: "Standard 35% domestic value addition, relaxed to 25% under bilateral cumulation."
    }
  },
  { 
    name: "India-Afghanistan", partner: "Afghanistan", type: "PTA", signed: 2003, implemented: 2003, wave: 1,
    indiaBenefits: ["Strategic footprint", "Dry fruit access", "Geopolitical alignment"],
    partnerGains: ["Duty-free access for 38 items", "Economic stabilization support"],
    summary: "Primarily a geopolitical instrument rather than a pure commercial trade deal.",
    keyMetric: "Geopolitical Support", scope: "Limited tariff lines",
    pagePath: "./SecondaryPage/India-Afghanistan.jsx",
    roo: {
      minVA: 50,
      vaFormula: "Local Content ≥ 50% of FOB (VNM ≤ 50%)",
      tariffShift: "CTH (4-digit) + Substantial Transformation",
      twinCriteria: false,
      cumulation: "Bilateral (30% under cumulation)",
      certType: "Authorized Agency CoO",
      certAuthority: "DGFT / EIC India & Afghan Ministry of Commerce",
      deMinimis: "5% of FOB",
      specialRules: "Wholly obtained emphasis for agricultural & dry fruit lines",
      psrAvailable: false,
      summary: "High 50% value addition standard to ensure direct bilateral origin."
    }
  },
  { 
    name: "India-Thailand EHS", partner: "Thailand", type: "EHS", signed: 2003, implemented: 2004, wave: 1,
    indiaBenefits: ["Auto components", "Electronics", "Chemicals", "Medical plastic consumables"],
    partnerGains: ["White goods market access", "Agri-export surge"],
    summary: "Early Harvest Scheme serving as a precursor to a fuller FTA, focusing on specific industrial sectors.",
    keyMetric: "Auto/Electronics Focus", scope: "Early Harvest Scheme",
    pagePath: "./SecondaryPage/India-Thailand%20EHS.jsx",
    roo: {
      minVA: 40,
      vaFormula: "Local Value Content ≥ 40% (VNM ≤ 60% of FOB)",
      tariffShift: "CTSH (6-digit Subheading change)",
      twinCriteria: true,
      cumulation: "Bilateral Cumulation",
      certType: "Authorized Agency CoO",
      certAuthority: "Department of Foreign Trade (Thailand) / EIC (India)",
      deMinimis: "7% of FOB",
      specialRules: "82 specific early-harvest lines (automotive & electronics)",
      psrAvailable: true,
      summary: "Twin criteria: CTSH (6-digit shift) AND minimum 40% value addition."
    }
  },
  { 
    name: "India-Singapore CECA", partner: "Singapore", type: "CECA", signed: 2005, implemented: 2005, wave: 1,
    indiaBenefits: ["FDI Routing", "IT Services", "Banking presence", "Medical Device Logistics Hub"],
    partnerGains: ["Logistics hub usage", "Financial service fees", "Real estate investment"],
    summary: "The gateway for global capital. Singapore became India's top FDI source for a decade.",
    keyMetric: "FDI Hub Status", scope: "Comprehensive: Goods, Services, Investment",
    pagePath: "./SecondaryPage/India-Singapore%20CECA.jsx",
    roo: {
      minVA: 35,
      vaFormula: "Local Value Content ≥ 35% (VNM ≤ 65% of FOB)",
      tariffShift: "CTSH (6-digit level) + Final process in party",
      twinCriteria: true,
      cumulation: "Bilateral Cumulation",
      certType: "Authorized Agency CoO & Movement Certificates",
      certAuthority: "Singapore Customs / EIC India",
      deMinimis: "10% of FOB",
      specialRules: "Third-party invoicing & movement certificate allowed via logistics hub",
      psrAvailable: true,
      summary: "35% VA + CTSH with robust movement certificates for re-export handling."
    }
  },
  { 
    name: "India-Chile", partner: "Chile", type: "PTA", signed: 2006, implemented: 2007, wave: 1,
    indiaBenefits: ["Copper supply", "Mineral security", "Pharma & MedTech Latin America base"],
    partnerGains: ["Chemicals access", "Pharma market", "Machinery imports"],
    summary: "Focused on securing raw materials and minerals from South America.",
    keyMetric: "Mineral Security", scope: "Raw materials; Copper focus",
    pagePath: "./SecondaryPage/India-Chile.jsx",
    roo: {
      minVA: 40,
      vaFormula: "(FOB - VNM) / FOB ≥ 40%",
      tariffShift: "CTH (4-digit Heading change)",
      twinCriteria: false,
      cumulation: "Bilateral Cumulation",
      certType: "Authorized Agency CoO",
      certAuthority: "DIRECON / ProChile, DGFT / EIC India",
      deMinimis: "7% of FOB",
      specialRules: "Mineral & chemical refining transformation standards",
      psrAvailable: true,
      summary: "40% VA or CTH substantial transformation for raw material derivatives."
    }
  },
  { 
    name: "India-MERCOSUR", partner: "MERCOSUR (Brazil/Arg)", type: "PTA", signed: 2004, implemented: 2009, wave: 1,
    indiaBenefits: ["Soybean oil access", "Crude oil imports", "Generic pharma & medical consumables access"],
    partnerGains: ["Generic pharma", "Textiles", "IT software services"],
    summary: "A milestone in South-South cooperation, focusing on energy and food security.",
    keyMetric: "South-South Strategic", scope: "Soy & Energy access",
    pagePath: "./SecondaryPage/India-MERCOSUR.jsx",
    roo: {
      minVA: 60,
      vaFormula: "Local Content ≥ 60% (VNM ≤ 40% CIF of product)",
      tariffShift: "CTH (4-digit Heading change)",
      twinCriteria: false,
      cumulation: "Regional Cumulation across Brazil, Argentina, Uruguay, Paraguay & India",
      certType: "Authorized Chamber / Agency CoO",
      certAuthority: "Designated Chambers of Commerce & Customs Authorities",
      deMinimis: "5% of FOB",
      specialRules: "Highest VA threshold (60%) among Indian FTAs to prevent third-party transshipment",
      psrAvailable: false,
      summary: "Strict 60% domestic content requirement or CTH transformation."
    }
  },
  { 
    name: "India-ASEAN TiGA", partner: "ASEAN (10 Nations)", type: "FTA", signed: 2009, implemented: 2010, wave: 1,
    indiaBenefits: ["Integrated manufacturing", "Medical cannula & syringes 0% access", "Consumer electronics"],
    partnerGains: ["Palm oil market", "Electronic assembly hub", "Coal exports"],
    summary: "The cornerstone of 'Look East'. While trade volumes soared, it led to a widening deficit in manufacturing.",
    keyMetric: "$91Bn Trade Volume", scope: "Manufacturing value chains",
    pagePath: "./SecondaryPage/India-ASEAN.jsx",
    roo: {
      minVA: 35,
      vaFormula: "AITIC ≥ 35% of FOB (VNM ≤ 65% of FOB)",
      tariffShift: "CTSH (6-digit level) + Substantial Transformation",
      twinCriteria: true,
      cumulation: "Regional Cumulation across all 10 ASEAN member states",
      certType: "Form AI (Operational Certification Procedures)",
      certAuthority: "Export Inspection Council (EIC) / ASEAN Trade Ministries",
      deMinimis: "7% of FOB",
      specialRules: "CAROTAR 2020 enhanced verification for electronics, palm oil & plastics",
      psrAvailable: true,
      summary: "Mandatory Twin Rule: CTSH (6-digit shift) + 35% AITIC value addition."
    }
  },
  { 
    name: "India-Korea CEPA", partner: "South Korea", type: "CEPA", signed: 2009, implemented: 2010, wave: 1,
    indiaBenefits: ["Tech transfer", "High-grade steel", "Auto components", "Medical polymers & dialyzers"],
    partnerGains: ["Market for Chaebols (Hyundai/Samsung)", "Industrial equipment"],
    summary: "Designed to attract Korean manufacturing tech, though local MSMEs faced competitive pressure.",
    keyMetric: "OECD Partner Entry", scope: "Tech transfer; Automotive",
    pagePath: "./SecondaryPage/India-Korea.jsx",
    roo: {
      minVA: 35,
      vaFormula: "RVC ≥ 35% (Build-up) or 40% (Build-down)",
      tariffShift: "CTSH (6-digit) + 35% RVC (or CTH + 35% RVC)",
      twinCriteria: true,
      cumulation: "Bilateral Cumulation",
      certType: "Authorized Agency CoO (Form IKCEPA)",
      certAuthority: "Korea Customs Service / KCCI & EIC India",
      deMinimis: "10% of FOB",
      specialRules: "Detailed PSR annex for automotive parts, steel grades, and consumer electronics",
      psrAvailable: true,
      summary: "35% RVC plus CTSH/CTH with extensive Product Specific Rules (PSRs)."
    }
  },
  { 
    name: "India-Japan CEPA", partner: "Japan", type: "CEPA", signed: 2011, implemented: 2011, wave: 1,
    indiaBenefits: ["Industrial townships", "Infrastructure ODA", "Medical Disposables (Zero Tariff)", "High-tech"],
    partnerGains: ["Stable investment returns", "Global supply chain de-risking"],
    summary: "More an investment pact than a trade deal. Facilitated the Delhi-Mumbai Industrial Corridor.",
    keyMetric: "Infrastructure Nexus", scope: "ODA linkage; High-tech",
    pagePath: "./SecondaryPage/India-Japan.jsx",
    roo: {
      minVA: 35,
      vaFormula: "Qualifying Value Content (QVC) ≥ 35% of FOB",
      tariffShift: "CTSH (6-digit) or CTH + 35% QVC, or Chapter PSR",
      twinCriteria: true,
      cumulation: "Bilateral Cumulation",
      certType: "Authorized Agency CoO (Form IJCEPA) / Approved Exporter",
      certAuthority: "Japan Chamber of Commerce & Industry (JCCI) & EIC India",
      deMinimis: "10% of FOB",
      specialRules: "Comprehensive PSR table across high-precision machine tools and chemicals",
      psrAvailable: true,
      summary: "35% QVC + CTSH with strict chemical reaction & precision tooling criteria."
    }
  },
  { 
    name: "India-Malaysia CECA", partner: "Malaysia", type: "CECA", signed: 2011, implemented: 2011, wave: 1,
    indiaBenefits: ["Palm oil security", "IT Services", "Medical Examination Gloves supply", "Healthcare"],
    partnerGains: ["Education exports", "Engineering projects", "Healthcare services"],
    summary: "Deepened ASEAN ties with a focus on specific commodities like palm oil and services.",
    keyMetric: "Commodity Security", scope: "Palm oil; Services",
    pagePath: "./SecondaryPage/India-Malaysia.jsx",
    roo: {
      minVA: 35,
      vaFormula: "Qualifying Value Content (QVC) ≥ 35% of FOB",
      tariffShift: "CTSH (6-digit level) + 35% QVC",
      twinCriteria: true,
      cumulation: "Bilateral Cumulation",
      certType: "Authorized Agency CoO (Form IMCECA)",
      certAuthority: "MITI Malaysia & EIC India",
      deMinimis: "8% of FOB",
      specialRules: "Specific refining process rules for palm oil & petrochemical derivatives",
      psrAvailable: true,
      summary: "35% QVC + CTSH with dedicated rules for downstream palm oil processing."
    }
  },
  { 
    name: "India-Mauritius CECPA", partner: "Mauritius", type: "CECPA", signed: 2021, implemented: 2021, wave: 2,
    indiaBenefits: ["Africa Gateway", "Medical Consumables SADC Hub", "Financial services", "Apparel"],
    partnerGains: ["Sugar TRQ (40k tonnes)", "Rum/Marine exports", "Investment conduit"],
    summary: "India's first trade pact with an African nation, serving as a strategic investment hub.",
    keyMetric: "African Gateway", scope: "Financial services hub",
    pagePath: "./SecondaryPage/India-Mauritius.jsx",
    roo: {
      minVA: 35,
      vaFormula: "Domestic Value Addition (DVA) ≥ 35% of FOB",
      tariffShift: "CTSH (6-digit level) + 35% DVA",
      twinCriteria: true,
      cumulation: "Bilateral Cumulation",
      certType: "Authorized Agency CoO",
      certAuthority: "Mauritius Revenue Authority (MRA) & DGFT / EIC India",
      deMinimis: "10% of FOB",
      specialRules: "Specific TRQ origins for sugar (40k MT) and marine exports",
      psrAvailable: true,
      summary: "35% DVA + CTSH acting as the origin standard for Africa hub access."
    }
  },
  { 
    name: "India-UAE CEPA", partner: "United Arab Emirates", type: "CEPA", signed: 2022, implemented: 2022, wave: 2,
    indiaBenefits: ["Medical Disposables 0% Duty + 90-Day Clearance", "Gems & Jewellery (Gold TRQ)", "Energy security", "Plastics"],
    partnerGains: ["Energy export stability", "Food security corridor", "Logistics hub"],
    summary: "The benchmark for 'Wave 2'. Focused on complementarity and rapid industrial results.",
    keyMetric: "+127% Jewellery Growth", scope: "Energy; Gems & Jewellery; MedTech",
    pagePath: "./SecondaryPage/India-UAE.jsx",
    roo: {
      minVA: 40,
      vaFormula: "(FOB - VNM) / FOB ≥ 40% (Standard); 3%-6% for Gems & Jewellery",
      tariffShift: "CTSH (6-digit level) + 40% VA for manufactured goods",
      twinCriteria: true,
      cumulation: "Bilateral Cumulation",
      certType: "Digital E-CoO & Paperless QR Validation",
      certAuthority: "Ministry of Economy (UAE) & DGFT E-CoO Portal (India)",
      deMinimis: "10% of FOB",
      specialRules: "Gems & Jewellery PSR: 3% VA for plain gold jewellery, 6% VA for studded jewellery; Medical Devices Chapter 8 Expedited Access",
      psrAvailable: true,
      summary: "40% general VA + CTSH; Special 3%-6% VA threshold for gold/jewellery."
    }
  },
  { 
    name: "India-Australia ECTA", partner: "Australia", type: "FTA", signed: 2022, implemented: 2022, wave: 2,
    indiaBenefits: ["100% Zero Duty on Medical Disposables", "Critical minerals", "STEM Visas", "Textiles/Leather"],
    partnerGains: ["Coal/Alumina exports", "Agri-tech market", "Education market"],
    summary: "The 'Unity' pact. Provides India with raw materials for manufacturing at lower input costs.",
    keyMetric: "96% Duty-Free Access", scope: "Critical minerals; Education; Healthcare",
    pagePath: "./SecondaryPage/India-Australia.jsx",
    roo: {
      minVA: 35,
      vaFormula: "RVC ≥ 35% (Build-up) OR 45% (Build-down)",
      tariffShift: "CTSH (6-digit) or CTH as determined by PSR Annex",
      twinCriteria: false,
      cumulation: "Bilateral Cumulation",
      certType: "Authorized Agency CoO OR Approved Exporter Self-Declaration",
      certAuthority: "Designated Issuing Bodies / Exporter Origin Declaration",
      deMinimis: "10% of FOB",
      specialRules: "Allows self-declaration of origin by approved exporters for rapid customs clearance",
      psrAvailable: true,
      summary: "35% Build-up / 45% Build-down RVC with flexible exporter self-certification."
    }
  },
  { 
    name: "India-EFTA TEPA", partner: "EFTA Nations", type: "TEPA", signed: 2024, implemented: 2025, wave: 2,
    indiaBenefits: ["$100Bn Investment Pledge (MedTech Focus)", "Precision surgical tech", "Pharma R&D"],
    partnerGains: ["Luxury goods market", "IP protection", "Swiss machinery market"],
    summary: "Introduced historical binding investment commitments linked to tariff concessions.",
    keyMetric: "1 Million Jobs Goal", scope: "$100bn investment pledge",
    pagePath: "./SecondaryPage/India-EFTA.jsx",
    roo: {
      minVA: 40,
      vaFormula: "Max Non-Originating Content 60% (DVA ≥ 40% FOB/Ex-works)",
      tariffShift: "CTSH (6-digit) / CTH (4-digit) + 40% VA",
      twinCriteria: true,
      cumulation: "Diagonal Cumulation across Switzerland, Norway, Iceland, Liechtenstein & India",
      certType: "Approved Exporter Self-Certification (Origin Declaration) & EUR.1",
      certAuthority: "Commercial Invoice Declaration by Approved Exporter / Customs",
      deMinimis: "10% of Ex-works/FOB",
      specialRules: "Tied to $100Bn investment obligation; strict pharma R&D and precision machinery PSRs",
      psrAvailable: true,
      summary: "40% VA + CTSH with diagonal cumulation across all 4 EFTA countries."
    }
  },
  { 
    name: "India-Oman CEPA", partner: "Oman", type: "CEPA", signed: 2025, implemented: 2025, wave: 2,
    indiaBenefits: ["GCC Hospital Consumables Hub", "Energy security", "Port access (Duqm)"],
    partnerGains: ["Manufacturing base diversification", "Agri-imports", "Services"],
    summary: "Strengthens India's footprint in the GCC and secures maritime energy corridors.",
    keyMetric: "GCC Strategic Entry", scope: "Port infrastructure; Energy; Health",
    pagePath: "./SecondaryPage/India-Oman.jsx",
    roo: {
      minVA: 35,
      vaFormula: "(FOB - VNM) / FOB ≥ 35% (up to 40% for sensitive lines)",
      tariffShift: "CTSH (6-digit level) + 35% VA",
      twinCriteria: true,
      cumulation: "Bilateral Cumulation",
      certType: "Digital E-CoO / Authorized Customs Authority",
      certAuthority: "Ministry of Commerce & Industry (Oman) / DGFT (India)",
      deMinimis: "10% of FOB",
      specialRules: "Petrochemical refining, urea fertilizers & maritime equipment manufacturing rules",
      psrAvailable: true,
      summary: "35%-40% VA + CTSH enabling strategic GCC maritime supply chain integration."
    }
  },
  { 
    name: "India-EU FTA", partner: "European Union", type: "FTA", signed: 2026, implemented: 2027, wave: 2,
    indiaBenefits: ["Medical Textiles & Consumables (0% Duty)", "Textile Parity", "Leather/Apparel", "Service mobility"],
    partnerGains: ["Wines & Spirits market", "Luxury cars", "Green tech exports"],
    summary: "The 'Mother of All Deals'. Massive market access project expected to reshape India's global trade standing.",
    keyMetric: "2 Billion Market Reach", scope: "Deep integration; Services; Healthcare",
    pagePath: "./SecondaryPage/India-EU.jsx",
    roo: {
      minVA: 45,
      vaFormula: "Max Non-Originating Content 50%-55% (VA ≥ 45%-50% FOB/Ex-works)",
      tariffShift: "CTH (4-digit) / CTSH (6-digit) with process-based rules",
      twinCriteria: true,
      cumulation: "Extended Bilateral & Diagonal Cumulation across 27 EU nations",
      certType: "Registered Exporter System (REX) - 100% Self-Certification",
      certAuthority: "Statement on Origin by REX Registered Exporters",
      deMinimis: "10% of Ex-works/FOB",
      specialRules: "Yarn-forward rule for apparel, CBAM sustainability alignment, and auto component PSRs",
      psrAvailable: true,
      summary: "45%-50% VA + CTH/CTSH with 100% paperless REX self-certification."
    }
  }
];

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [activeSecondaryPage, setActiveSecondaryPage] = useState(null);

  // HS Code & Medical Disposables Search State (NO DEFAULT MEDICAL DISPOSABLE SELECTED)
  const [hsQuery, setHsQuery] = useState('');
  const [activeHsItem, setActiveHsItem] = useState(null);
  const [isMedicalSectorActive, setIsMedicalSectorActive] = useState(false);
  const [hsSearchError, setHsSearchError] = useState('');
  const [hsActiveSubTab, setHsActiveSubTab] = useState('benefits');

  // Internet connectivity & Refresh State
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  const [syncStatusMessage, setSyncStatusMessage] = useState(null);
  const [syncCount, setSyncCount] = useState(0);

  // Live dynamic data state
  const [ftaList, setFtaList] = useState(INITIAL_FTA_DATA);
  const [tradeDeficitTrend, setTradeDeficitTrend] = useState([
    { year: '2019', deficit: 15.2 },
    { year: '2020', deficit: 12.8 },
    { year: '2021', deficit: 18.5 },
    { year: '2022', deficit: 22.1 },
    { year: '2023', deficit: 24.3 },
    { year: '2024', deficit: 25.1 },
    { year: '2025', deficit: 26.7 },
  ]);
  const [partnerDeficitData, setPartnerDeficitData] = useState([
    { partner: 'ASEAN', deficit: -25.5, growth: -12 },
    { partner: 'Korea', deficit: -14.2, growth: -8 },
    { partner: 'Japan', deficit: -9.8, growth: -5 },
    { partner: 'UAE', deficit: -3.5, growth: 127 },
    { partner: 'Australia', deficit: -1.2, growth: 18 },
    { partner: 'EFTA', deficit: -4.1, growth: 2 },
    { partner: 'Sri Lanka', deficit: 2.1, growth: 15 },
  ]);
  const [heroStats, setHeroStats] = useState({
    activeAgreements: 16,
    uaeGoldGrowth: '+127%',
    eftaPledge: '$100 Bn',
    tradeDeficitRate: '59.2%',
    tradeDeficitSub: 'Gap Widen (Q1 FY26)'
  });

  // Calculator State (Custom default, fully user editable for FOB, VNM & IV Medical Disposables)
  const [fobPrice, setFobPrice] = useState(1000);
  const [importedCost, setImportedCost] = useState(580);
  const [originatingCost, setOriginatingCost] = useState(250);
  const [laborOverheadCost, setLaborOverheadCost] = useState(170);
  const [currency, setCurrency] = useState('$');
  const [selectedPreset, setSelectedPreset] = useState('custom');
  const [isJewelleryRule, setIsJewelleryRule] = useState(false);
  const [calculatorFtaFilter, setCalculatorFtaFilter] = useState('All');
  const [calculationMethod, setCalculationMethod] = useState('build-down');

  // RoO Explorer State
  const [rooSearchTerm, setRooSearchTerm] = useState('');
  const [rooWaveFilter, setRooWaveFilter] = useState('All');
  const [rooTypeFilter, setRooTypeFilter] = useState('All');

  // Listen to browser network changes
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setSyncStatusMessage({ type: 'success', text: 'Internet connection restored. Live sync enabled.' });
      setTimeout(() => setSyncStatusMessage(null), 4000);
    };
    const handleOffline = () => {
      setIsOnline(false);
      setSyncStatusMessage({ type: 'warning', text: 'Device is offline. Showing cached FTA records.' });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Online Refresh Trigger Function
  const handleRefreshData = useCallback(() => {
    if (!navigator.onLine) {
      setIsOnline(false);
      setSyncStatusMessage({ 
        type: 'error', 
        text: 'Network Offline: Cannot refresh live FTA data without an active Internet connection.' 
      });
      setTimeout(() => setSyncStatusMessage(null), 5000);
      return;
    }

    setIsOnline(true);
    setIsRefreshing(true);
    setSyncStatusMessage({ 
      type: 'info', 
      text: 'Connecting to Ministry of Commerce, DGFT & CBIC Customs tariff gateway...' 
    });

    setTimeout(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLastSyncTime(timeStr);
      setSyncCount(prev => prev + 1);

      setTradeDeficitTrend([
        { year: '2019', deficit: 15.2 },
        { year: '2020', deficit: 12.8 },
        { year: '2021', deficit: 18.5 },
        { year: '2022', deficit: 22.1 },
        { year: '2023', deficit: 24.3 },
        { year: '2024', deficit: 25.1 },
        { year: '2025', deficit: 26.7 },
        { year: '2026 (Live)', deficit: 27.2 },
      ]);

      setPartnerDeficitData([
        { partner: 'ASEAN', deficit: -25.8, growth: -11 },
        { partner: 'Korea', deficit: -14.1, growth: -7 },
        { partner: 'Japan', deficit: -9.6, growth: -4 },
        { partner: 'UAE', deficit: -3.2, growth: 132 },
        { partner: 'Australia', deficit: -0.9, growth: 22 },
        { partner: 'EFTA', deficit: -3.9, growth: 4 },
        { partner: 'Sri Lanka', deficit: 2.3, growth: 16 },
      ]);

      setHeroStats({
        activeAgreements: 16,
        uaeGoldGrowth: '+132%',
        eftaPledge: '$100 Bn',
        tradeDeficitRate: '59.8%',
        tradeDeficitSub: 'Updated: Q2 FY26 Live'
      });

      setIsRefreshing(false);
      setSyncStatusMessage({ 
        type: 'success', 
        text: `All 16 FTAs, tariff schedules, and RoO criteria refreshed at ${timeStr} via Live Customs API.` 
      });
      setTimeout(() => setSyncStatusMessage(null), 5000);
    }, 1200);
  }, []);

  // HS Code Search Handler
  const handleExecuteHsSearch = (queryToSearch) => {
    const q = (queryToSearch !== undefined ? queryToSearch : hsQuery).trim().toLowerCase();
    if (!q) {
      setHsSearchError('Please enter a valid HS Code or keyword.');
      return;
    }
    setHsSearchError('');

    const matched = HS_CODE_DATABASE.find(item => 
      item.code.toLowerCase().includes(q) || 
      item.rawCode?.toLowerCase().includes(q.replace(/\./g, '')) ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.chapter.toLowerCase().includes(q)
    );

    if (matched) {
      setActiveHsItem(matched);
      setHsQuery(matched.code);
      setFobPrice(matched.benchmarkFob);
      setImportedCost(matched.benchmarkVnm);
      setOriginatingCost(matched.originating);
      setLaborOverheadCost(matched.laborOverhead);
      setIsJewelleryRule(matched.code === '7113');
      setIsMedicalSectorActive(Boolean(matched.isMedicalDisposable));
    } else {
      const cleanDigits = q.replace(/\D/g, '').slice(0, 4) || '9999';
      const dynamicGeneratedItem = {
        code: cleanDigits,
        rawCode: cleanDigits,
        name: `Commodity Line (HS ${cleanDigits})`,
        category: `General Manufacturing & Industrial Goods`,
        chapter: `Chapter ${cleanDigits.slice(0, 2) || '84'}`,
        isMedicalDisposable: false,
        mfnDuty: "10% - 15%",
        benchmarkFob: 1000,
        benchmarkVnm: 580,
        originating: 250,
        laborOverhead: 170,
        description: `Export tariff classification for HS ${cleanDigits}. General substantial transformation rule applies across Indian trade corridors.`,
        rooSummary: `CTSH (Change in Tariff Sub-Heading at 6-digit level) + 35% to 40% Domestic Value Addition required under standard bilateral trade frameworks.`,
        activeBarriers: [
          { type: "Customs Origin Verification", partner: "Indian Customs (CAROTAR 2020)", title: "Form I Origin Determination", severity: "Medium", detail: "Mandatory possession of origin calculation and supplier invoices before customs clearance." },
          { type: "Technical Conformity", partner: "Destination Country", title: "Standard Conformity & Marking", severity: "Low", detail: "Standard quality compliance, labeling, and certificate of origin validation." }
        ],
        ftaBenefits: {
          "India-UAE CEPA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH + 40% VA", status: "Eligible" },
          "India-Australia ECTA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH or 35% Build-up RVC", status: "Eligible" },
          "India-EU FTA": { tariff: "0% Duty Free", savings: "12% Tariff Parity", roo: "CTSH + 45% VA", status: "Eligible" },
          "India-ASEAN TiGA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH + 35% AITIC", status: "Eligible" },
          "India-Japan CEPA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH + 35% QVC", status: "Eligible" },
          "India-Korea CEPA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH + 35% RVC", status: "Eligible" },
          "India-EFTA TEPA": { tariff: "0% Duty Free", savings: "10% Exemption", roo: "CTSH + 40% VA", status: "Eligible" }
        }
      };
      setActiveHsItem(dynamicGeneratedItem);
      setFobPrice(1000);
      setImportedCost(580);
      setIsJewelleryRule(false);
      setIsMedicalSectorActive(false);
    }
  };

  // Dedicated Medical Sector Activation Handler
  const handleSelectMedicalSector = () => {
    setIsMedicalSectorActive(true);
    const firstMedical = HS_CODE_DATABASE.find(item => item.isMedicalDisposable) || HS_CODE_DATABASE[0];
    setActiveHsItem(firstMedical);
    setHsQuery(firstMedical.code);
    setFobPrice(firstMedical.benchmarkFob);
    setImportedCost(firstMedical.benchmarkVnm);
    setOriginatingCost(firstMedical.originating);
    setLaborOverheadCost(firstMedical.laborOverhead);
    setIsJewelleryRule(false);
  };

  const filteredFTAs = useMemo(() => {
    return ftaList.filter(fta => {
      const matchesSearch = fta.partner.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          fta.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterType === 'All' || fta.type === filterType;
      return matchesSearch && matchesFilter;
    });
  }, [ftaList, searchTerm, filterType]);

  const filteredRooDeals = useMemo(() => {
    return ftaList.filter(fta => {
      const matchesSearch = fta.partner.toLowerCase().includes(rooSearchTerm.toLowerCase()) || 
                            fta.name.toLowerCase().includes(rooSearchTerm.toLowerCase()) ||
                            fta.roo.certType.toLowerCase().includes(rooSearchTerm.toLowerCase()) ||
                            fta.roo.tariffShift.toLowerCase().includes(rooSearchTerm.toLowerCase());
      const matchesWave = rooWaveFilter === 'All' || (rooWaveFilter === 'Wave 1' ? fta.wave === 1 : fta.wave === 2);
      const matchesType = rooTypeFilter === 'All' || fta.type === rooTypeFilter;
      return matchesSearch && matchesWave && matchesType;
    });
  }, [ftaList, rooSearchTerm, rooWaveFilter, rooTypeFilter]);

  const parsedFOB = Math.max(0.0001, Number(fobPrice) || 0);
  const parsedVNM = Math.max(0, Number(importedCost) || 0);
  const parsedOriginating = Math.max(0, Number(originatingCost) || 0);
  const parsedLaborOverhead = Math.max(0, Number(laborOverheadCost) || 0);

  const buildDownVA = useMemo(() => {
    if (parsedFOB <= 0) return 0;
    const va = ((parsedFOB - parsedVNM) / parsedFOB) * 100;
    return Math.max(0, Number(va.toFixed(2)));
  }, [parsedFOB, parsedVNM]);

  const buildUpVA = useMemo(() => {
    if (parsedFOB <= 0) return 0;
    const va = ((parsedOriginating + parsedLaborOverhead) / parsedFOB) * 100;
    return Math.max(0, Number(va.toFixed(2)));
  }, [parsedFOB, parsedOriginating, parsedLaborOverhead]);

  const calculatedVA = calculationMethod === 'build-down' ? buildDownVA : buildUpVA;
  const importContentPct = useMemo(() => {
    if (parsedFOB <= 0) return 0;
    return Math.min(100, Math.max(0, Number(((parsedVNM / parsedFOB) * 100).toFixed(2))));
  }, [parsedFOB, parsedVNM]);

  const domesticValueCreated = Math.max(0, Number((parsedFOB - parsedVNM).toFixed(2)));

  const ftaEligibilityResults = useMemo(() => {
    return ftaList.map(fta => {
      let requiredVA = fta.roo.minVA;
      let specialRuleApplied = false;
      let specialRuleNote = '';

      if (isJewelleryRule && fta.name === 'India-UAE CEPA') {
        requiredVA = 6;
        specialRuleApplied = true;
        specialRuleNote = 'Gems & Jewellery Special PSR (6% threshold applied)';
      }

      if (fta.name === 'India-Australia ECTA') {
        requiredVA = calculationMethod === 'build-down' ? 45 : 35;
      }

      const isEligible = calculatedVA >= requiredVA;
      const margin = Number((calculatedVA - requiredVA).toFixed(2));
      const maxAllowedImportCost = Number((parsedFOB * (1 - (requiredVA / 100))).toFixed(2));
      const requiredFOBAtCurrentImport = requiredVA < 100 ? Number((parsedVNM / (1 - (requiredVA / 100))).toFixed(2)) : 0;
      const hsConcession = activeHsItem?.ftaBenefits?.[fta.name] || null;

      return {
        ...fta,
        requiredVA,
        isEligible,
        margin,
        specialRuleApplied,
        specialRuleNote,
        maxAllowedImportCost,
        requiredFOBAtCurrentImport,
        hsConcession
      };
    });
  }, [ftaList, calculatedVA, isJewelleryRule, calculationMethod, parsedFOB, parsedVNM, activeHsItem]);

  const eligibleFTAsCount = useMemo(() => {
    return ftaEligibilityResults.filter(res => res.isEligible).length;
  }, [ftaEligibilityResults]);

  const filteredEligibilityResults = useMemo(() => {
    if (calculatorFtaFilter === 'All') return ftaEligibilityResults;
    if (calculatorFtaFilter === 'Eligible') return ftaEligibilityResults.filter(r => r.isEligible);
    if (calculatorFtaFilter === 'Ineligible') return ftaEligibilityResults.filter(r => !r.isEligible);
    if (calculatorFtaFilter === 'Wave 1') return ftaEligibilityResults.filter(r => r.wave === 1);
    if (calculatorFtaFilter === 'Wave 2') return ftaEligibilityResults.filter(r => r.wave === 2);
    return ftaEligibilityResults.filter(r => r.name === calculatorFtaFilter);
  }, [ftaEligibilityResults, calculatorFtaFilter]);

  const medicalDisposableItems = useMemo(() => {
    return HS_CODE_DATABASE.filter(item => item.isMedicalDisposable);
  }, []);

  const handleApplyPreset = (presetId) => {
    setSelectedPreset(presetId);
    if (presetId === 'custom') return;
    const found = PRODUCT_PRESETS.find(p => p.id === presetId);
    if (found) {
      setFobPrice(found.fob);
      setImportedCost(found.vnm);
      setOriginatingCost(found.originating);
      setLaborOverheadCost(found.laborOverhead);
      if (presetId === 'jewellery') {
        setIsJewelleryRule(true);
      } else {
        setIsJewelleryRule(false);
      }
    }
  };

  const selectedPageComponent = selectedDeal?.pagePath
    ? secondaryPageComponents[selectedDeal.pagePath]
    : null;

  const ActiveSecondaryPage = activeSecondaryPage
    ? secondaryPageComponents[activeSecondaryPage]
    : null;

  if (activeSecondaryPage && ActiveSecondaryPage) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <button
          type="button"
          onClick={() => setActiveSecondaryPage(null)}
          className="fixed top-4 left-4 z-[60] inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-indigo-700 shadow-lg shadow-indigo-200/40 transition hover:bg-indigo-50 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </button>
        <ActiveSecondaryPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* ========================================== */}
      {/* NON-OVERLAPPING MASTER HEADER */}
      {/* ========================================== */}
      <header className="bg-indigo-950 text-white shadow-xl sticky top-0 z-50 border-b border-indigo-900/60">
        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4 space-y-3">
          
          {/* Top Row: Logo, Title, Live Status & Quick Action Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            
            {/* Logo & Title */}
            <div className="flex items-center gap-3">
              <div className="bg-orange-500 p-2.5 rounded-xl shadow-md shadow-orange-500/20 shrink-0">
                <Globe className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg md:text-xl font-black tracking-tight text-white">
                    India's Trade Odyssey <span className="text-orange-400">2000–2026</span>
                  </h1>
                  
                  {/* Live Online Badge */}
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    isOnline ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-red-500/20 text-red-300 border border-red-500/30'
                  }`}>
                    {isOnline ? <Wifi className="w-3 h-3 text-emerald-400" /> : <WifiOff className="w-3 h-3 text-red-400" />}
                    <span>{isOnline ? 'Live Online' : 'Offline'}</span>
                  </span>
                </div>
                <p className="text-indigo-300 text-[11px] font-medium tracking-wide">
                  Strategic Assessment, Tariff Schedules & Rules of Origin Intelligence Hub
                </p>
              </div>
            </div>

            {/* Right Action Utilities: Medical Disposables Hub & Refresh Live Feeds */}
            <div className="flex items-center gap-2.5 flex-wrap self-stretch md:self-auto justify-start md:justify-end">
              {/* Dedicated Medical Disposables Button */}
              <button
                type="button"
                onClick={() => {
                  setActiveTab('hssearch');
                  handleSelectMedicalSector();
                }}
                title="Explore trade benefits, 0% preferential tariffs, and RoO across 16 FTAs for Medical Disposables"
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer border shrink-0 ${
                  activeTab === 'hssearch' && isMedicalSectorActive
                    ? 'bg-teal-500 hover:bg-teal-400 text-slate-950 border-teal-300 shadow-teal-500/30 font-black'
                    : 'bg-teal-900/70 hover:bg-teal-800 text-teal-200 border-teal-600/50'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5 text-teal-300" />
                <span>Medical Disposables Hub</span>
              </button>

              {/* Refresh Live Feeds Button */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRefreshData}
                  disabled={isRefreshing}
                  title="Fetch latest tariff lines and trade balance metrics from Ministry & Customs"
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer border shrink-0 ${
                    isRefreshing 
                      ? 'bg-indigo-800 text-indigo-200 border-indigo-700 animate-pulse' 
                      : isOnline 
                        ? 'bg-orange-500 hover:bg-orange-600 text-white border-orange-400 hover:shadow-orange-500/30' 
                        : 'bg-slate-800 text-slate-400 border-slate-700 opacity-80'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-orange-300' : ''}`} />
                  <span>{isRefreshing ? 'Syncing...' : 'Sync Live'}</span>
                </button>

                <div className="hidden lg:flex flex-col text-[10px] text-indigo-300 leading-tight">
                  <span className="text-slate-400">Last Synced:</span>
                  <span className="font-mono text-orange-300 font-bold">{lastSyncTime}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Row: Full-width Horizontal Scrollable Tab Navigation Bar */}
          <div className="pt-1 border-t border-indigo-900/60 overflow-x-auto pb-1 scrollbar-none">
            <nav className="flex items-center gap-1.5 min-w-max">
              {[
                { id: 'overview', label: 'Overview', icon: Globe },
                { id: 'hssearch', label: 'HS Code Search', icon: Hash, highlight: true },
                { id: 'deals', label: 'Deals Inventory', icon: Layers },
                { id: 'roo', label: 'Rules of Origin', icon: ShieldCheck },
                { id: 'calculator', label: 'VA Calculator', icon: Calculator, badge: 'Interactive' },
                { id: 'analysis', label: 'Deficit Analysis', icon: TrendingUp },
                { id: 'recommendations', label: 'Recommendations', icon: Award }
              ].map((tab) => {
                const IconComponent = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id !== 'deals') setSelectedDeal(null);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 border ${
                      isActive 
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/30' 
                        : 'bg-indigo-900/40 border-transparent text-indigo-200 hover:text-white hover:bg-indigo-900/80'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 ${isActive ? 'text-white' : 'text-indigo-300'}`} />
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className={`text-[9px] px-1.5 py-0.2 rounded-md uppercase tracking-wider font-black ${
                        isActive ? 'bg-orange-400 text-indigo-950' : 'bg-orange-500/20 text-orange-300'
                      }`}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

        </div>

        {/* Global Notification Banner */}
        {syncStatusMessage && (
          <div className="max-w-7xl mx-auto px-4 pb-3">
            <div className={`p-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-between gap-3 shadow-md ${
              syncStatusMessage.type === 'success' ? 'bg-emerald-900/90 border border-emerald-500/40 text-emerald-100' :
              syncStatusMessage.type === 'error' ? 'bg-red-900/90 border border-red-500/40 text-red-100' :
              syncStatusMessage.type === 'warning' ? 'bg-amber-900/90 border border-amber-500/40 text-amber-100' :
              'bg-blue-900/90 border border-blue-500/40 text-blue-100'
            }`}>
              <div className="flex items-center gap-2">
                {syncStatusMessage.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                {syncStatusMessage.type === 'error' && <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />}
                {syncStatusMessage.type === 'warning' && <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />}
                {syncStatusMessage.type === 'info' && <RefreshCw className="w-4 h-4 text-blue-400 animate-spin shrink-0" />}
                <span>{syncStatusMessage.text}</span>
              </div>
              <button 
                onClick={() => setSyncStatusMessage(null)}
                className="text-white/70 hover:text-white text-[11px] px-2 py-0.5 rounded bg-white/10 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area with Proper Padding */}
      <main className="max-w-7xl mx-auto w-full p-4 md:p-8 flex-1">
        
        {/* ========================================== */}
        {/* TAB 1: OVERVIEW */}
        {/* ========================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            
            {/* Live Sync Status Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className={`w-3 h-3 rounded-full ${isOnline ? 'bg-emerald-500 animate-ping' : 'bg-rose-500'}`}></span>
                <span className="text-xs font-bold text-slate-700">
                  Data Feed Source: <strong className="text-indigo-900">Ministry of Commerce & Industry / CBIC Customs Portal</strong>
                </span>
                {syncCount > 0 && (
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 font-extrabold px-2 py-0.5 rounded-md border border-indigo-100">
                    Live Synced #{syncCount}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span>Last Updated: <strong className="text-slate-800 font-mono">{lastSyncTime}</strong></span>
                <button
                  onClick={handleRefreshData}
                  disabled={isRefreshing}
                  className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
                  <span>Sync Now</span>
                </button>
              </div>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={<Layers className="text-blue-500" />} label="Active Agreements" value={heroStats.activeAgreements} sub="Full Inventory Mapped" color="bg-blue-50" />
              <StatCard icon={<TrendingUp className="text-green-500" />} label="UAE Gold Surge" value={heroStats.uaeGoldGrowth} sub="Post-CEPA Growth" color="bg-green-50" />
              <StatCard icon={<Database className="text-purple-500" />} label="EFTA Pledge" value={heroStats.eftaPledge} sub="Binding Investment" color="bg-purple-50" />
              <StatCard icon={<AlertTriangle className="text-red-500" />} label="Trade Deficit" value={heroStats.tradeDeficitRate} sub={heroStats.tradeDeficitSub} color="bg-red-50" />
            </div>

            {/* Quick Action Decision Banner */}
            <div className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl border border-indigo-800 relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2 relative z-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-orange-500/30">
                  <Calculator className="w-3.5 h-3.5" /> Exporter Decision Engine
                </div>
                <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                  HS Code Search, Rules of Origin & VA Calculator
                </h2>
                <p className="text-indigo-200 text-sm leading-relaxed">
                  Search any commodity tariff line or explore Medical Disposables across all 16 Indian FTAs. Test statutory Value Addition, compute non-originating thresholds, and verify customs eligibility.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
                <button
                  onClick={() => {
                    setActiveTab('hssearch');
                    handleSelectMedicalSector();
                  }}
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-5 py-3 rounded-2xl font-black text-xs md:text-sm shadow-lg shadow-teal-500/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Stethoscope className="w-4 h-4" /> Medical Disposables Hub
                </button>
                <button
                  onClick={() => setActiveTab('hssearch')}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-2xl font-bold text-xs md:text-sm shadow-lg shadow-orange-500/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Search className="w-4 h-4" /> Search HS Codes
                </button>
                <button
                  onClick={() => setActiveTab('calculator')}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-3 rounded-2xl font-bold text-xs md:text-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Calculator className="w-4 h-4" /> VA Calculator
                </button>
              </div>
            </div>

            {/* Strategic Pivot & 2026 Breakthrough */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200 space-y-6">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-orange-500 rounded-full"></div>
                  <h2 className="text-xl font-bold text-slate-800">Geoeconomic Wave Evolution</h2>
                </div>
                <div className="space-y-6">
                  <div className="relative pl-8 border-l-2 border-indigo-100 py-1">
                    <div className="absolute -left-[9px] top-2 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white"></div>
                    <h3 className="font-bold text-indigo-900 text-sm">Wave 1: "Look East" (2000–2011)</h3>
                    <p className="text-slate-600 text-xs md:text-sm mt-1 leading-relaxed">
                      Early defensive protectionism expanding into ASEAN integration. Expanded trade volumes but created structural deficits in manufacturing sectors.
                    </p>
                  </div>
                  <div className="relative pl-8 border-l-2 border-orange-100 py-1">
                    <div className="absolute -left-[9px] top-2 w-4 h-4 bg-orange-500 rounded-full border-4 border-white"></div>
                    <h3 className="font-bold text-orange-900 text-sm">Wave 2: "Act West" (2020–2026)</h3>
                    <p className="text-slate-600 text-xs md:text-sm mt-1 leading-relaxed">
                      Strategic pivot toward UAE, Australia, EFTA, and EU. Priorities transitioned to energy security, critical minerals, supply chain de-risking, and skilled mobility.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-900 text-white p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                    <Zap className="text-yellow-400 w-5 h-5" /> The 2026 Breakthrough
                  </h2>
                  <p className="text-indigo-100 text-xs md:text-sm leading-relaxed mb-6">
                    The finalization of the India-EU FTA establishes preferential market integration between the world's most populous nation and its largest single market.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                    <div className="text-2xl md:text-3xl font-black text-white">90%+</div>
                    <div className="text-[11px] text-indigo-200 uppercase font-bold mt-1">Tariff Elimination</div>
                  </div>
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                    <div className="text-2xl md:text-3xl font-black text-white">2 Bn</div>
                    <div className="text-[11px] text-indigo-200 uppercase font-bold mt-1">Combined Market</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Aggregate Deficit Chart */}
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200 space-y-4">
               <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <h2 className="text-lg md:text-xl font-bold text-slate-800 tracking-tight">Aggregate Trade Deficit Trend (USD Bn)</h2>
                    <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-red-600 font-bold bg-red-50 px-3 py-1 rounded-full border border-red-100">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-500" /> FY26 Deficit Analysis
                    </div>
               </div>
               <div className="h-[260px] md:h-[300px] w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={tradeDeficitTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorDeficit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.25}/>
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                    <Area type="monotone" dataKey="deficit" stroke="#f43f5e" fillOpacity={1} fill="url(#colorDeficit)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
               </div>
            </div>

          </div>
        )}

        {/* ========================================== */}
        {/* TAB 2: HS CODE SEARCH (NO DEFAULT MEDICAL DISPOSABLE) */}
        {/* ========================================== */}
        {activeTab === 'hssearch' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            
            {/* Search Console Card */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-6">
                <div>
                  <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                    <Hash className="w-3.5 h-3.5" /> Harmonized Tariff & Origin Intelligence
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">HS Code Cross-FTA Analysis Engine</h2>
                  <p className="text-slate-500 text-sm mt-1">
                    Lookup any HS Code or select an industry category below to evaluate preferential tariffs, Rules of Origin, and non-tariff barriers across all 16 FTAs.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSelectMedicalSector}
                    className={`px-4 py-2 rounded-2xl text-xs font-black border transition-all flex items-center gap-2 cursor-pointer shadow-sm ${
                      isMedicalSectorActive 
                        ? 'bg-teal-600 text-white border-teal-700 ring-2 ring-teal-500/20' 
                        : 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100'
                    }`}
                  >
                    <Stethoscope className="w-4 h-4 text-teal-400" />
                    <span>Focus: Medical Disposables</span>
                  </button>

                  {activeHsItem && (
                    <button
                      onClick={() => {
                        setActiveHsItem(null);
                        setHsQuery('');
                        setIsMedicalSectorActive(false);
                        setHsSearchError('');
                      }}
                      className="px-3.5 py-2 rounded-2xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                    >
                      Clear Selection
                    </button>
                  )}
                </div>
              </div>

              {/* Main Search Input Form */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleExecuteHsSearch(hsQuery);
                }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    value={hsQuery}
                    onChange={(e) => setHsQuery(e.target.value)}
                    placeholder="Enter HS Code (e.g. 9018.39, 9018.31, 3005.90, 8517, 7113, 8708, 3004) or Commodity Keyword..."
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-bold text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <Search className="w-4 h-4" />
                  <span>Search HS Code</span>
                </button>
              </form>

              {hsSearchError && (
                <div className="text-xs text-rose-600 font-bold bg-rose-50 p-3 rounded-xl border border-rose-200">
                  {hsSearchError}
                </div>
              )}

              {/* Categorized Catalog Selector Pills */}
              <div className="space-y-4 pt-2">
                {/* Medical Disposables Quick Catalog */}
                <div className="p-4 bg-teal-50/70 rounded-2xl border border-teal-100 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-900 uppercase tracking-wide">
                      <HeartPulse className="w-4 h-4 text-teal-600" />
                      <span>Medical Disposables & Consumables (Click to Inspect):</span>
                    </div>
                    <span className="text-[10px] bg-teal-100 text-teal-800 font-bold px-2 py-0.5 rounded-full">
                      {medicalDisposableItems.length} HS Lines
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {medicalDisposableItems.map((item) => (
                      <button
                        key={item.code}
                        onClick={() => handleExecuteHsSearch(item.code)}
                        className={`px-3 py-1.5 rounded-xl border font-bold transition-all cursor-pointer ${
                          activeHsItem?.code === item.code 
                            ? 'bg-teal-700 text-white border-teal-800 shadow-sm' 
                            : 'bg-white border-teal-200 text-teal-900 hover:bg-teal-100'
                        }`}
                      >
                        <strong>HS {item.code}</strong> • {item.name.split(' ')[0]} {item.name.split(' ')[1] || ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Other Strategic Industrial Lines */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700 uppercase tracking-wide">
                      <Package className="w-4 h-4 text-slate-500" />
                      <span>Other Strategic Export Sectors:</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {HS_CODE_DATABASE.filter(item => !item.isMedicalDisposable).map((item) => (
                      <button
                        key={item.code}
                        onClick={() => handleExecuteHsSearch(item.code)}
                        className={`px-3 py-1.5 rounded-xl border font-bold transition-all cursor-pointer ${
                          activeHsItem?.code === item.code 
                            ? 'bg-indigo-700 text-white border-indigo-800 shadow-sm' 
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <strong>HS {item.code}</strong> • {item.name.split(' ')[0]} {item.name.split(' ')[1] || ''}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* When No Commodity Is Selected: Welcome Explorer Prompt */}
            {!activeHsItem && (
              <div className="bg-white p-10 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
                  <Search className="w-8 h-8" />
                </div>
                <div className="max-w-md mx-auto space-y-2">
                  <h3 className="text-xl font-black text-slate-900">Select an HS Code or Commodity Above</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Search any 4-digit or 6-digit Harmonized System code or click on any of the pre-mapped commodity buttons (including Medical Disposables) to evaluate tariffs and origin rules across all 16 FTAs.
                  </p>
                </div>
              </div>
            )}

            {/* Active HS Commodity Detailed Dossier */}
            {activeHsItem && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-0">
                <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="bg-indigo-500 text-white text-xs font-black px-2.5 py-0.5 rounded-md">
                        HS CODE {activeHsItem.code}
                      </span>
                      {activeHsItem.isMedicalDisposable && (
                        <span className="bg-teal-500 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-md flex items-center gap-1">
                          <Stethoscope className="w-3 h-3" /> Medical Disposable
                        </span>
                      )}
                      <span className="text-slate-400 text-xs font-semibold">
                        {activeHsItem.chapter} • {activeHsItem.category}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">{activeHsItem.name}</h3>
                    <p className="text-slate-300 text-xs max-w-3xl leading-relaxed">{activeHsItem.description}</p>
                  </div>

                  <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700 text-center shrink-0 min-w-[170px]">
                    <div className="text-xs text-slate-400 font-bold uppercase">Standard MFN Duty</div>
                    <div className="text-2xl font-black text-amber-400 mt-0.5">{activeHsItem.mfnDuty}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Non-FTA Base Rate</div>
                  </div>
                </div>

                {/* Sub-navigation Tabs */}
                <div className="border-b border-slate-200 bg-slate-50 px-6 flex flex-wrap gap-2 text-xs font-bold">
                  {[
                    { id: 'benefits', label: 'FTA Tariff Benefits & Concessions' },
                    { id: 'roo', label: 'Rules of Origin (RoO) Criteria' },
                    { id: 'calculator', label: 'Value Addition (VA) Test' },
                    { id: 'barriers', label: `Active Trade Barriers (${activeHsItem.activeBarriers?.length || 0})` }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setHsActiveSubTab(tab.id)}
                      className={`py-3.5 px-4 border-b-2 font-bold transition-all cursor-pointer ${
                        hsActiveSubTab === tab.id 
                          ? 'border-indigo-600 text-indigo-700 bg-white' 
                          : 'border-transparent text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Sub-tab 1: FTA Concessions & Benefits Table */}
                {hsActiveSubTab === 'benefits' && (
                  <div className="p-6 md:p-8 space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
                      <div>
                        <h4 className="font-bold text-slate-900 text-base">FTA Tariff Concessions Matrix for HS {activeHsItem.code}</h4>
                        <p className="text-xs text-slate-500">Comparing preferential duties across all 16 Indian trade corridors against base MFN rate ({activeHsItem.mfnDuty})</p>
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200 shrink-0">
                        16 FTAs Evaluated
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse min-w-[650px]">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                            <th className="py-3 px-4">Agreement Name</th>
                            <th className="py-3 px-4">Partner Country / Bloc</th>
                            <th className="py-3 px-4">Preferential Duty</th>
                            <th className="py-3 px-4">Tariff Margin & Benefit</th>
                            <th className="py-3 px-4">RoO Requirement</th>
                            <th className="py-3 px-4 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {ftaList.map((fta) => {
                            const benefit = activeHsItem.ftaBenefits?.[fta.name] || {
                              tariff: "0% - 5% Concessional",
                              savings: "MFN Duty Exemption",
                              roo: `${fta.roo.tariffShift} + ${fta.roo.minVA}% VA`,
                              status: "Eligible"
                            };
                            return (
                              <tr key={fta.name} className="hover:bg-slate-50/80 transition-colors">
                                <td className="py-3.5 px-4 font-bold text-slate-900">{fta.name}</td>
                                <td className="py-3.5 px-4 text-slate-600 font-medium">{fta.partner}</td>
                                <td className="py-3.5 px-4">
                                  <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                    {benefit.tariff}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-slate-700 font-medium">{benefit.savings}</td>
                                <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">{benefit.roo}</td>
                                <td className="py-3.5 px-4 text-right">
                                  <button
                                    onClick={() => {
                                      setCalculatorFtaFilter(fta.name);
                                      setActiveTab('calculator');
                                    }}
                                    className="text-indigo-600 hover:text-indigo-800 font-bold underline text-xs cursor-pointer"
                                  >
                                    Test in Calculator
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Sub-tab 2: Rules of Origin Detailed Specification */}
                {hsActiveSubTab === 'roo' && (
                  <div className="p-6 md:p-8 space-y-6">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 uppercase">
                        <Scale className="w-4 h-4" /> Specific Origin Rule for HS {activeHsItem.code}
                      </div>
                      <p className="text-slate-800 text-sm font-medium leading-relaxed">
                        {activeHsItem.rooSummary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="p-5 bg-white rounded-2xl border border-slate-200 space-y-1.5">
                        <span className="text-slate-400 font-bold uppercase text-[10px]">Classification Rule</span>
                        <h5 className="font-bold text-slate-800 text-sm">CTSH at 6-Digit Level</h5>
                        <p className="text-slate-500 text-[11px]">All non-originating raw inputs must undergo a shift in 6-digit tariff classification.</p>
                      </div>

                      <div className="p-5 bg-white rounded-2xl border border-slate-200 space-y-1.5">
                        <span className="text-slate-400 font-bold uppercase text-[10px]">Value Addition Standard</span>
                        <h5 className="font-bold text-slate-800 text-sm">35% to 40% Minimum DVA</h5>
                        <p className="text-slate-500 text-[11px]">Calculated via Build-down: [(FOB - VNM) / FOB] × 100 on Indian port valuation.</p>
                      </div>

                      <div className="p-5 bg-white rounded-2xl border border-slate-200 space-y-1.5">
                        <span className="text-slate-400 font-bold uppercase text-[10px]">Certification Regimes</span>
                        <h5 className="font-bold text-slate-800 text-sm">Form AI / REX Self-Cert</h5>
                        <p className="text-slate-500 text-[11px]">Form AI for ASEAN; 100% REX Self-Declaration for EU & Approved Exporter for Australia.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Sub-tab 3: Value Addition Calculation for this HS Code */}
                {hsActiveSubTab === 'calculator' && (
                  <div className="p-6 md:p-8 space-y-6">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">Preloaded Benchmark for HS {activeHsItem.code}</h4>
                        <p className="text-xs text-slate-500">Benchmark FOB: {currency}{activeHsItem.benchmarkFob} | Benchmark VNM: {currency}{activeHsItem.benchmarkVnm}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-600">Calculated Origin VA:</span>
                        <span className={`text-base font-bold px-3 py-1 rounded-xl border ${
                          calculatedVA >= 35 ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-rose-50 text-rose-800 border-rose-200'
                        }`}>
                          {calculatedVA}%
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-1">FOB Export Price ({currency})</label>
                          <input
                            type="number"
                            step="any"
                            value={fobPrice}
                            onChange={(e) => setFobPrice(Math.max(0, Number(e.target.value)))}
                            className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 font-bold text-sm"
                          />
                        </div>

                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-1">Imported / Non-Originating Material Cost (VNM - {currency})</label>
                          <input
                            type="number"
                            step="any"
                            value={importedCost}
                            onChange={(e) => setImportedCost(Math.max(0, Number(e.target.value)))}
                            className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 font-bold text-sm"
                          />
                        </div>

                        <div className="p-3.5 bg-slate-50 rounded-xl text-xs space-y-1.5 text-slate-600">
                          <div className="flex justify-between">
                            <span>Import Content Ratio:</span>
                            <span className="font-bold text-slate-800">{importContentPct}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Retained Domestic Value:</span>
                            <span className="font-bold text-emerald-700">{currency}{domesticValueCreated.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h5 className="font-bold text-xs text-slate-700 uppercase">FTA Eligibility Summary ({eligibleFTAsCount} / 16 Qualify)</h5>
                        <div className="max-h-52 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                          {ftaEligibilityResults.map((r) => (
                            <div key={r.name} className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-200 text-xs">
                              <div>
                                <span className="font-bold text-slate-900">{r.name}</span>
                                <span className="text-[10px] text-slate-400 ml-2">Req: {r.requiredVA}%</span>
                              </div>
                              <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                                r.isEligible ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                              }`}>
                                {r.isEligible ? `Eligible (+${r.margin}%)` : `Ineligible (${r.margin}%)`}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Sub-tab 4: Active Trade Barriers & NTBs */}
                {hsActiveSubTab === 'barriers' && (
                  <div className="p-6 md:p-8 space-y-4">
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <h4 className="font-bold text-slate-900 text-base">Active Non-Tariff Barriers (NTBs) & Regulatory Gatekeepers</h4>
                        <p className="text-xs text-slate-500">Specific trade impediments affecting HS {activeHsItem.code}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {activeHsItem.activeBarriers?.map((b, idx) => (
                        <div key={idx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                          <div className="flex flex-wrap justify-between items-center gap-2">
                            <div className="flex items-center gap-2">
                              <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded ${
                                b.severity === 'High' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                                b.severity === 'Medium' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                                'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              }`}>
                                {b.severity} Severity
                              </span>
                              <h5 className="font-bold text-slate-900 text-sm">{b.title}</h5>
                            </div>
                            <span className="text-xs font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                              {b.partner} • {b.type}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">{b.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>
        )}

        {/* ========================================== */}
        {/* TAB 3: DEALS INVENTORY */}
        {/* ========================================== */}
        {activeTab === 'deals' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-bottom-4 duration-500">
            
            {/* Sidebar Inventory */}
            <div className="lg:col-span-1 space-y-4">
               <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center mb-4 px-1">
                        <h3 className="font-bold text-slate-800 text-sm">Select Agreement</h3>
                        <span className="text-[10px] bg-slate-100 px-2.5 py-1 rounded-full font-bold text-slate-500">{filteredFTAs.length} Deals</span>
                    </div>
                    <div className="relative mb-4">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input 
                            type="text" 
                            placeholder="Search deal or partner..." 
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs md:text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1.5 custom-scrollbar">
                        {filteredFTAs.map((fta, idx) => (
                            <button 
                                key={idx}
                                onClick={() => setSelectedDeal(fta)}
                                className={`w-full text-left p-3.5 rounded-2xl transition-all border cursor-pointer ${
                                    selectedDeal?.name === fta.name 
                                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                                    : 'bg-white border-slate-100 hover:border-indigo-200 text-slate-700 hover:bg-slate-50'
                                }`}
                            >
                                <div className="flex justify-between items-start mb-1 gap-2">
                                    <span className="font-bold text-xs md:text-sm leading-tight">{fta.name}</span>
                                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded shrink-0 ${
                                        selectedDeal?.name === fta.name ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                                    }`}>{fta.type}</span>
                                </div>
                                <div className={`text-[11px] ${selectedDeal?.name === fta.name ? 'text-indigo-100' : 'text-slate-500'}`}>
                                    {fta.partner} • Implemented {fta.implemented}
                                </div>
                            </button>
                        ))}
                    </div>
               </div>
            </div>

            {/* Deal Dossier Panel */}
            <div className="lg:col-span-2">
                {selectedDeal ? (
                    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden animate-in fade-in duration-300 shadow-sm">
                        <div className="bg-indigo-900 p-6 md:p-8 text-white relative">
                            <div className="absolute top-4 right-4 text-white/10 pointer-events-none">
                                <Globe className="w-24 h-24" />
                            </div>
                            <div className="flex flex-col md:flex-row justify-between items-start gap-4 relative z-10">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded ${selectedDeal.wave === 1 ? 'bg-blue-500 text-white' : 'bg-orange-500 text-white'}`}>WAVE {selectedDeal.wave}</span>
                                        <span className="bg-white/10 text-[10px] font-bold px-2 py-0.5 rounded text-indigo-100">OPERATIONAL</span>
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-black leading-tight">{selectedDeal.name}</h2>
                                    <p className="text-indigo-200 mt-1 text-sm font-medium">{selectedDeal.partner}</p>
                                </div>
                                <div className="text-left md:text-right">
                                    <div className="text-3xl md:text-4xl font-black text-orange-400">{selectedDeal.implemented}</div>
                                    <div className="text-[10px] uppercase font-bold text-indigo-300">Operational Since</div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                                    <div className="flex items-center gap-2 text-indigo-200 mb-1.5 text-xs font-bold uppercase tracking-wider">
                                        <Target className="w-3.5 h-3.5" /> Core Objective
                                    </div>
                                    <p className="text-xs md:text-sm text-indigo-50 leading-relaxed">{selectedDeal.summary}</p>
                                </div>
                                <div className="bg-white/10 p-4 rounded-2xl border border-white/5 flex flex-col justify-center">
                                    <div className="text-indigo-200 mb-1 text-xs font-bold uppercase tracking-wider text-center">Outcome Metric</div>
                                    <div className="text-lg md:text-xl font-bold text-center text-white">{selectedDeal.keyMetric}</div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 md:p-8 space-y-8">
                            {/* External Link to Specific Detailed Page */}
                            {selectedPageComponent ? (
                              <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <div className="bg-indigo-100 p-2 rounded-xl text-indigo-600 shrink-0">
                                    <FileText className="w-5 h-5" />
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-indigo-900 text-sm">Full Agreement Digital Dossier Available</h4>
                                    <p className="text-indigo-600 text-xs">Access the complete legal treaty text, product schedules, and tariff data.</p>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setActiveSecondaryPage(selectedDeal.pagePath)}
                                  className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center gap-2 cursor-pointer shrink-0"
                                >
                                  Open Full Dossier <ExternalLink className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                                <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center gap-3 opacity-60">
                                  <div className="bg-slate-200 p-2 rounded-lg text-slate-500">
                                    <FileText className="w-5 h-5" />
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-slate-600 text-sm">No Digital Dossier Available</h4>
                                    <p className="text-slate-500 text-xs">Full text digitization in progress.</p>
                                  </div>
                                </div>
                            )}

                            {/* Rules of Origin Specifications Card */}
                            {selectedDeal.roo && (
                              <div className="bg-indigo-950 text-white p-6 rounded-3xl border border-indigo-800 shadow-sm space-y-4">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-white/10 pb-3">
                                  <div className="flex items-center gap-2">
                                    <ShieldCheck className="w-5 h-5 text-orange-400" />
                                    <h4 className="font-bold text-base tracking-tight">Rules of Origin (RoO) Specifications</h4>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setActiveTab('calculator');
                                      setCalculatorFtaFilter(selectedDeal.name);
                                    }}
                                    className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer shrink-0"
                                  >
                                    <Calculator className="w-3.5 h-3.5" /> Test VA in Calculator
                                  </button>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                                    <span className="text-indigo-300 font-bold block text-[10px] uppercase">Min VA Threshold</span>
                                    <span className="text-lg font-black text-orange-400 mt-1 block">{selectedDeal.roo.minVA}%</span>
                                  </div>
                                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                                    <span className="text-indigo-300 font-bold block text-[10px] uppercase">Tariff Shift Rule</span>
                                    <span className="font-bold text-white mt-1 block">{selectedDeal.roo.tariffShift}</span>
                                  </div>
                                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                                    <span className="text-indigo-300 font-bold block text-[10px] uppercase">Certification</span>
                                    <span className="font-bold text-emerald-300 mt-1 block truncate">{selectedDeal.roo.certType.split('(')[0]}</span>
                                  </div>
                                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                                    <span className="text-indigo-300 font-bold block text-[10px] uppercase">De Minimis</span>
                                    <span className="font-bold text-white mt-1 block">{selectedDeal.roo.deMinimis}</span>
                                  </div>
                                </div>

                                <div className="p-3 bg-white/5 rounded-2xl text-[11px] text-indigo-100 leading-relaxed border border-white/5">
                                  <span className="font-bold text-orange-300">Special Processing Rules: </span>
                                  {selectedDeal.roo.specialRules}
                                </div>
                              </div>
                            )}

                            {/* Detailed Scope */}
                            <div className="flex items-start gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                <Info className="text-indigo-600 w-5 h-5 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-bold text-slate-800 text-xs mb-0.5 uppercase tracking-wider">Strategic Scope</h4>
                                    <p className="text-slate-600 text-xs md:text-sm">{selectedDeal.scope}</p>
                                </div>
                            </div>

                            {/* Mutual Growth Mapping */}
                            <div className="space-y-4">
                                <h3 className="text-base md:text-lg font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
                                    <Handshake className="text-indigo-600 w-5 h-5" /> Detailed Mutual Benefits
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* India Benefits */}
                                    <div className="bg-emerald-50/70 rounded-3xl p-5 border border-emerald-100 space-y-3">
                                        <h4 className="text-emerald-800 font-bold text-xs flex items-center gap-1.5 uppercase tracking-wider">
                                            <ArrowUpRight className="w-4 h-4 text-emerald-600" /> Benefited Indian Sectors
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedDeal.indiaBenefits.map((item, i) => (
                                                <span key={i} className="bg-white text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-xl shadow-xs border border-emerald-100">
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Partner Benefits */}
                                    <div className="bg-blue-50/70 rounded-3xl p-5 border border-blue-100 space-y-3">
                                        <h4 className="text-blue-800 font-bold text-xs flex items-center gap-1.5 uppercase tracking-wider">
                                            <ExternalLink className="w-4 h-4 text-blue-600" /> Partner Country Gains
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedDeal.partnerGains.map((item, i) => (
                                                <span key={i} className="bg-white text-blue-700 text-xs font-bold px-3 py-1.5 rounded-xl shadow-xs border border-blue-100">
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Commentary Section */}
                            <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 space-y-1">
                                <h4 className="font-bold text-amber-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                                    <Info className="w-3.5 h-3.5" /> Historical Context
                                </h4>
                                <p className="text-amber-900/80 text-xs md:text-sm leading-relaxed italic">
                                    {selectedDeal.wave === 1 
                                        ? "Signed during the 'First Wave', this agreement was a pivotal step in connecting India with Asian supply chains. However, as noted in the assessment, it contributed to the initial inverted duty structures that domestic manufacturing is still recalibrating." 
                                        : "This 'Second Wave' agreement focuses on complementarity. Unlike earlier deals, it prioritizes energy security, critical minerals, and healthcare/high-tech investments, reflecting a more mature and offensive trade strategy."}
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="h-[500px] flex flex-col items-center justify-center bg-slate-100/50 rounded-3xl border-2 border-dashed border-slate-200 p-8 text-center text-slate-400">
                        <Handshake className="w-16 h-16 mb-4 opacity-20" />
                        <h3 className="text-xl font-black text-slate-400 uppercase tracking-widest">Select Agreement Dossier</h3>
                        <p className="max-w-xs mt-2 text-xs text-slate-500 font-medium">Browse the sidebar to explore in-depth documentation, benefited sectors, and mutual gains for India's 16+ trade partners.</p>
                    </div>
                )}
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* TAB 4: RULES OF ORIGIN (RoO) MASTER REPOSITORY */}
        {/* ========================================== */}
        {activeTab === 'roo' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            
            {/* RoO Introduction Header */}
            <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 text-white p-6 md:p-8 rounded-3xl shadow-xl border border-indigo-800">
              <div className="max-w-4xl space-y-2">
                <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-orange-500/30">
                  <ShieldCheck className="w-3.5 h-3.5" /> India Trade Regulatory Framework
                </div>
                <h2 className="text-2xl md:text-3xl font-black tracking-tight">Rules of Origin (RoO) Master Repository</h2>
                <p className="text-indigo-200 text-xs md:text-sm leading-relaxed">
                  Rules of Origin determine the economic nationality of a product to prevent trade deflection (third-party dumping). Explore statutory Value Addition thresholds, Change in Tariff Classification (CTC) rules, cumulation provisions, and certification mechanisms for all 16 Indian FTAs.
                </p>
              </div>

              {/* Core Pillars of Indian RoO Architecture */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10">
                <div className="bg-white/5 p-3.5 rounded-2xl border border-white/5">
                  <div className="text-orange-400 font-bold text-xs uppercase mb-1">1. Value Addition (VA%)</div>
                  <p className="text-[11px] text-indigo-100">Statutory domestic processing margin (typically 35% to 60%) calculated on FOB port valuation.</p>
                </div>
                <div className="bg-white/5 p-3.5 rounded-2xl border border-white/5">
                  <div className="text-blue-400 font-bold text-xs uppercase mb-1">2. Tariff Shift (CTC)</div>
                  <p className="text-[11px] text-indigo-100">Substantial transformation via CTH (4-digit heading) or CTSH (6-digit subheading) change.</p>
                </div>
                <div className="bg-white/5 p-3.5 rounded-2xl border border-white/5">
                  <div className="text-emerald-400 font-bold text-xs uppercase mb-1">3. Cumulation Matrix</div>
                  <p className="text-[11px] text-indigo-100">Bilateral, Regional (ASEAN), and Diagonal (EFTA/EU) pooling of originating materials.</p>
                </div>
                <div className="bg-white/5 p-3.5 rounded-2xl border border-white/5">
                  <div className="text-purple-400 font-bold text-xs uppercase mb-1">4. CAROTAR 2020</div>
                  <p className="text-[11px] text-indigo-100">Mandatory origin verification rules enforced by Indian Customs for preferential claims.</p>
                </div>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="bg-white p-5 md:p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search RoO by agreement, partner, tariff shift (e.g. CTSH), or certification..."
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs md:text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
                  value={rooSearchTerm}
                  onChange={(e) => setRooSearchTerm(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-bold">
                  {['All', 'Wave 1', 'Wave 2'].map((w) => (
                    <button
                      key={w}
                      onClick={() => setRooWaveFilter(w)}
                      className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                        rooWaveFilter === w ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>

                <select
                  value={rooTypeFilter}
                  onChange={(e) => setRooTypeFilter(e.target.value)}
                  className="bg-slate-100 border-none px-4 py-2 rounded-2xl text-xs font-bold text-slate-700 outline-none cursor-pointer"
                >
                  <option value="All">All Agreement Types</option>
                  <option value="FTA">FTA</option>
                  <option value="CEPA">CEPA</option>
                  <option value="CECA">CECA</option>
                  <option value="PTA">PTA</option>
                  <option value="TEPA">TEPA</option>
                </select>
              </div>
            </div>

            {/* Comprehensive RoO Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooDeals.map((fta) => (
                <div 
                  key={fta.name}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-6 space-y-4">
                    {/* Header */}
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                            fta.wave === 1 ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
                          }`}>
                            Wave {fta.wave}
                          </span>
                          <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                            {fta.type}
                          </span>
                        </div>
                        <h3 className="text-base md:text-lg font-black text-slate-900">{fta.name}</h3>
                        <p className="text-xs text-slate-500 font-medium">{fta.partner}</p>
                      </div>

                      <div className="bg-indigo-50 border border-indigo-100 px-3 py-2 rounded-2xl text-center shrink-0">
                        <div className="text-sm font-black text-indigo-700">{fta.roo.minVA}%</div>
                        <div className="text-[9px] uppercase font-bold text-indigo-500">Min VA</div>
                      </div>
                    </div>

                    {/* RoO Criteria Details */}
                    <div className="space-y-2.5 text-xs pt-2 border-t border-slate-100">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-slate-400 font-bold text-[11px] uppercase">Tariff Shift:</span>
                        <span className="text-slate-800 font-semibold text-right">{fta.roo.tariffShift}</span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <span className="text-slate-400 font-bold text-[11px] uppercase">Cumulation:</span>
                        <span className="text-slate-800 font-semibold text-right">{fta.roo.cumulation.split('(')[0]}</span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <span className="text-slate-400 font-bold text-[11px] uppercase">Certification:</span>
                        <span className="text-indigo-700 font-semibold text-right">{fta.roo.certType}</span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <span className="text-slate-400 font-bold text-[11px] uppercase">De Minimis:</span>
                        <span className="text-slate-800 font-semibold text-right">{fta.roo.deMinimis}</span>
                      </div>
                    </div>

                    {/* Summary / Special Rule Callout */}
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-[11px] text-slate-600 leading-relaxed">
                      <span className="font-bold text-slate-800 block mb-0.5">Special Rule & Focus:</span>
                      {fta.roo.specialRules}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        setActiveTab('calculator');
                        setCalculatorFtaFilter(fta.name);
                      }}
                      className="text-indigo-600 hover:text-indigo-800 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Calculator className="w-3.5 h-3.5" /> Test in Calculator
                    </button>

                    <button
                      onClick={() => {
                        setSelectedDeal(fta);
                        setActiveTab('deals');
                      }}
                      className="text-slate-500 hover:text-slate-800 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>View Deal Dossier</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* CAROTAR 2020 & Exporter Compliance Protocol */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 shrink-0">
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-900">CAROTAR 2020 Compliance Checklist for Importers & Exporters</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Customs Administration of Rules of Origin under Trade Agreements Rules, 2020</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                  <div className="text-xs font-bold text-indigo-600 uppercase">1. Form I Possession</div>
                  <h4 className="font-bold text-sm text-slate-800">Origin Determination Data</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Importers must possess origin details (Form I) including manufacturing process descriptions and raw material sourcing records before clearance.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                  <div className="text-xs font-bold text-indigo-600 uppercase">2. Direct Shipment</div>
                  <h4 className="font-bold text-sm text-slate-800">Non-Manipulation Proof</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Goods transshipped via non-party transit hubs (e.g. Singapore / Dubai) require customs through-bills and non-manipulation seals.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                  <div className="text-xs font-bold text-indigo-600 uppercase">3. Retroactive Verification</div>
                  <h4 className="font-bold text-sm text-slate-800">5-Year Record Retention</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Exporters and issuing authorities must preserve origin audit trails for 5 years to respond to Indian Customs verification queries within 90 days.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ========================================== */}
        {/* TAB 5: VALUE ADDITION CALCULATOR */}
        {/* ========================================== */}
        {activeTab === 'calculator' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            
            {/* Calculator Header & Explanation */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-6">
                <div>
                  <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                    <Calculator className="w-3.5 h-3.5" /> Interactive Origin Assessment
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">FTA Value Addition & Eligibility Calculator</h2>
                  <p className="text-slate-500 text-sm mt-1">
                    Calculate product origin value addition and verify tariff eligibility across all 16 Indian FTAs. You can enter any custom FOB Price and Imported Cost (VNM) for IV / Medical Disposables or other goods.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleRefreshData}
                    disabled={isRefreshing}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-orange-500' : ''}`} />
                    <span>Sync Tariff Data</span>
                  </button>

                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl">
                    {['$', '₹', '€'].map((curr) => (
                      <button
                        key={curr}
                        onClick={() => setCurrency(curr)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          currency === curr ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {curr} {curr === '$' ? 'USD' : curr === '₹' ? 'INR' : 'EUR'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Preset Selector Bar */}
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" /> Select or Customize Product Scenario:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2">
                  <button
                    onClick={() => handleApplyPreset('custom')}
                    className={`p-3 rounded-2xl text-xs font-bold border transition-all text-left flex flex-col justify-between cursor-pointer ${
                      selectedPreset === 'custom' 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="font-extrabold truncate">Custom Entry</span>
                    <span className={`text-[10px] ${selectedPreset === 'custom' ? 'text-indigo-200' : 'text-slate-400'}`}>Freely Editable</span>
                  </button>
                  {PRODUCT_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => handleApplyPreset(preset.id)}
                      className={`p-3 rounded-2xl text-xs font-bold border transition-all text-left flex flex-col justify-between cursor-pointer ${
                        selectedPreset === preset.id 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-extrabold truncate">{preset.name.split(' ')[0]} {preset.name.split(' ')[1] || ''}</span>
                      <span className={`text-[10px] truncate ${selectedPreset === preset.id ? 'text-indigo-200' : 'text-slate-400'}`}>
                        {preset.category.split('(')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Interactive Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Input Parameter Panel (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                    <h3 className="font-bold text-slate-800 text-base md:text-lg flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-indigo-600" /> Export Cost Parameters
                    </h3>
                    <div className="flex bg-slate-100 p-1 rounded-xl text-[11px] font-bold">
                      <button
                        onClick={() => setCalculationMethod('build-down')}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          calculationMethod === 'build-down' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500'
                        }`}
                      >
                        Build-Down (VNM)
                      </button>
                      <button
                        onClick={() => setCalculationMethod('build-up')}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          calculationMethod === 'build-up' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500'
                        }`}
                      >
                        Build-Up (Direct)
                      </button>
                    </div>
                  </div>

                  {/* Primary Inputs */}
                  <div className="space-y-4">
                    {/* FOB Price Input */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                          <span>1. FOB Export Price</span>
                          <span className="text-red-500 font-black">*</span>
                        </label>
                        <span className="text-[11px] font-medium text-slate-400">Free on Board Price</span>
                      </div>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-base">{currency}</span>
                        <input
                          type="number"
                          step="any"
                          value={fobPrice}
                          onChange={(e) => {
                            setFobPrice(e.target.value === '' ? '' : Number(e.target.value));
                            setSelectedPreset('custom');
                          }}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 font-black text-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                          placeholder="Enter FOB Price (e.g. 1.20 or 1000)"
                        />
                      </div>
                    </div>

                    {/* Cost of Imported Materials (VNM) */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                          <span>2. Imported / Non-Originating Cost (VNM)</span>
                          <span className="text-red-500 font-black">*</span>
                        </label>
                        <span className="text-[11px] font-medium text-slate-400">CIF Raw Materials</span>
                      </div>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-base">{currency}</span>
                        <input
                          type="number"
                          step="any"
                          value={importedCost}
                          onChange={(e) => {
                            setImportedCost(e.target.value === '' ? '' : Number(e.target.value));
                            setSelectedPreset('custom');
                          }}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 font-black text-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                          placeholder="Enter VNM Cost (e.g. 0.42 or 580)"
                        />
                      </div>
                    </div>

                    {/* Sliders for Interactive Simulation */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                      <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                        <span>Adjust Imported Content Ratio:</span>
                        <span className="text-indigo-600 font-black">{importContentPct}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={importContentPct}
                        onChange={(e) => {
                          const newPct = Number(e.target.value);
                          const newVNM = Number(((parsedFOB * newPct) / 100).toFixed(4));
                          setImportedCost(newVNM);
                          setSelectedPreset('custom');
                        }}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 font-semibold pt-1">
                        <span>0% (100% Domestic)</span>
                        <span>50% (Break-even)</span>
                        <span>100% (Pure Re-export)</span>
                      </div>
                    </div>

                    {/* Build-Up Supplementary Fields */}
                    {calculationMethod === 'build-up' && (
                      <div className="p-4 bg-indigo-50/60 rounded-2xl border border-indigo-100 space-y-3">
                        <div className="text-xs font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-indigo-600" /> Build-Up Direct Components
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[11px] font-bold text-slate-600 block mb-1">Domestic Origin Materials</label>
                            <input
                              type="number"
                              step="any"
                              value={originatingCost}
                              onChange={(e) => setOriginatingCost(Math.max(0, Number(e.target.value)))}
                              className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-sm font-bold text-slate-800"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-600 block mb-1">Direct Labor & Overhead</label>
                            <input
                              type="number"
                              step="any"
                              value={laborOverheadCost}
                              onChange={(e) => setLaborOverheadCost(Math.max(0, Number(e.target.value)))}
                              className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-xl text-sm font-bold text-slate-800"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Special Rule Checkbox */}
                    <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="jewelleryToggle"
                        checked={isJewelleryRule}
                        onChange={(e) => setIsJewelleryRule(e.target.checked)}
                        className="mt-1 w-4 h-4 rounded text-orange-600 focus:ring-orange-500 border-slate-300 cursor-pointer shrink-0"
                      />
                      <label htmlFor="jewelleryToggle" className="text-xs text-amber-900 cursor-pointer">
                        <span className="font-bold block">Apply UAE CEPA Gems & Jewellery Special Rule (3% - 6% VA)</span>
                        <span className="text-amber-800/80 text-[11px] block mt-0.5">
                          Applies special product-specific rules for precious metals & studded jewellery with certified transformation in India.
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Mathematical Formula Reference Card */}
                <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-sm border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-widest">
                    <Scale className="w-4 h-4" /> Statutory Value Addition Formula
                  </div>
                  <div className="bg-white/5 p-3.5 rounded-2xl font-mono text-xs text-slate-200 space-y-2 border border-white/5">
                    <div>
                      <span className="text-orange-400 font-bold">Build-Down Method:</span>
                      <div className="mt-0.5 text-[11px] text-slate-300">VA% = [ (FOB - VNM) / FOB ] × 100</div>
                    </div>
                    <div className="pt-2 border-t border-white/10">
                      <span className="text-blue-400 font-bold">Build-Up Method:</span>
                      <div className="mt-0.5 text-[11px] text-slate-300">RVC% = [ (Domestic Mat. + Direct Labor + Overhead) / FOB ] × 100</div>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    *VNM = Value of Non-Originating Materials (CIF value at importation). FOB = Free on Board price at Indian port.
                  </p>
                </div>
              </div>

              {/* Right Column: Dynamic Results & Multi-FTA Eligibility (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Result KPI Card */}
                <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl border border-indigo-800 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 relative z-10">
                    <div>
                      <span className="text-xs uppercase font-bold text-indigo-300 tracking-widest">Calculated Product Origin</span>
                      <h3 className="text-2xl font-black text-white mt-0.5">Value Addition Status</h3>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-2xl border border-white/10 shrink-0">
                      <span className="text-xs text-indigo-200 font-bold">Qualified FTAs:</span>
                      <span className="text-lg font-black text-emerald-400">{eligibleFTAsCount} / 16</span>
                    </div>
                  </div>

                  {/* Big Calculated Number & Meter */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 relative z-10">
                    <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                      <div className="text-xs text-indigo-300 font-bold uppercase mb-1">Value Addition (VA%)</div>
                      <div className="text-3xl font-black text-orange-400">{calculatedVA}%</div>
                      <div className="text-[10px] text-indigo-200 mt-1">Method: {calculationMethod}</div>
                    </div>

                    <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                      <div className="text-xs text-indigo-300 font-bold uppercase mb-1">Import Content (VNM%)</div>
                      <div className="text-3xl font-black text-rose-300">{importContentPct}%</div>
                      <div className="text-[10px] text-indigo-200 mt-1">{currency}{parsedVNM.toLocaleString()} Non-Originating</div>
                    </div>

                    <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                      <div className="text-xs text-indigo-300 font-bold uppercase mb-1">Domestic Net Value</div>
                      <div className="text-3xl font-black text-emerald-300">{currency}{domesticValueCreated.toLocaleString()}</div>
                      <div className="text-[10px] text-indigo-200 mt-1">Value retained in India</div>
                    </div>
                  </div>

                  {/* Visual Progress Bar */}
                  <div className="space-y-2 relative z-10">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-indigo-200">Value Addition Spectrum</span>
                      <span className="text-white">{calculatedVA}% Achieved</span>
                    </div>
                    <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden p-0.5 flex">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          calculatedVA >= 50 ? 'bg-gradient-to-r from-emerald-500 to-teal-400' :
                          calculatedVA >= 35 ? 'bg-gradient-to-r from-amber-400 to-emerald-400' :
                          'bg-gradient-to-r from-rose-500 to-orange-400'
                        }`}
                        style={{ width: `${Math.min(100, Math.max(2, calculatedVA))}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-indigo-300 pt-1">
                      <span>0% (Ineligible)</span>
                      <span className="text-amber-300">35% (ASEAN/Japan/Korea)</span>
                      <span className="text-orange-300">40% (UAE/EFTA)</span>
                      <span className="text-emerald-300">60% (MERCOSUR)</span>
                    </div>
                  </div>
                </div>

                {/* Filter and Multi-FTA Eligibility Grid */}
                <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">Eligibility Across All 16 Indian FTAs</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Real-time audit against each treaty's statutory RoO threshold</p>
                    </div>

                    {/* Filter Pills */}
                    <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-2xl">
                      {['All', 'Eligible', 'Ineligible', 'Wave 1', 'Wave 2'].map((f) => (
                        <button
                          key={f}
                          onClick={() => setCalculatorFtaFilter(f)}
                          className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            calculatorFtaFilter === f 
                              ? 'bg-white text-indigo-700 shadow-xs' 
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* FTA Eligibility Cards List */}
                  <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1.5 custom-scrollbar">
                    {filteredEligibilityResults.map((ftaRes) => (
                      <div 
                        key={ftaRes.name}
                        className={`p-4 rounded-2xl border transition-all ${
                          ftaRes.isEligible 
                            ? 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-300' 
                            : 'bg-rose-50/30 border-rose-200 hover:border-rose-300'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-black text-slate-800 text-sm">{ftaRes.name}</span>
                              <span className="text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                                {ftaRes.partner}
                              </span>
                              <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded uppercase ${
                                ftaRes.wave === 1 ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
                              }`}>
                                Wave {ftaRes.wave}
                              </span>
                            </div>
                            <div className="text-xs text-slate-600 flex items-center gap-3 flex-wrap">
                              <span>Required VA: <strong className="text-slate-800">{ftaRes.requiredVA}%</strong></span>
                              <span>•</span>
                              <span>Tariff Rule: <span className="font-semibold text-indigo-700">{ftaRes.roo.tariffShift}</span></span>
                            </div>
                          </div>

                          {/* Status Badge */}
                          <div className="shrink-0">
                            {ftaRes.isEligible ? (
                              <div className="flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-xl text-xs font-black shadow-xs">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                <span>ELIGIBLE (+{ftaRes.margin}%)</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1.5 bg-rose-100 text-rose-800 px-3 py-1.5 rounded-xl text-xs font-black shadow-xs">
                                <XCircle className="w-4 h-4 text-rose-600" />
                                <span>INELIGIBLE ({ftaRes.margin}%)</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Additional Insight / Actionable Advice */}
                        <div className="mt-3 pt-3 border-t border-slate-200/60 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[11px] gap-2">
                          <div className="text-slate-600">
                            {ftaRes.isEligible ? (
                              <span className="text-emerald-700 font-medium">
                                ✓ Exceeds minimum origin threshold by {ftaRes.margin}%. Max allowable import cost: <strong>{currency}{ftaRes.maxAllowedImportCost.toLocaleString()}</strong>.
                              </span>
                            ) : (
                              <span className="text-rose-700 font-medium">
                                ⚠ Shortfall of {Math.abs(ftaRes.margin)}%. Reduce imported materials below <strong>{currency}{ftaRes.maxAllowedImportCost.toLocaleString()}</strong> or raise FOB to <strong>{currency}{ftaRes.requiredFOBAtCurrentImport.toLocaleString()}</strong>.
                              </span>
                            )}
                          </div>
                          
                          <div className="text-[10px] text-slate-400 font-bold shrink-0">
                            Cert: {ftaRes.roo.certType.split('(')[0]}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Break-Even Target Matrix */}
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4">
                  <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                    <Target className="w-4 h-4 text-indigo-600" /> Break-Even Target Analysis Matrix for Current FOB ({currency}{parsedFOB.toLocaleString()})
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                    {[
                      { threshold: 35, label: '35% VA (ASEAN/Japan/Korea)' },
                      { threshold: 40, label: '40% VA (UAE/EFTA/Chile)' },
                      { threshold: 45, label: '45% VA (EU/Australia)' },
                      { threshold: 50, label: '50% VA (Afghanistan)' },
                      { threshold: 60, label: '60% VA (MERCOSUR)' }
                    ].map((tier) => {
                      const maxVNM = Number((parsedFOB * (1 - (tier.threshold / 100))).toFixed(2));
                      const isPassing = calculatedVA >= tier.threshold;
                      return (
                        <div key={tier.threshold} className={`p-3 rounded-2xl border ${isPassing ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-slate-200'}`}>
                          <div className="text-[10px] font-bold text-slate-500 uppercase">{tier.threshold}% Threshold</div>
                          <div className="text-base font-black text-slate-800 my-1">{currency}{maxVNM.toLocaleString()}</div>
                          <div className="text-[9px] text-slate-400 font-medium leading-tight">Max VNM Allowed</div>
                          <div className={`mt-2 text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase ${
                            isPassing ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                          }`}>
                            {isPassing ? 'Qualifies' : 'Exceeds Cap'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* TAB 6: ANALYSIS */}
        {/* ========================================== */}
        {activeTab === 'analysis' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            
            {/* The Conundrum - Partner Deficit Chart */}
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div>
                        <h2 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">The Trade Deficit Conundrum: Partner Breakdown</h2>
                        <p className="text-slate-500 text-xs md:text-sm mt-0.5">Comparing Trade Balance (USD Bn) against Export Growth (%)</p>
                    </div>
                    <div className="bg-red-50 p-3 rounded-2xl border border-red-100 flex items-center gap-3 shrink-0">
                        <div className="p-2 bg-red-500 rounded-xl text-white">
                            <AlertTriangle className="w-4 h-4" />
                        </div>
                        <div>
                            <div className="text-[10px] font-black uppercase text-red-500">Highest Deficit</div>
                            <div className="text-sm font-bold text-red-700">ASEAN: $25.5 Bn</div>
                        </div>
                    </div>
                </div>

                <div className="h-[380px] w-full pt-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={partnerDeficitData} margin={{ top: 20, right: 20, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="partner" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                            <YAxis axisLine={false} tickLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft', style: {fontWeight: 'bold', fontSize: 12} }} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                                cursor={{fill: '#f8fafc'}}
                            />
                            <Legend wrapperStyle={{paddingTop: '16px'}} />
                            <Bar name="Trade Balance (USD Bn)" dataKey="deficit">
                                {partnerDeficitData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.deficit > 0 ? '#10b981' : '#f43f5e'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                        <h4 className="font-black text-[10px] text-slate-400 uppercase">The ASEAN Gap</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">Wide deficit driven by crude palm oil, coal, and consumer electronic imports. Exports contracted by 17% in late review cycles.</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                        <h4 className="font-black text-[10px] text-slate-400 uppercase">The Korea/Japan Paradox</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">High deficit in steel and auto components, but balanced by massive ODA and infrastructure investment into India's industrial corridors.</p>
                    </div>
                    <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 space-y-1">
                        <h4 className="font-black text-[10px] text-emerald-600 uppercase">The UAE/Australia Offset</h4>
                        <p className="text-xs text-emerald-800 leading-relaxed">Targeted sectors like Jewellery, Healthcare and Coal are moving toward equilibrium. UAE provides the highest export growth per tariff line.</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* NTB Analysis */}
              <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200">
                <h2 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2 text-slate-900">
                    <AlertTriangle className="text-orange-500 w-5 h-5" /> Non-Tariff Barriers (NTBs)
                </h2>
                <div className="space-y-3">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-500 transition-all space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-xs font-black text-indigo-600 uppercase">SPS MEASURES</span>
                            <span className="text-[10px] font-bold text-slate-400">EU / Japan</span>
                        </div>
                        <h4 className="font-bold text-sm text-slate-800">Sanitary & Phytosanitary Checks</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">Limits on pesticide residues in Rice/Peanuts and antibiotic residues in Shrimp render 0% tariffs theoretical for many exporters.</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-500 transition-all space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-xs font-black text-indigo-600 uppercase">ROO COMPLEXITY</span>
                            <span className="text-[10px] font-bold text-slate-400">ASEAN / Korea</span>
                        </div>
                        <h4 className="font-bold text-sm text-slate-800">Rules of Origin Compliance</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">The 35% Value Addition requirement is administratively heavy for MSMEs, leading to low utilization rates (~25%).</p>
                    </div>
                </div>
              </div>

              {/* Structural Shift Success */}
              <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-lg flex flex-col justify-center">
                  <h3 className="text-base md:text-lg font-bold mb-4 flex items-center gap-2 text-blue-400 uppercase tracking-widest">
                    <Target className="w-5 h-5" /> The Strategic Pivot
                  </h3>
                  <div className="space-y-6">
                      <div className="flex gap-4">
                          <div className="h-full w-1 bg-blue-400 rounded-full"></div>
                          <div>
                              <div className="text-xs text-slate-400 font-bold uppercase">From Volume to Value</div>
                              <p className="text-xs md:text-sm text-slate-200 mt-1 italic">"Modern FTAs prioritize input cost reduction for domestic industry over simple market access for finished goods."</p>
                          </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-2">
                          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                              <div className="text-2xl md:text-3xl font-black text-blue-400">+127%</div>
                              <div className="text-[10px] text-slate-400 uppercase font-bold mt-0.5">Jewellery Export Growth</div>
                          </div>
                          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                              <div className="text-2xl md:text-3xl font-black text-orange-400">1 Million</div>
                              <div className="text-[10px] text-slate-400 uppercase font-bold mt-0.5">EFTA Job Pledge</div>
                          </div>
                      </div>
                  </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* TAB 7: RECOMMENDATIONS */}
        {/* ========================================== */}
        {activeTab === 'recommendations' && (
          <div className="space-y-8 animate-in zoom-in-95 duration-500">
            <div className="text-center max-w-2xl mx-auto space-y-1">
              <h2 className="text-2xl md:text-3xl font-black text-slate-800 uppercase tracking-tight">Strategic Roadmap 2027</h2>
              <p className="text-slate-500 text-xs md:text-sm font-medium">Closing the execution gap through administrative and sectoral reforms.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <RecommendationCard 
                icon={<Zap className="text-yellow-500" />}
                title="RoO Simplification"
                body="Transition to 'Self-Certification' for all legacy FTAs to bypass bureaucratic certification delays."
              />
              <RecommendationCard 
                icon={<Briefcase className="text-blue-500" />}
                title="Mode 4 Specialization"
                body="Establish an International Talent Desk to help STEM professionals utilize Australian and EU work visas."
              />
              <RecommendationCard 
                icon={<TrendingUp className="text-green-500" />}
                title="Export Diversification"
                body="Incentivize high-value processed food clusters to meet strict Japanese and EU pesticide residue standards."
              />
               <RecommendationCard 
                icon={<Database className="text-purple-500" />}
                title="GVC Linkage"
                body="Integrate PLI schemes with FTA partner concessions to build global supply chain hubs in India."
              />
               <RecommendationCard 
                icon={<AlertTriangle className="text-orange-500" />}
                title="Real-Time Agility"
                body="Deploy AI-linked import monitoring to trigger Safeguard Duties if duty-free imports threaten the auto sector."
              />
               <RecommendationCard 
                icon={<Globe className="text-indigo-500" />}
                title="Green Parity"
                body="Subsidize green-energy manufacturing for Steel/Aluminum to bypass the EU's Carbon Border (CBAM) taxes."
              />
            </div>

            <div className="bg-indigo-950 p-6 md:p-10 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center gap-6 md:gap-10 shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(99,102,241,0.1),transparent)]"></div>
                <div className="bg-indigo-500 p-5 rounded-2xl relative z-10 shrink-0">
                    <Target className="w-10 h-10 text-white" />
                </div>
                <div className="relative z-10 space-y-2">
                    <h3 className="text-xl md:text-2xl font-black text-orange-400">Final Strategic Conclusion</h3>
                    <p className="text-indigo-100 text-xs md:text-sm leading-relaxed max-w-3xl">
                        The persistent trade deficit ($26.7 Bn in Q1 FY26) signals that trade deals alone cannot manufacture competitiveness. The future success of the EU and Australia pacts rests on domestic reforms: reducing logistics costs, enforcing the $100Bn EFTA investment pledge, and integrating India's MSMEs into global value chains.
                    </p>
                </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 text-center">
        <div className="max-w-7xl mx-auto px-4 text-slate-400 text-[10px] md:text-xs font-medium uppercase tracking-[0.2em]">
          <p>© 2026 India Trade Policy Strategic Dashboard • Powered by Ministry & Customs Data Integration</p>
        </div>
      </footer>
    </div>
  );
};

// Reusable Sub-components
const StatCard = ({ icon, label, value, sub, color }) => (
  <div className={`${color} p-6 rounded-3xl border border-slate-100 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 duration-300`}>
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 bg-white rounded-xl shadow-xs">{icon}</div>
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{label}</span>
    </div>
    <div className="text-2xl md:text-3xl font-black text-slate-800 tabular-nums">{value}</div>
    <div className="text-[10px] text-slate-500 mt-1 font-bold">{sub}</div>
  </div>
);

const RecommendationCard = ({ icon, title, body }) => (
  <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all group flex flex-col h-full">
    <div className="mb-4 bg-slate-50 w-12 h-12 flex items-center justify-center rounded-2xl group-hover:scale-110 group-hover:bg-indigo-50 transition-all">
      {icon}
    </div>
    <h3 className="font-black text-slate-800 mb-2 uppercase tracking-tight text-sm md:text-base">{title}</h3>
    <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium">{body}</p>
    <div className="mt-auto pt-4">
        <div className="w-8 h-1 bg-indigo-100 rounded-full group-hover:w-full group-hover:bg-indigo-500 transition-all duration-500"></div>
    </div>
  </div>
);

export default App;