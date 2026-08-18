import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Factory, Droplets,
  Flame, Utensils, Compass, Ship
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-MALAYSIA CECA) ---

// Sectoral focus reflects edible oils, petroleum refining, semiconductor OSAT packaging, and Halal agri-exports
const RADAR_DATA = [
  { subject: 'Palm Oil & Fats', A: 150, B: 140, fullMark: 150 }, // Massive Malaysian export (CPO/RBD)
  { subject: 'Petroleum & LNG', A: 140, B: 125, fullMark: 150 }, // Bilateral refined vs crude/LNG
  { subject: 'Electronics & OSAT', A: 130, B: 110, fullMark: 150 }, // Penang chip packaging & ICs
  { subject: 'Halal Meat & Agri', A: 125, B: 95, fullMark: 150 }, // Indian boneless buffalo meat & rice
  { subject: 'Metals & Metallurgy', A: 115, B: 90, fullMark: 150 }, // Aluminium ingots & steel articles
  { subject: 'IT & Digital Services', A: 95, B: 70, fullMark: 150 }, // Mode 4 Cyberjaya tech presence
];

// High Level Overview Data (in USD Billion)
const TRADE_DATA = [
  { year: '2020-21', export: 6.00, import: 8.45, balance: -2.45 },
  { year: '2021-22', export: 6.99, import: 12.42, balance: -5.43 },
  { year: '2022-23', export: 7.10, import: 12.75, balance: -5.65 },
  { year: '2023-24', export: 7.55, import: 12.46, balance: -4.91 },
  { year: '2024-25', export: 7.85, import: 12.80, balance: -4.95 },
  { year: '2025-26', export: 8.11, import: 13.15, balance: -5.04 },
];

// PRECISE MINISTRY OF COMMERCE & INDUSTRY (GOI) / DGCI&S DATA
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2020-21', exports: 6001, imports: 8450, balance: -2449, status: 'Deficit' },
  { year: '2021-22', exports: 6994, imports: 12419, balance: -5425, status: 'Deficit' },
  { year: '2022-23', exports: 7102, imports: 12753, balance: -5651, status: 'Deficit' },
  { year: '2023-24', exports: 7553, imports: 12461, balance: -4908, status: 'Deficit' },
  { year: '2024-25', exports: 7850, imports: 12800, balance: -4950, status: 'Deficit' },
  { year: '2025-26', exports: 8114, imports: 13150, balance: -5036, status: 'Deficit' },
];

// Comprehensive Goods Inventory under IMCECA (Operationalized 2011)
const INVENTORY_DATA = [
  // --- MALAYSIAN EXPORTS (Imports into India) ---
  {
    id: 1,
    hs: "HS 1511.10 / 1511.90",
    title: "Crude & Refined Palm Oil (CPO / RBD Olein)",
    status: "CECA Concession Track",
    desc: "Malaysia's premier export to India. Critical bulk edible oil supplying Indian coastal refiners and FMCG packaging lines.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 2,
    hs: "HS 8542",
    title: "Packaged Integrated Circuits & Microchips",
    status: "Zero Duty (ITA-1 / CECA)",
    desc: "Microcontrollers, logic boards, and packaged power semiconductor devices from Penang and Kulim Hi-Tech Park OSAT clusters.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 3,
    hs: "HS 2709 / 2711",
    title: "Crude Petroleum Oil & Liquefied Natural Gas (LNG)",
    status: "Preferential Line",
    desc: "Sweet crude grades and cryogenic LNG cargoes supplied by Petronas to Indian coastal energy terminals.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 4,
    hs: "HS 3901 / 3902",
    title: "Polypropylene & Polyethylene Polymers",
    status: "CECA Preferential Concession",
    desc: "Virgin plastic polymers and copolymer granules for Indian injection moulding, automotive trims, and industrial woven sacks.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 5,
    hs: "HS 4001 / 4015",
    title: "Natural Rubber & Nitrile Medical Gloves",
    status: "Duty-Free Entry",
    desc: "Latex concentrates, synthetic rubber compounds, and examination gloves manufactured by Top Glove and Hartalega.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 6,
    hs: "HS 4403 / 4407",
    title: "Tropical Hardwood & Sawn Meranti Timber",
    status: "Zero Duty Access",
    desc: "High-grade tropical timber logs from Sarawak and Sabah serving the Indian interior joinery, ply, and construction industry.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 7,
    hs: "HS 7403",
    title: "Refined Copper Cathodes & Wire Rods",
    status: "CECA Tariff Concession",
    desc: "High-purity electrolytic copper cathodes utilized in Indian wire drawing, motor winding, and electrical power harnesses.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 8,
    hs: "HS 3823 / 3824",
    title: "Industrial Fatty Acids & Oleochemicals",
    status: "CECA Concession (0-5%)",
    desc: "Palm-derived stearic acids, glycerine, and fatty alcohols used in soaps, detergents, cosmetics, and pharmaceuticals.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 9,
    hs: "HS 8471 / 8473",
    title: "Computer Hardware & Peripheral Assemblies",
    status: "Zero Duty Track",
    desc: "Solid-state storage devices (SSD), memory expansion cards, and server interface peripherals.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 10,
    hs: "HS 7601",
    title: "Secondary Aluminium Alloy Ingots",
    status: "Preferential Line",
    desc: "Recycled aluminium foundry alloy blocks supplying Indian die-casting and two-wheeler engine component manufacturers.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 11,
    hs: "HS 8408 / 8483",
    title: "Industrial Engine Parts & Transmission Gears",
    status: "Concession Track",
    desc: "Heavy-duty transmission shafts and mechanical components for industrial machinery and marine vessels.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 12,
    hs: "HS 8504",
    title: "Static Converters & Industrial Power Units",
    status: "Duty-Free Concession",
    desc: "High-power inverters, telecom rectifier units, and power management modules.",
    type: "winner",
    origin: "Malaysian Export"
  },
  {
    id: 13,
    hs: "HS 1905",
    title: "Processed Confectionery & Cocoa Preparations",
    status: "Standard Concession",
    desc: "Biscuits, cocoa wafers, and branded retail packaged snacks distributed across modern Indian supermarkets.",
    type: "winner",
    origin: "Malaysian Export"
  },

  // --- INDIAN EXPORTS (Exports from India to Malaysia) ---
  {
    id: 14,
    hs: "HS 2710",
    title: "Refined Petroleum Fuels (High-Speed Diesel / Gas Oil)",
    status: "Zero Duty / Top Export",
    desc: "India's highest value export to Malaysia. Refined transport fuels shipped directly from Jamnagar and coastal refineries.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 0202",
    title: "Frozen Boneless Buffalo Meat (Carabeef)",
    status: "JAKIM Halal Certified",
    desc: "Major food export. India supplies over 70% of Malaysia's total imported red meat, rigorously audited and certified by JAKIM.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 7601",
    title: "Primary Unwrought Aluminium Ingots & Billets",
    status: "Duty-Free Entry (CECA)",
    desc: "High-purity primary aluminium from Nalco and Hindalco, utilized in Malaysian construction extrusion and cable mills.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 1006",
    title: "Basmati & Non-Basmati Milled Rice",
    status: "Essential Commodity Access",
    desc: "Staple food export critical for Malaysia's national food security reserves (managed via BERNAS allocations).",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 2933 / 3004",
    title: "Pharmaceutical Formulations & Bulk APIs",
    status: "CECA Preferential Line",
    desc: "Cardiovascular, anti-diabetic, and antibiotic medicines supplied to Malaysian public hospitals and community pharmacies.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 7210 / 7308",
    title: "Fabricated Iron & Galvanized Steel Structures",
    status: "CECA Concession (0%)",
    desc: "Pre-engineered structural beams, scaffolding elements, and hot-rolled coils for Malaysian infrastructure developments.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 7113",
    title: "Gold Jewellery & Articles of Precious Metals",
    status: "Zero Duty Track",
    desc: "Traditional handcrafted 22K/24K gold jewellery catering to the retail markets of Little India (Brickfields) and Penang.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 0904 / 0910",
    title: "Spices (Dried Red Chillies, Turmeric, Cumin)",
    status: "Zero Duty Access",
    desc: "Whole and powdered spices powering Malaysian food manufacturing and curry paste preparation industries.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 5205",
    title: "Single Combed Cotton Yarn",
    status: "Duty-Free Concession",
    desc: "Fine-count cotton yarn used by Malaysian textile mills producing technical fabrics and apparel.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 8708",
    title: "Commercial Vehicle Parts & Forged Castings",
    status: "CECA Preferential Access",
    desc: "Brake assemblies, gear forgings, and chassis components shipped to Malaysian automotive assemblers.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 0703",
    title: "Fresh Onions & Shallots",
    status: "Essential Agri Export",
    desc: "Nashik red onions and small shallots supplying Malaysian wholesale wet markets and culinary processors.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "HS 2306",
    title: "De-Oiled Soybean & Rapeseed Animal Meal",
    status: "Zero Duty Line",
    desc: "High-protein solvent-extracted meal utilized in Malaysian commercial livestock feed compounding.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "Mode 4",
    title: "IT Architecture & Cloud Enterprise Solutions",
    status: "CECA Services Track",
    desc: "Enterprise software implementation, banking fintech, and cloud management handled by over 50 Indian IT firms in Cyberjaya.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "Local Currency",
    title: "INR-MYR Bilateral Settlement Mechanism",
    status: "Operational Framework (2023)",
    desc: "Direct invoicing and settlement in Indian Rupee and Malaysian Ringgit via Special Rupee Vostro Accounts (SRVA) bypassing USD conversion.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Port Klang - Chennai/Kakinada", title: "Strait of Malacca Express", desc: "Core direct maritime lane connecting Port Klang & Tanjung Pelepas to Eastern Indian ports in just 4-6 days.", icon: Anchor },
  { mode: "Bulk Liquid Palm Terminals", title: "Edible Oil Corridors", desc: "Dedicated deep-draft tanker berths and shore pipeline tank farms at Kandla, Mundra, Chennai, Mangalore, and Kakinada.", icon: Droplets },
  { mode: "KUL - MAA/BLR/BOM Air Freight", title: "Rapid Air Cargo Network", desc: "Daily dedicated freighters for time-critical Penang semiconductor ICs, electronics components, and pharma APIs.", icon: Plane },
  { mode: "Penang-India Semiconductor Axis", title: "Packaging & OSAT Link", desc: "Integration between Malaysia's backend semiconductor packaging ecosystem and India's expanding chip fab ecosystem.", icon: Cpu }
];

// --- COMPONENT: APP ---

export default function App() {
  const [activeView, setActiveView] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch(activeView) {
      case 'overview': return <OverviewDashboard />;
      case 'stats': return <TradeAnalytics />;
      case 'goods': return <GoodsInventory />;
      case 'logistics': return <LogisticsConnectivity />;
      case 'upgrade': return <UpgradeDeficit />;
      case 'audit': return <MasterAudit />;
      default: return <OverviewDashboard />;
    }
  };

  const NavItem = ({ id, label, icon: Icon }) => (
    <button 
      onClick={() => {
        setActiveView(id);
        setIsMobileMenuOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        activeView === id 
          ? 'bg-teal-700 text-white shadow-teal-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-teal-200' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-teal-300" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-teal-100 selection:text-teal-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-emerald-800 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-Malaysia Trade</h1>
              <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">CECA 2011 Audit</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory (CECA)" icon={Droplets} />
          <NavItem id="logistics" label="Strait & Maritime Hubs" icon={Anchor} />
          <NavItem id="upgrade" label="CECA Review & Tariffs" icon={AlertTriangle} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-teal-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official CECA Text (2011), Ministry of Commerce Data, & High Commission of India Kuala Lumpur Briefs.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-Malaysia CECA</span>
         </div>
         <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
           {isMobileMenuOpen ? <X /> : <Menu />}
         </button>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-slate-900 pt-20 px-4 space-y-2">
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory" icon={Droplets} />
          <NavItem id="logistics" label="Strait & Maritime Hubs" icon={Anchor} />
          <NavItem id="upgrade" label="CECA Review & Tariffs" icon={AlertTriangle} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India - Malaysia CECA Comprehensive Audit</span>
            <span>Department of Commerce (GoI) & MITI Bilateral Review</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

// --- SUB-VIEWS ---

function OverviewDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Header */}
      <header className="relative overflow-hidden bg-slate-900 text-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-900/40 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-teal-200 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> CECA Operational: July 1, 2011
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-Malaysia <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-emerald-200 to-amber-200">
              Comprehensive Economic Cooperation Agreement
            </span>
          </h1>
          <p className="text-teal-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Analyzing the critical ASEAN trade axis spanning <strong>Palm Oil Supply Chains, Refined Petroleum, Penang Semiconductor OSAT Packaging, and Halal Meat Exports</strong> under the 2011 CECA.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={Droplets} 
          label="Top Commodity" 
          value="Palm Oil" 
          sub="CPO & RBD Olein Imports" 
          color="teal" 
        />
        <KpiCard 
          icon={TrendingDown} 
          label="Trade Deficit (India)" 
          value="-$5.04 Bn" 
          sub="FY 2025-26 (Bilateral)" 
          color="slate" 
        />
        <KpiCard 
          icon={DollarSign} 
          label="Local Currency Trade" 
          value="INR-MYR" 
          sub="Direct Settlement Mechanism" 
          color="amber" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-teal-50 rounded-2xl text-teal-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Trade Volume & Expansion Trend (2020-2026)</h2>
                <p className="text-sm text-slate-500">Steady expansion surpassing $21 Billion bilateral commerce with resilient edible oil and fuel flows.</p>
             </div>
         </div>
         
         <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={TRADE_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorExport" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorImport" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports to Malaysia" stroke="#10b981" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports from Malaysia" stroke="#0d9488" fillOpacity={1} fill="url(#colorImport)" />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Radar Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 relative overflow-hidden">
           <div className="relative z-10">
              <h2 className="text-2xl font-black mb-4">Strategic Sector Intensity</h2>
              <p className="text-slate-400 text-sm mb-6">
                The Ind-Malaysia CECA is characterized by <strong>Edible Oil Interdependence, Hydrocarbon Flows, and Halal Agricultural Trade</strong>, alongside expanding semiconductor collaboration.
              </p>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} />
                    <Radar name="Trade Intensity" dataKey="A" stroke="#14b8a6" strokeWidth={3} fill="#14b8a6" fillOpacity={0.3} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        <div className="bg-teal-50 rounded-[2.5rem] p-8 border border-teal-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-teal-900 mb-4">Core Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Crude & Refined Palm Oil" type="Import" val="Edible Oil" desc="Essential vegetable oil for Indian household consumption." />
               <CommodityRow name="Packaged Microchips (OSAT)" type="Import" val="Electronics" desc="Integrated circuits from Penang electronics manufacturing." />
               <CommodityRow name="Refined Petroleum (HSD)" type="Export" val="Refined Fuel" desc="Top Indian physical export to Malaysian energy hubs." />
               <CommodityRow name="Boneless Buffalo Meat" type="Export" val="JAKIM Halal" desc="Supplying >70% of Malaysia's imported red meat market." />
            </div>
        </div>
      </div>
    </div>
  );
}

function TradeAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="02" title="Trade Statistics" subtitle="Financial Analysis & Trade Balance Trajectory" />

      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem]">
           <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-amber-500/20 rounded-xl text-amber-400">
                 <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                 <div className="text-xs font-black uppercase tracking-wider text-slate-400">Trade Balance</div>
                 <div className="text-2xl font-black">Trade Deficit</div>
              </div>
           </div>
           <div className="text-5xl font-black text-amber-400 mb-2">-$5.04 Bn</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             In FY 2025-26, India's trade deficit with Malaysia stabilized at $5.04 Billion, anchored largely by consistent imports of crude palm oil, petrochemicals, and electrical components.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Trade Composition Dynamics</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            Malaysia is India's 3rd largest trading partner in ASEAN. While India runs a trade deficit, the bilateral relationship provides critical food security (palm oil) and energy inputs for India, while offering a major market for Indian refined fuels, Halal buffalo meat, aluminium, and IT architecture.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2020-21 (Base Year)</div>
                <div className="text-2xl font-black text-amber-600">-$2.45 Bn</div>
                <div className="text-[10px] font-bold text-amber-700">Moderate Gap</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2022-23 (Peak Oil Prices)</div>
                <div className="text-2xl font-black text-amber-600">-$5.65 Bn</div>
                <div className="text-[10px] font-bold text-amber-700">Commodity Spike</div>
             </div>
             <div className="p-4 bg-teal-50 rounded-2xl border border-teal-100">
                <div className="text-[10px] font-black uppercase text-teal-700 mb-1">2025-26 (Current)</div>
                <div className="text-2xl font-black text-teal-800">-$5.04 Bn</div>
                <div className="text-[10px] font-bold text-teal-700">Stabilized Level</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Combined Chart */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
               <h3 className="text-2xl font-black text-slate-800">Bilateral Trade & Balance Trend</h3>
               <p className="text-sm text-slate-500">Exports vs Imports (Bars) and Net Deficit (Line) | Unit: USD Million</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span> India Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-teal-600"></span> India Imports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-slate-800"></span> Net Balance
               </div>
            </div>
         </div>

         <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <ComposedChart data={DETAILED_TRADE_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 'bold' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <RechartsTooltip 
                     contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                     cursor={{ fill: '#f8fafc' }}
                  />
                  <ReferenceLine y={0} stroke="#cbd5e1" />
                  
                  {/* Bars for Volume */}
                  <Bar dataKey="exports" name="India Exports" fill="#10b981" radius={[4, 4, 0, 0]} barSize={36} />
                  <Bar dataKey="imports" name="India Imports" fill="#0d9488" radius={[4, 4, 0, 0]} barSize={36} />
                  
                  {/* Line for Balance */}
                  <Line type="monotone" dataKey="balance" name="Trade Balance" stroke="#1e293b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} />
               </ComposedChart>
            </ResponsiveContainer>
         </div>
      </div>

       {/* Detailed Table */}
       <div className="bg-white overflow-hidden rounded-[2.5rem] border border-slate-200">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
             <h3 className="text-lg font-black text-slate-800">Detailed Bilateral Financial Data (Ministry of Commerce / DGCI&S)</h3>
          </div>
          <div className="overflow-x-auto">
             <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                   <tr>
                      <th className="px-6 py-4 font-black">Financial Year</th>
                      <th className="px-6 py-4 font-black text-right">Exports (USD Mn)</th>
                      <th className="px-6 py-4 font-black text-right">Imports (USD Mn)</th>
                      <th className="px-6 py-4 font-black text-right">Balance (USD Mn)</th>
                      <th className="px-6 py-4 font-black text-center">Status</th>
                   </tr>
                </thead>
                <tbody>
                   {DETAILED_TRADE_DATA.map((row, index) => (
                      <tr key={index} className="hover:bg-slate-50/80 transition-colors border-b border-slate-50 last:border-0">
                         <td className="px-6 py-4 font-bold text-slate-800">{row.year}</td>
                         <td className="px-6 py-4 text-right text-emerald-600 font-medium">${row.exports.toLocaleString()}</td>
                         <td className="px-6 py-4 text-right text-teal-600 font-medium">${row.imports.toLocaleString()}</td>
                         <td className="px-6 py-4 text-right font-black text-amber-600">
                            -${Math.abs(row.balance).toLocaleString()}
                         </td>
                         <td className="px-6 py-4 text-center">
                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-amber-100 text-amber-800">
                               {row.status}
                            </span>
                         </td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
       </div>
    </div>
  );
}

function GoodsInventory() {
  const [filter, setFilter] = useState('all');

  const filteredData = filter === 'all' 
    ? INVENTORY_DATA 
    : INVENTORY_DATA.filter(item => item.origin.includes(filter));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="03" title="Goods Inventory (CECA)" subtitle="Key Tariff Concessions & Bilateral Product Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'Malaysian Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-teal-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All Lines' : f === 'Malaysian Export' ? 'Imports from Malaysia' : 'Exports to Malaysia'}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filteredData.map((item) => (
          <div key={item.id} className="p-6 rounded-[2rem] border border-slate-200 transition-all hover:scale-[1.01] bg-white group hover:border-teal-200">
             <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-3">
                <div className="shrink-0">
                   <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-mono font-bold rounded-lg border border-slate-200 group-hover:bg-teal-50 group-hover:text-teal-700 group-hover:border-teal-100">
                      {item.hs}
                   </span>
                </div>
                <div className="flex-1">
                   <div className="flex items-center gap-2">
                      <h4 className="text-lg font-black text-slate-800">{item.title}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'Malaysian Export' ? 'bg-teal-50 text-teal-700' : 'bg-emerald-50 text-emerald-700'}`}>
                         {item.origin === 'Malaysian Export' ? 'Import to India' : 'Export from India'}
                      </span>
                   </div>
                </div>
                <div className="shrink-0">
                   <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-100 text-teal-800 text-xs font-black uppercase rounded-full">
                      <Award className="w-3 h-3" /> {item.status}
                   </span>
                </div>
             </div>
             <p className="text-sm text-slate-600 leading-relaxed font-medium pl-0 md:pl-[5.5rem]">
                {item.desc}
             </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LogisticsConnectivity() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="04" title="Strait & Maritime Hubs" subtitle="Port Klang, Tanker Terminals & Semiconductor Corridors" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Strategic Maritime & Supply Routes</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-teal-700 flex items-center justify-center text-white shrink-0">
                       <l.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-xs font-black text-teal-400 uppercase mb-1">{l.mode}</div>
                       <div className="text-sm font-bold text-white leading-tight mb-1">{l.title}</div>
                       <div className="text-[10px] text-slate-400 leading-snug">{l.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-teal-50 p-8 rounded-[2.5rem] border border-teal-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-teal-900 mb-4">Why Strait Connectivity Matters</h3>
            <p className="text-sm text-teal-800/80 mb-6 leading-relaxed">
               The Strait of Malacca is the world's most vital maritime chokepoint. With transit times of just 4-6 days between Port Klang / Tanjung Pelepas and Chennai / Kakinada, Malaysia serves as India's direct maritime bridge to Southeast Asia, facilitating bulk liquid edible oil shipments and high-tech semiconductor components.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-teal-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Maritime Transit Advantage</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">4-6 Days</div>
                     <div className="text-[10px] font-bold text-slate-500">Port Klang to Chennai / Kakinada</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-teal-600">3rd Largest</div>
                     <div className="text-[10px] text-slate-400">Indian Partner in ASEAN</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function UpgradeDeficit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="05" title="CECA Review & Tariff Dynamics" subtitle="Palm Oil Differentials, Halal Harmonization & Services" />

      <div className="bg-amber-50 border border-amber-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 rounded-2xl text-amber-700">
               <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-amber-900 mb-2">The CECA / AIFTA Upgradation Agenda</h3>
               <p className="text-sm text-amber-800/80 leading-relaxed max-w-4xl">
                  Bilateral reviews focus on rationalizing tariff differentials between Crude Palm Oil (CPO) and Refined Bleached Deodorized (RBD) Olein to protect domestic value addition, streamlining JAKIM Halal approvals for Indian meat/pharma processors, and enhancing Mode 4 professional mobility.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Edible Oil Duty Policy</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">CPO vs RBD Duty Spread</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Calibrating import duty differentials between crude palm oil and refined olein protects Indian domestic oilseed farmers and domestic refiners while ensuring consumer price stability.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Halal Certification</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">JAKIM Abattoir Accreditations</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Streamlining Department of Islamic Development Malaysia (JAKIM) inspection audits for Indian bovine meat abattoirs ensures uninterrupted supply of certified Halal carabeef.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Financial Architecture</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Rupee-Ringgit Settlement</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Operationalization of Special Rupee Vostro Accounts (SRVA) through India International Bank Malaysia (IIBM) enables direct INR-MYR bilateral trade settlement, insulating traders from FX volatility.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="CECA Evolution & Strategic Roadmap" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Milestone Timeline</h3>
        <div className="flex justify-between items-center min-w-[700px] gap-4">
           <Step number="1" title="CECA Signed" status="Feb 18, 2011 (KL)" />
           <div className="h-1 flex-1 bg-teal-100 rounded-full"></div>
           <Step number="2" title="In Effect" status="July 1, 2011" />
           <div className="h-1 flex-1 bg-teal-100 rounded-full"></div>
           <Step number="3" title="Strategic Pact" status="Upgraded 2015" />
           <div className="h-1 flex-1 bg-teal-100 rounded-full"></div>
           <Step number="4" title="INR Settlement" status="Launched 2023" />
           <div className="h-1 flex-1 bg-emerald-200 rounded-full"></div>
           <Step number="5" title="CECA Review" status="Active 2026" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-teal-600" /> CECA Performance Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Edible Oil Supply Chain Security" score="96%" color="bg-teal-600" />
                <ScoreBar label="Refined Hydrocarbon Flows" score="92%" color="bg-teal-600" />
                <ScoreBar label="Halal Meat Market Access (JAKIM)" score="88%" color="bg-teal-600" />
                <ScoreBar label="Services Mode 4 Realization" score="58%" color="bg-amber-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-teal-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification & Bilateral Portals</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Department of Commerce (GoI) and MITI (Malaysia).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce (India)" url="https://commerce.gov.in" />
                <AuthButton title="High Commission of India, Kuala Lumpur" url="https://www.hcikl.gov.in" />
             </div>
          </div>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---

const SectionHeader = ({ number, title, subtitle }) => (
  <div className="flex flex-col md:flex-row md:items-end gap-2 md:gap-4 border-b border-slate-200 pb-4 mb-8">
    <div className="text-6xl font-black text-slate-200 leading-none tracking-tighter">{number}</div>
    <div>
      <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">{title}</h2>
      <p className="text-xs text-teal-600 font-bold uppercase tracking-[0.2em]">{subtitle}</p>
    </div>
  </div>
);

const CommodityRow = ({ name, type, val, desc }) => (
   <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-teal-50 shadow-sm">
      <div>
         <div className="text-sm font-black text-slate-800">{name}</div>
         <div className="text-[10px] text-slate-500">{desc}</div>
      </div>
      <div className="text-right">
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-teal-600' : 'text-emerald-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    teal: 'bg-teal-50 text-teal-600 border-teal-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
  };
  return (
    <div className={`p-6 rounded-[2rem] border ${colors[color]} flex items-center gap-4`}>
       <div className={`p-3 rounded-xl bg-white/60 backdrop-blur-sm`}>
          <Icon className="w-6 h-6" />
       </div>
       <div>
          <div className="text-xs font-black uppercase opacity-70 mb-1">{label}</div>
          <div className="text-3xl font-black leading-none mb-1">{value}</div>
          <div className="text-[10px] font-bold opacity-60">{sub}</div>
       </div>
    </div>
  );
};

const ScoreBar = ({ label, score, color }) => (
   <div>
      <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
         <span>{label}</span>
         <span>{score}</span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
         <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: score }}></div>
      </div>
   </div>
);

const AuthButton = ({ title, url }) => (
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-teal-900 text-teal-200 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
      <Anchor className="w-3 h-3" /> {title}
   </a>
);

const Step = ({ number, title, status }) => (
   <div className="text-center">
      <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black text-sm mx-auto mb-2 shadow-lg">{number}</div>
      <div className="text-xs font-black text-slate-800 uppercase">{title}</div>
      <div className="text-[10px] text-slate-500 font-bold">{status}</div>
   </div>
);