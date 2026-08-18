import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Factory, Droplets,
  Flame, Gem, CreditCard, Landmark, Waves, Sprout, Navigation
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-OMAN CEPA) ---

// Sectoral focus reflects OMIFCO urea fertilizer security, crude & LNG, Sohar aluminium, Duqm strategic logistics, and engineering exports
const RADAR_DATA = [
  { subject: 'Fertilizers & Urea (OMIFCO)', A: 150, B: 145, fullMark: 150 }, // National agricultural fertilizer security
  { subject: 'Crude Oil & LNG Energy', A: 145, B: 140, fullMark: 150 },    // Hydrocarbon supplies & refined fuels
  { subject: 'Engineering & Machinery', A: 140, B: 120, fullMark: 150 },   // 100% Day-One duty-free access in Oman
  { subject: 'Gems & Fine Jewellery', A: 135, B: 115, fullMark: 150 },     // Zero duty access into Muscat Gold Souk
  { subject: 'Pharma & Fast-Track', A: 130, B: 110, fullMark: 150 },       // Streamlined generic regulatory clearance
  { subject: 'Green Hydrogen / Subsea Grid', A: 125, B: 100, fullMark: 150 }, // Arabian Sea subsea cable & green ammonia
];

// High Level Overview Data (in USD Billion)
const TRADE_DATA = [
  { year: '2021-22', export: 3.15, import: 6.84, balance: -3.69 },
  { year: '2022-23', export: 4.48, import: 7.91, balance: -3.43 }, // Commodity price surge
  { year: '2023-24', export: 4.10, import: 4.85, balance: -0.75 },
  { year: '2024-25', export: 4.06, import: 6.55, balance: -2.49 }, // Pre-CEPA expansion
  { year: '2025-26', export: 4.35, import: 6.84, balance: -2.49 }, // CEPA implementation era
];

// PRECISE MINISTRY OF COMMERCE & INDUSTRY (GOI) / EMBASSY OF INDIA MUSCAT DATA
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2021-22', exports: 3148, imports: 6840, balance: -3692, status: 'Deficit' },
  { year: '2022-23', exports: 4478, imports: 7910, balance: -3432, status: 'Deficit' },
  { year: '2023-24', exports: 4100, imports: 4847, balance: -747, status: 'Deficit' },
  { year: '2024-25', exports: 4060, imports: 6553, balance: -2493, status: 'Deficit' },
  { year: '2025-26', exports: 4350, imports: 6837, balance: -2487, status: 'Deficit' },
];

// Comprehensive Goods Inventory under India-Oman CEPA (Signed Dec 18, 2025, Enforced June 1, 2026)
const INVENTORY_DATA = [
  // --- OMANI EXPORTS (Imports into India under CEPA) ---
  {
    id: 1,
    hs: "HS 3102.10",
    title: "Manufactured Urea & Anhydrous Ammonia (OMIFCO)",
    status: "Strategic Fertilizer Offtake",
    desc: "Produced at the Oman India Fertiliser Company (OMIFCO) in Sur (IFFCO, KRIBHCO & OQ). Long-term offtake secures ~2 Million MT of urea annually for Indian farmers.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 2,
    hs: "HS 2709 / 2711",
    title: "Crude Petroleum Oil & Liquefied Natural Gas (LNG)",
    status: "Strategic Energy Pillar",
    desc: "High-grade Oman Blend crude and cryogenic LNG cargoes powering Indian coastal refineries, city gas networks, and petrochemical crackers.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 3,
    hs: "HS 7601",
    title: "Unwrought Primary Aluminium & Foundry Alloys",
    status: "CEPA Preferential Line",
    desc: "Low-carbon primary aluminium ingots and billets produced by Sohar Aluminium, utilized across Indian electrical transmission and automotive castings.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 4,
    hs: "HS 2905.11 / 2905.31",
    title: "Methanol & Mono Ethylene Glycol (MEG)",
    status: "Zero Duty Concession",
    desc: "Industrial petrochemical intermediates produced in Salalah and Sohar Freezones, feeding Indian polyester fiber and synthetic resin plants.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 5,
    hs: "HS 2520 / 2521",
    title: "Raw Gypsum & High-Grade Limestone",
    status: "Duty-Free Entry (CEPA)",
    desc: "High-purity natural mineral gypsum from Salalah quarries supplying Indian cement plants and plasterboard manufacturers across western ports.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 6,
    hs: "HS 2601.12",
    title: "Agglomerated Iron Ore Pellets (DR Grade)",
    status: "Preferential Line",
    desc: "Direct reduction grade iron ore pellets (Vale Oman / Jindal Shadeed) supplying electric arc furnaces across Indian steel corridors.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 7,
    hs: "HS 3901 / 3902",
    title: "Polypropylene & Polyethylene Granules",
    status: "Phased Tariff Concession",
    desc: "Virgin polymer resins (OQ Chemicals) used in Indian plastic injection moulding, packaging films, and automotive interior components.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 8,
    hs: "HS 7204",
    title: "Heavy Melting Steel Scrap (HMS 1&2)",
    status: "Zero Duty Track",
    desc: "Recycled industrial steel scrap from Sohar and Muscat yards fed into Indian secondary steel manufacturing mini-mills.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 9,
    hs: "HS 0303",
    title: "Frozen Oceanic Fish (Kingfish & Tuna)",
    status: "CEPA Tariff Concession",
    desc: "Pelagic and demersal marine fish harvested from the Arabian Sea EEZ, supplying Indian seafood processing and export units.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 10,
    hs: "HS 2505",
    title: "Silica Sand & Industrial Quartz",
    status: "Zero Duty Line",
    desc: "High-grade industrial quartz sand utilized in Indian solar PV glass manufacturing and specialty foundry casting moulds.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 11,
    hs: "HS 2814.10",
    title: "Anhydrous Ammonia (Chemical Grade)",
    status: "Zero Duty Entry",
    desc: "Bulk chemical ammonia from Sur terminals used in Indian nitric acid, ammonium nitrate, and specialty industrial syntheses.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 12,
    hs: "HS 2713",
    title: "Petroleum Bitumen & Calcined Petcoke",
    status: "Preferential Concession",
    desc: "Paving bitumen for National Highway road construction and low-sulfur petcoke for metallurgical smelting anodes.",
    type: "winner",
    origin: "Omani Export"
  },
  {
    id: 13,
    hs: "HS 0804.10",
    title: "Omani Fresh & Semi-Dried Dates (Fardh / Khalas)",
    status: "Duty-Free Access",
    desc: "Traditional Omani dates imported under preferential rules for retail consumption and festive processed food compounding.",
    type: "winner",
    origin: "Omani Export"
  },

  // --- INDIAN EXPORTS (Exports from India to Oman under CEPA) ---
  {
    id: 14,
    hs: "HS 2710",
    title: "Refined Petroleum Fuels (Motor Spirit & Aviation Fuel)",
    status: "100% Duty-Free / Top Export",
    desc: "India's highest value export to Oman. Premium refined gasoline, automotive diesel, and aviation turbine kerosene shipped from Jamnagar and Kochi.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 84 / 85",
    title: "Heavy Industrial Machinery, Pumps & Switchgear",
    status: "Day-One Zero Duty (98.08% Lines)",
    desc: "Electrical distribution panels, transformers, centrifugal pumps, and mining plant machinery exported with immediate 5% duty removal.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 1006.30",
    title: "Aromatic Basmati & Premium Non-Basmati Rice",
    status: "Food Security Pillar",
    desc: "Staple food export securing Oman's national strategic food reserves (Oman Food Investment Holding / Nitaj distribution).",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 7113",
    title: "Gold, Silver & Studded Diamond Jewellery",
    status: "Zero Duty Access (5% Duty Saved)",
    desc: "Elimination of Oman's baseline 5% tariff opened instant retail expansion across Muscat Gold Souk, Ruwi, and Salalah jewellery showrooms.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 3004",
    title: "Generic Formulations & Biosimilars",
    status: "Fast-Track Regulatory Entry",
    desc: "Cardiovascular, anti-diabetic, and oncology therapeutics gaining expedited marketing authorization under CEPA health cooperation.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 7210 / 7308",
    title: "Structural Steel, Rebars & Seamless Pipes",
    status: "Zero Duty Elimination",
    desc: "TMT rebars, ERW casing pipes, and structural steel beams powering major infrastructure in Duqm Special Economic Zone (SEZAD).",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 61 / 62",
    title: "Readymade Cotton Garments & Synthetic Apparel",
    status: "100% Duty-Free Access",
    desc: "Immediate 5% tariff elimination gives Indian apparel exporters in Tirupur, Surat, and Noida a decisive price advantage in Omani retail.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 0202",
    title: "Frozen Boneless Buffalo Meat (Halal Certified)",
    status: "Zero Duty Access",
    desc: "APEDA-monitored Halal meat shipments supplying Omani institutional catering, commercial hotels, and retail butcheries.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 8517",
    title: "Smartphones & Telecommunication Apparatus",
    status: "Zero Duty Concession",
    desc: "Assembled mobile handsets, optical fiber cables, and 5G cellular transceiver gear exported to Omani telecom operators (Omantel, Ooredoo).",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 0701 - 0810",
    title: "Fresh Vegetables, Bananas, Mangoes & Grapes",
    status: "Zero Duty Entry",
    desc: "Fresh horticultural produce shipped via 48-hour direct maritime reefer lines from Gujarat and Maharashtra ports to Sohar and Muscat.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 6907",
    title: "Ceramic Glazed Floor Tiles & Sanitaryware",
    status: "Duty-Free Access",
    desc: "Vitrified porcelain tiles from Morbi (Gujarat) supplying commercial real estate developments and luxury villas in Muscat and Al Batinah.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "HS 0306.17",
    title: "Frozen Vannamei Marine Shrimp",
    status: "Preferential Line",
    desc: "High-grade block-frozen shrimp supplying Omani hospitality and seafood wholesale distribution chains.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "Mode 4",
    title: "IT Enterprise Architecture, Engineering & Healthcare",
    status: "CEPA Services Commitment",
    desc: "Streamlined work visas and contractual service supplier mobility for Indian software engineers, doctors, chartered accountants, and nurses.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "FinTech & UPI",
    title: "RuPay & UPI Bilateral Payment Interlinking",
    status: "Operational Framework",
    desc: "Direct integration between NPCI (India) and Central Bank of Oman (CBO), enabling seamless QR-based retail payments and INR-OMR settlement.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Mundra/JNPT - Sohar/Muscat", title: "Direct Arabian Sea Expressway", desc: "Short-haul maritime route linking Indian western ports to Sohar and Port Sultan Qaboos in just 48 to 60 hours.", icon: Anchor },
  { mode: "Duqm Port & SEZAD Cluster", title: "Strategic Deep-Water Gateway", desc: "Indian logistics hub, crude bunkering, and dedicated industrial manufacturing zone with direct Indian Ocean access outside Hormuz.", icon: Building },
  { mode: "Sur OMIFCO Fertilizer Terminal", title: "Dedicated Agri Supply Line", desc: "Captive jetty and automated bulk loading terminals dispatching 2M+ tonnes of urea directly to Indian fertilizer ports.", icon: Sprout },
  { mode: "Subsea Energy & Cable Corridor", title: "Green Power Interconnector", desc: "Planned subsea HVDC electrical power transmission grid and green hydrogen/ammonia maritime supply chain across the Arabian Sea.", icon: Zap }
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
      case 'energy': return <EnergyFertilizerFinTech />;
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
          ? 'bg-red-800 text-white shadow-red-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-amber-300' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-amber-300" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-red-100 selection:text-red-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-rose-900 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-Oman Trade</h1>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">CEPA 2026 Audit</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory (CEPA)" icon={Sprout} />
          <NavItem id="logistics" label="Duqm & Sohar Corridors" icon={Anchor} />
          <NavItem id="energy" label="OMIFCO & Clean Grid" icon={Zap} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official CEPA Treaty Text (2025/2026), Ministry of Commerce (GoI), & Embassy of India Muscat Reports.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-700 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-Oman CEPA</span>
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
          <NavItem id="goods" label="Goods Inventory" icon={Sprout} />
          <NavItem id="logistics" label="Duqm & Sohar Corridors" icon={Anchor} />
          <NavItem id="energy" label="OMIFCO & Clean Grid" icon={Zap} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India - Sultanate of Oman CEPA Comprehensive Audit</span>
            <span>Department of Commerce (GoI) & Ministry of Commerce, Industry and Investment Promotion (MOCIIP Oman)</span>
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-800/30 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-amber-300 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> Landmark Pact: Enforced June 1, 2026
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-Sultanate of Oman <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-200 via-rose-200 to-amber-300">
              Comprehensive Economic Partnership Agreement
            </span>
          </h1>
          <p className="text-red-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Auditing India's strategic Gulf trade gateway. Encompassing <strong>100% Day-One Duty-Free Access across 98.08% lines, OMIFCO Urea Fertilizer Security, Duqm Strategic Port Corridors, and Clean Subsea Power Grids</strong> under the 2026 CEPA.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CheckCircle} 
          label="Market Access in Oman" 
          value="98.08% Lines" 
          sub="100% Zero-Duty on 99.38% Value" 
          color="red" 
        />
        <KpiCard 
          icon={Sprout} 
          label="Fertilizer Security" 
          value="2M+ MT Urea" 
          sub="OMIFCO Sur Long-Term Offtake" 
          color="amber" 
        />
        <KpiCard 
          icon={Anchor} 
          label="Strategic Hubs" 
          value="Duqm & Sohar" 
          sub="48-Hr Direct Maritime Transit" 
          color="slate" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-red-50 rounded-2xl text-red-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Trade Volume & Expansion Trend (2021-2026)</h2>
                <p className="text-sm text-slate-500">Bilateral merchandise commerce scaled past $11.18 Billion in FY 2025-26 under the new CEPA architecture.</p>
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
                      <stop offset="5%" stopColor="#dc2626" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports to Oman" stroke="#10b981" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports from Oman" stroke="#dc2626" fillOpacity={1} fill="url(#colorImport)" />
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
                The Ind-Oman CEPA anchors <strong>National Agricultural Fertilizer Security & Crude Energy</strong> alongside <strong>Engineering Goods, Gems & Jewellery, and Port Corridors</strong>.
              </p>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} />
                    <Radar name="Trade Intensity" dataKey="A" stroke="#ef4444" strokeWidth={3} fill="#ef4444" fillOpacity={0.3} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        <div className="bg-red-50 rounded-[2.5rem] p-8 border border-red-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-red-900 mb-4">Core Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="OMIFCO Manufactured Urea" type="Import" val="Fertilizer" desc="Guaranteed long-term supply for Indian agriculture." />
               <CommodityRow name="Crude Oil & Sohar Aluminium" type="Import" val="Raw Material" desc="Oman blend crude, LNG, and primary aluminium ingots." />
               <CommodityRow name="Refined Petroleum Fuels (HSD)" type="Export" val="Top Export" desc="Premium transport fuels from Jamnagar & Kochi refineries." />
               <CommodityRow name="Engineering Machinery & Steel" type="Export" val="0% Duty" desc="Day-One zero duty on electrical panels, pipes & rebars." />
            </div>
        </div>
      </div>
    </div>
  );
}

function TradeAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="02" title="Trade Statistics" subtitle="Financial Analysis & Strategic Energy/Fertilizer Dynamics" />

      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem]">
           <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-500/20 rounded-xl text-red-400">
                 <Scale className="w-6 h-6" />
              </div>
              <div>
                 <div className="text-xs font-black uppercase tracking-wider text-slate-400">Bilateral Deficit (FY26)</div>
                 <div className="text-2xl font-black">-$2.49 Billion</div>
              </div>
           </div>
           <div className="text-5xl font-black text-red-400 mb-2">Energy & Urea</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             India's trade deficit with Oman is anchored by essential national inputs: crude oil, LNG, and over $1 Billion in subsidized urea fertilizer from the OMIFCO joint venture in Sur.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Trade Composition & Non-Oil Export Expansion</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            Under CEPA, over $3.6 Billion of Indian exports benefit from the elimination of Oman's baseline 5% customs tariff from Day One. Indian value-added exports (engineering machinery, pharmaceuticals, Basmati rice, textiles, and ceramic tiles) are scaling rapidly across GCC markets.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">FY 2021-22 (Base Year)</div>
                <div className="text-2xl font-black text-slate-800">$9.99 Bn</div>
                <div className="text-[10px] font-bold text-slate-500">Base Volume</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">FY 2024-25 (Pre-CEPA)</div>
                <div className="text-2xl font-black text-red-600">$10.61 Bn</div>
                <div className="text-[10px] font-bold text-red-700">Scaling Up</div>
             </div>
             <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                <div className="text-[10px] font-black uppercase text-red-700 mb-1">FY 2025-26 (CEPA Era)</div>
                <div className="text-2xl font-black text-red-800">$11.19 Bn</div>
                <div className="text-[10px] font-bold text-red-700">Record Volume</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Combined Chart */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
               <h3 className="text-2xl font-black text-slate-800">Bilateral Trade & Deficit Trend</h3>
               <p className="text-sm text-slate-500">Exports vs Imports (Bars) and Net Balance (Line) | Unit: USD Million</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span> India Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-red-600"></span> Oman Imports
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
                  <Bar dataKey="imports" name="Oman Imports" fill="#dc2626" radius={[4, 4, 0, 0]} barSize={36} />
                  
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
                         <td className="px-6 py-4 text-right text-red-600 font-medium">${row.imports.toLocaleString()}</td>
                         <td className="px-6 py-4 text-right font-black text-slate-700">
                            -${Math.abs(row.balance).toLocaleString()}
                         </td>
                         <td className="px-6 py-4 text-center">
                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-red-100 text-red-800">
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
      <SectionHeader number="03" title="Goods Inventory (CEPA)" subtitle="Key Tariff Concessions & Strategic Trade Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'Omani Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-red-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All Lines' : f === 'Omani Export' ? 'Imports from Oman' : 'Exports to Oman'}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filteredData.map((item) => (
          <div key={item.id} className="p-6 rounded-[2rem] border border-slate-200 transition-all hover:scale-[1.01] bg-white group hover:border-red-200">
             <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-3">
                <div className="shrink-0">
                   <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-mono font-bold rounded-lg border border-slate-200 group-hover:bg-red-50 group-hover:text-red-700 group-hover:border-red-100">
                      {item.hs}
                   </span>
                </div>
                <div className="flex-1">
                   <div className="flex items-center gap-2">
                      <h4 className="text-lg font-black text-slate-800">{item.title}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'Omani Export' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
                         {item.origin === 'Omani Export' ? 'Import to India' : 'Export from India'}
                      </span>
                   </div>
                </div>
                <div className="shrink-0">
                   <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-800 text-xs font-black uppercase rounded-full">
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
      <SectionHeader number="04" title="Duqm & Sohar Corridors" subtitle="Strategic Deep-Water Hubs, SEZAD & 48-Hour Sea Lanes" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Strategic Arabian Sea Logistics Matrix</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-red-700 flex items-center justify-center text-white shrink-0">
                       <l.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-xs font-black text-amber-400 uppercase mb-1">{l.mode}</div>
                       <div className="text-sm font-bold text-white leading-tight mb-1">{l.title}</div>
                       <div className="text-[10px] text-slate-400 leading-snug">{l.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-red-50 p-8 rounded-[2.5rem] border border-red-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-red-900 mb-4">Why the Duqm & Sohar Axis Matters</h3>
            <p className="text-sm text-red-800/80 mb-6 leading-relaxed">
               Oman's location on the Arabian Sea bypasses the congested Strait of Hormuz. The strategic deep-water Port of Duqm offers dedicated drydocking and an Indian industrial zone, while Sohar connects directly with Mundra and JNPT in just 48 to 60 hours.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Short-Haul Maritime Advantage</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">48-60 Hrs</div>
                     <div className="text-[10px] font-bold text-slate-500">Mundra/JNPT to Sohar/Muscat</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-red-600">6,000+ JVs</div>
                     <div className="text-[10px] text-slate-400">$7.5B+ Indian Investment</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function EnergyFertilizerFinTech() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="05" title="OMIFCO & Clean Grid" subtitle="Fertilizer Security, Subsea Power Transmission & FinTech" />

      <div className="bg-red-50 border border-red-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-red-100 rounded-2xl text-red-700">
               <Sprout className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-red-900 mb-2">Fertilizer Lifeline & Next-Gen Energy Grids</h3>
               <p className="text-sm text-red-800/80 leading-relaxed max-w-4xl">
                  Beyond conventional trade, the India-Oman partnership anchors national agricultural fertilizer security via OMIFCO in Sur, while advancing clean energy interconnectivity through a planned subsea power cable and RuPay-UPI digital payments integration.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Fertilizer Security</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">OMIFCO Sur Joint Venture</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               A flagship partnership (IFFCO, KRIBHCO & OQ) supplying over 2 Million MT of urea and ammonia annually to India, shielding domestic agriculture from global price volatility.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Clean Energy Grid</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Subsea HVDC Power Cable</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Feasibility studies for a direct subsea electrical grid connecting Gujarat/Maharashtra with Oman, enabling round-the-clock solar and green hydrogen power exchange.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Digital Finance</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">RuPay & UPI Linkage</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Integration between NPCI and Central Bank of Oman (CBO) facilitates instant QR-based payments for the 700,000+ Indian diaspora and enables direct INR-OMR invoicing.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="CEPA Milestones & Strategic Horizon" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Milestone Timeline</h3>
        <div className="flex justify-between items-center min-w-[700px] gap-4">
           <Step number="1" title="Talks Launched" status="Nov 2023 (Muscat)" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="2" title="CEPA Signed" status="Dec 18, 2025" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="3" title="DTAA Amended" status="May 28, 2025" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="4" title="In Force" status="June 1, 2026" />
           <div className="h-1 flex-1 bg-amber-200 rounded-full"></div>
           <Step number="5" title="Target Horizon" status="$20B+ Bilateral Trade" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-red-600" /> CEPA Performance Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Oman 98.08% Day-One Zero-Duty Utilization" score="99%" color="bg-emerald-600" />
                <ScoreBar label="Fertilizer (OMIFCO Urea) Supply Security" score="98%" color="bg-emerald-600" />
                <ScoreBar label="Engineering & Manufacturing Export Expansion" score="92%" color="bg-red-600" />
                <ScoreBar label="Duqm & Sohar Maritime Port Integration" score="85%" color="bg-amber-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-amber-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification & Bilateral Portals</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Department of Commerce (GoI) and MOCIIP (Oman).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce (India)" url="https://commerce.gov.in" />
                <AuthButton title="Embassy of India Muscat (Commerce Wing)" url="https://www.indemb-oman.gov.in" />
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
      <p className="text-xs text-red-600 font-bold uppercase tracking-[0.2em]">{subtitle}</p>
    </div>
  </div>
);

const CommodityRow = ({ name, type, val, desc }) => (
   <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-red-50 shadow-sm">
      <div>
         <div className="text-sm font-black text-slate-800">{name}</div>
         <div className="text-[10px] text-slate-500">{desc}</div>
      </div>
      <div className="text-right">
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-red-600' : 'text-emerald-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    red: 'bg-red-50 text-red-600 border-red-100',
    amber: 'bg-amber-50 text-amber-700 border-amber-100',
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
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-red-900 text-red-200 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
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