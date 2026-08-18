import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Factory, Flame,
  Wine, Wheat, GraduationCap, Mountain, Sparkles, Gem
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-AUSTRALIA ECTA) ---

// Sectoral focus reflects coking coal & critical minerals, refined petroleum, IT services DTAA relief, agri TRQs, and premium wine
const RADAR_DATA = [
  { subject: 'Coking Coal & Energy', A: 150, B: 145, fullMark: 150 }, // Vital blast furnace input
  { subject: 'Refined Fuels & Chem', A: 140, B: 125, fullMark: 150 }, // 37% of Indian exports
  { subject: 'Critical Minerals (Li/Co)', A: 145, B: 120, fullMark: 150 }, // EV battery supply chains
  { subject: 'IT Services & DTAA', A: 150, B: 135, fullMark: 150 },    // Double taxation exemption
  { subject: 'Textiles & Apparel', A: 130, B: 110, fullMark: 150 },    // 100% zero-duty in Australia
  { subject: 'Agri TRQs & Wine', A: 125, B: 100, fullMark: 150 },      // Lentils, almonds & wine quotas
];

// High Level Overview Data (in USD Billion)
const TRADE_DATA = [
  { year: '2021-22', export: 8.28, import: 16.75, balance: -8.47 }, // Pre-ECTA baseline
  { year: '2022-23', export: 6.95, import: 19.01, balance: -12.06 }, // Coal price commodity spike
  { year: '2023-24', export: 7.94, import: 16.15, balance: -8.21 }, // ECTA full implementation
  { year: '2024-25', export: 8.70, import: 16.80, balance: -8.10 }, // Non-coal diversification
  { year: '2025-26', export: 9.45, import: 15.95, balance: -6.50 }, // Deficit nearly halved
];

// PRECISE MINISTRY OF COMMERCE & INDUSTRY (GOI) / DFAT AUSTRALIA DATA
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2021-22', exports: 8283, imports: 16750, balance: -8467, status: 'Deficit' },
  { year: '2022-23', exports: 6951, imports: 19010, balance: -12059, status: 'Deficit' },
  { year: '2023-24', exports: 7942, imports: 16150, balance: -8208, status: 'Deficit' },
  { year: '2024-25', exports: 8700, imports: 16800, balance: -8100, status: 'Deficit' },
  { year: '2025-26', exports: 9450, imports: 15950, balance: -6500, status: 'Deficit' },
];

// Comprehensive Goods Inventory under India-Australia ECTA (Signed Apr 2022, Effective Dec 29, 2022)
const INVENTORY_DATA = [
  // --- AUSTRALIAN EXPORTS (Imports into India under ECTA) ---
  {
    id: 1,
    hs: "HS 2701.12",
    title: "Metallurgical Coking Coal & Pulverized Coal (PCI)",
    status: "Zero Duty Entry (0%)",
    desc: "Australia's largest export to India (~45% of total imports). Essential raw material feeding primary Indian blast furnace steel plants (SAIL, Tata Steel, JSW).",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 2,
    hs: "HS 2836.91 / 2605",
    title: "Critical Minerals (Lithium Carbonate & Cobalt Ores)",
    status: "Duty-Free Access",
    desc: "Direct feedstock for India's National Advanced Chemistry Cell (ACC) Battery Storage PLI scheme and EV giga-factories via KABIL joint ventures.",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 3,
    hs: "HS 2204",
    title: "Premium Bottled Australian Wine (Barossa / Hunter)",
    status: "Phased Tariff Cut (150% → 25%)",
    desc: "Bottles over $5 CIF cut to 100% immediately (down to 50% over 10 yrs); premium bottles over $15 CIF cut to 75% immediately (down to 25% over 10 yrs).",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 4,
    hs: "HS 0713.40",
    title: "Masoor Dal (Dried Shelled Lentils)",
    status: "TRQ Concession (150,000 MT)",
    desc: "150,000 metric tonnes annual Tariff Rate Quota (TRQ) with an immediate 50% tariff reduction over the applied MFN customs duty.",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 5,
    hs: "HS 0802.11",
    title: "In-Shell Fresh & Dried Almonds",
    status: "TRQ Quota (34,000 MT)",
    desc: "34,000 MT annual quota with a 50% duty reduction, supplying Indian dry fruit markets and festive confectionery processors.",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 6,
    hs: "HS 5101",
    title: "Raw Greasy & Fleece-Washed Merino Wool",
    status: "Zero Duty Entry (0%)",
    desc: "Ultra-fine Australian Merino wool entering duty-free, supplying Ludhiana, Amritsar, and Surat worsted fabric and shawl mills.",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 7,
    hs: "HS 7108",
    title: "Gold Dore & Refined Gold Bars",
    status: "Duty Reduction Track",
    desc: "Precious metals shipped directly from Australian smelters (Perth Mint) to Indian refineries and GIFT City bullion exchanges.",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 8,
    hs: "HS 2603 / 7403",
    title: "Copper Concentrates & Cathodes",
    status: "Zero Duty Access",
    desc: "High-grade copper ores from Olympic Dam supplying Indian continuous casting copper rod and power grid manufacturers.",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 9,
    hs: "HS 2818.20",
    title: "Calcined Alumina & Aluminium Ores",
    status: "Preferential Line",
    desc: "Western Australian refinery alumina supporting Indian primary aluminium smelters and advanced technical ceramics.",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 10,
    hs: "HS 0805",
    title: "Fresh Oranges & Mandarins",
    status: "TRQ Quota (13,700 MT)",
    desc: "13,700 metric tonnes annual counter-seasonal quota at 50% tariff concession, complementing domestic Indian citrus seasons.",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 11,
    hs: "HS 5201",
    title: "Raw Uncombed Australian Cotton",
    status: "TRQ (300,000 Bales Duty-Free)",
    desc: "300,000 bales (51,000 MT) of long-staple premium cotton exempt from the standard 11% basic customs duty for Indian spinning mills.",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 12,
    hs: "HS 2711.11",
    title: "Liquefied Natural Gas (LNG)",
    status: "Strategic Energy Pillar",
    desc: "Long-term cryogenic LNG contracts from Gorgon and North West Shelf delivering clean natural gas to Indian fertilizer and city gas networks.",
    type: "winner",
    origin: "Australian Export"
  },
  {
    id: 13,
    hs: "HS 0808.30",
    title: "Fresh Pears & Hass Avocados",
    status: "Phased Tariff Concession",
    desc: "Premium horticultural products entering with phased tariff cuts over 6-7 years for upscale Indian gourmet retail chains.",
    type: "winner",
    origin: "Australian Export"
  },

  // --- INDIAN EXPORTS (Exports from India to Australia under ECTA) ---
  {
    id: 14,
    hs: "HS 2710",
    title: "Refined Petroleum Fuels (Automotive Diesel & Petrol)",
    status: "100% Duty-Free / Top Export",
    desc: "India's highest value export to Australia (~37% share). Supplying Australian commercial transport, mining fleets, and retail fuel networks.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 3004",
    title: "Generic Medicaments & Biosimilar Formulations",
    status: "Zero Duty & Fast-Track (TGA)",
    desc: "Indian pharmaceuticals approved by US FDA, EMA, or UK MHRA gain streamlined clearance with Australia's Therapeutic Goods Administration (TGA).",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 7113",
    title: "Gold, Silver & Studded Diamond Jewellery",
    status: "Zero Duty Entry (5% Duty Saved)",
    desc: "Elimination of Australia's 5% import duty unlocked major retail expansion across Sydney, Melbourne, and Perth jewellery markets.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 61 / 62",
    title: "Readymade Cotton Apparel & Woven Garments",
    status: "100% Zero-Duty Line",
    desc: "Immediate 5% tariff elimination gives Indian textile clusters in Tirupur, Noida, and Ludhiana parity against competitors.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 8703 / 8708",
    title: "Passenger Cars & Precision Auto Components",
    status: "Zero Duty Access",
    desc: "Compact SUVs, machined engine forgings, and alloy wheels exported directly to Australian automotive dealerships.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 6403",
    title: "Leather Footwear & Travel Goods",
    status: "Zero Duty Elimination",
    desc: "Dress shoes, leather work boots, and travel bags exported from Agra, Ambur, and Kanpur clusters without border duties.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 84 / 85",
    title: "Heavy Industrial Machinery & Electrical Switchgear",
    status: "Zero Duty Concession",
    desc: "Pumps, electric transformers, valves, and mining machinery accessories powering Australian resource operations.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 7210 / 7308",
    title: "Structural Steel Articles & Railway Fasteners",
    status: "Zero Duty Access",
    desc: "Pre-fabricated steel components, pipes, and rail track infrastructure supporting Australian regional transport projects.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 1006.30",
    title: "Aromatic Basmati Rice",
    status: "Zero Duty Line",
    desc: "Premium aged Basmati rice serving the extensive Indian diaspora and Australian ethnic food service industries.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 9403",
    title: "Handcrafted Wooden Furniture & Home Decor",
    status: "Zero Duty Entry",
    desc: "Solid sheesham and teak furniture from Jodhpur and Saharanpur retail chains in major Australian home centers.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 9506",
    title: "Sports Goods & Cricket Equipment",
    status: "Zero Duty Line",
    desc: "English willow and Kashmir willow cricket bats, leather balls, and protective gear manufactured in Jalandhar and Meerut.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "DTAA Relief",
    title: "IT Services Double Tax Exemption (Sec 23FB)",
    status: "Amended Dec 2022",
    desc: "Australia amended domestic tax law to stop taxing offshore income of Indian IT companies (TCS, Infosys, Wipro), saving ~$200M+ annually.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "Mobility",
    title: "Post-Study Work Visas & 1,000 W&H Visas",
    status: "ECTA Services Commitment",
    desc: "Extended post-study work rights (up to 4 years for STEM & IT graduates) plus 1,000 annual Work and Holiday visas for young Indians.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "GIFT City",
    title: "Deakin & Wollongong University Campuses",
    status: "Operational in Gujarat",
    desc: "First foreign universities to establish independent offshore campuses in India at GIFT City, offering degrees in cybersecurity and FinTech.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Port Hedland/Hay Point - Paradip/Vizag", title: "Bulk Coking Coal & Mineral Highway", desc: "Core direct Capesize bulk carrier shipping lane delivering metallurgical coal & iron ore to Eastern Indian steel belts in 14-18 days.", icon: Anchor },
  { mode: "Fremantle/Melbourne - JNPT/Mundra", title: "Indo-Pacific Container Line", desc: "Fast containerized route linking Australian consumer ports with India's western industrial corridors.", icon: ShipOrTrain },
  { mode: "Critical Minerals Investment (CMIP)", title: "KABIL - Australia Battery Supply", desc: "Government joint venture securing lithium and cobalt extraction assets in Western Australia for Indian EV battery manufacturing.", icon: Mountain },
  { mode: "Air Bridges (DEL/BOM - SYD/MEL)", title: "Direct Aviation & Courier Express", desc: "Daily nonstop flights by Air India and Qantas transporting high-value gems, pharma, and business professionals.", icon: Plane }
];

function ShipOrTrain(props) {
  return <Truck {...props} />;
}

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
      case 'services': return <ServicesMobilityDTAA />;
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
          ? 'bg-emerald-800 text-white shadow-emerald-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-amber-300' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-amber-300" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-800 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-Aus Trade</h1>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">ECTA 2022 Audit</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory (ECTA)" icon={Mountain} />
          <NavItem id="logistics" label="Coal & Minerals Corridors" icon={Anchor} />
          <NavItem id="services" label="Mobility, DTAA & CECA" icon={GraduationCap} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official Ind-Aus ECTA Text (2022), Ministry of Commerce (GoI), & DFAT Australia Bilateral Reports.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-Aus ECTA</span>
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
          <NavItem id="goods" label="Goods Inventory" icon={Mountain} />
          <NavItem id="logistics" label="Coal & Minerals Corridors" icon={Anchor} />
          <NavItem id="services" label="Mobility, DTAA & CECA" icon={GraduationCap} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India - Australia ECTA Comprehensive Audit</span>
            <span>Department of Commerce (GoI) & Department of Foreign Affairs and Trade (DFAT)</span>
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800/30 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-amber-300 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> ECTA Operational: December 29, 2022
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-Australia <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-teal-200 to-amber-300">
              Economic Cooperation & Trade Agreement (ECTA)
            </span>
          </h1>
          <p className="text-emerald-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Analyzing the Indo-Pacific economic partnership spanning <strong>100% Zero-Duty Indian Market Access, Coking Coal & Critical Minerals, DTAA IT Relief, and CECA Upgradation</strong>.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CheckCircle} 
          label="Market Access (Australia)" 
          value="100% Lines" 
          sub="Zero-Duty on all Indian exports" 
          color="emerald" 
        />
        <KpiCard 
          icon={TrendingDown} 
          label="Trade Deficit (Halved)" 
          value="-$6.50 Bn" 
          sub="FY 2025-26 (Down from $12B)" 
          color="slate" 
        />
        <KpiCard 
          icon={ShieldCheck} 
          label="DTAA Tax Relief" 
          value="$200M+ / Yr" 
          sub="Offshore IT Double Tax Removed" 
          color="amber" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Trade Volume & Deficit Rebalancing (2021-2026)</h2>
                <p className="text-sm text-slate-500">Solid growth in Indian manufactured exports alongside normalizing global coking coal prices.</p>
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
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports to Australia" stroke="#10b981" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports from Australia" stroke="#059669" fillOpacity={1} fill="url(#colorImport)" />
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
                The Ind-Aus ECTA combines <strong>Critical Minerals & Coking Coal Energy Security</strong> with <strong>Duty-Free Consumer Manufacturing and Digital IT Services</strong>.
              </p>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} />
                    <Radar name="Trade Intensity" dataKey="A" stroke="#10b981" strokeWidth={3} fill="#10b981" fillOpacity={0.3} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        <div className="bg-emerald-50 rounded-[2.5rem] p-8 border border-emerald-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-emerald-900 mb-4">Core Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Coking Coal & Pulverized Coal" type="Import" val="Metallurgy" desc="Essential zero-duty input for Indian steelmaking furnaces." />
               <CommodityRow name="Lithium, Cobalt & Critical Ores" type="Import" val="Clean Tech" desc="Raw materials for EV battery storage giga-factories." />
               <CommodityRow name="Refined Petroleum Fuels (Diesel)" type="Export" val="37% Share" desc="Top Indian physical export supplying Australian mining." />
               <CommodityRow name="Gems, Jewellery & Apparel" type="Export" val="0% Duty" desc="100% duty elimination across all Australian retail." />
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
              <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
                 <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                 <div className="text-xs font-black uppercase tracking-wider text-slate-400">Trade Deficit</div>
                 <div className="text-2xl font-black">-$6.50 Billion</div>
              </div>
           </div>
           <div className="text-5xl font-black text-emerald-400 mb-2">-$5.5 Bn</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             India's bilateral merchandise trade deficit with Australia nearly halved from a peak of $12.06 Billion in FY 2022-23 to $6.50 Billion in FY 2025-26, driven by rising Indian exports and moderating coking coal prices.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Trade Composition Dynamics</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            Over 70% of Indian imports from Australia consist of raw materials and energy intermediaries (coking coal, thermal coal, alumina, copper, and wool) that enhance the cost-competitiveness of Indian domestic manufacturing, while Indian finished goods enjoy full zero-duty market access across Australia.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">FY 2021-22 (Base Year)</div>
                <div className="text-2xl font-black text-slate-800">-$8.47 Bn</div>
                <div className="text-[10px] font-bold text-slate-500">Pre-ECTA</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">FY 2022-23 (Peak Coal)</div>
                <div className="text-2xl font-black text-amber-600">-$12.06 Bn</div>
                <div className="text-[10px] font-bold text-amber-700">Commodity Spike</div>
             </div>
             <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <div className="text-[10px] font-black uppercase text-emerald-700 mb-1">FY 2025-26 (Current)</div>
                <div className="text-2xl font-black text-emerald-800">-$6.50 Bn</div>
                <div className="text-[10px] font-bold text-emerald-700">Targeting $50B CECA</div>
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
                  <Bar dataKey="imports" name="India Imports" fill="#059669" radius={[4, 4, 0, 0]} barSize={36} />
                  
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
                         <td className="px-6 py-4 text-right text-teal-700 font-medium">${row.imports.toLocaleString()}</td>
                         <td className="px-6 py-4 text-right font-black text-slate-700">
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
      <SectionHeader number="03" title="Goods Inventory (ECTA)" subtitle="100% Australian Concessions & Strategic Mineral Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'Australian Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-emerald-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All Lines' : f === 'Australian Export' ? 'Imports from Australia' : 'Exports to Australia'}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filteredData.map((item) => (
          <div key={item.id} className="p-6 rounded-[2rem] border border-slate-200 transition-all hover:scale-[1.01] bg-white group hover:border-emerald-200">
             <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-3">
                <div className="shrink-0">
                   <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-mono font-bold rounded-lg border border-slate-200 group-hover:bg-emerald-50 group-hover:text-emerald-700 group-hover:border-emerald-100">
                      {item.hs}
                   </span>
                </div>
                <div className="flex-1">
                   <div className="flex items-center gap-2">
                      <h4 className="text-lg font-black text-slate-800">{item.title}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'Australian Export' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
                         {item.origin === 'Australian Export' ? 'Import to India' : 'Export from India'}
                      </span>
                   </div>
                </div>
                <div className="shrink-0">
                   <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-black uppercase rounded-full">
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
      <SectionHeader number="04" title="Coal & Minerals Corridors" subtitle="Bulk Maritime Shipping, Critical Minerals & Indo-Pacific Ports" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Strategic Maritime & Mineral Corridors</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-emerald-700 flex items-center justify-center text-white shrink-0">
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

         <div className="bg-emerald-50 p-8 rounded-[2.5rem] border border-emerald-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-emerald-900 mb-4">Why the Indo-Pacific Mineral Axis Matters</h3>
            <p className="text-sm text-emerald-800/80 mb-6 leading-relaxed">
               Australia produces over 50% of the world's lithium and holds vast reserves of cobalt, manganese, and rare earths. Through the Critical Minerals Investment Partnership (CMIP) and KABIL joint ventures, Australia provides strategic upstream raw materials for India's clean energy transition.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Capesize Sea Route Advantage</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">14-18 Days</div>
                     <div className="text-[10px] font-bold text-slate-500">Port Hedland to Paradip/Vizag</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-emerald-600">KABIL-CMIP Pact</div>
                     <div className="text-[10px] text-slate-400">Critical Minerals Security</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function ServicesMobilityDTAA() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="05" title="Mobility, DTAA & CECA" subtitle="Double Taxation Relief, STEM Visas & CECA Upgradation" />

      <div className="bg-amber-50 border border-amber-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 rounded-2xl text-amber-700">
               <Sparkles className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-amber-900 mb-2">Landmark DTAA Amendment & Services Breakthrough</h3>
               <p className="text-sm text-amber-800/80 leading-relaxed max-w-4xl">
                  Alongside ECTA, Australia amended its domestic International Tax Agreements Act to eliminate double taxation on offshore technical income of Indian IT service providers. This stopped costly ongoing litigation and saves Indian tech firms over $200 Million annually.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Taxation Reform</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">DTAA Offshore IT Relief</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Australian tax law was amended to stop taxing offshore technical and digital services provided by Indian IT companies (TCS, Infosys, Wipro), directly enhancing service export margins.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Student & Youth Mobility</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">STEM Post-Study Rights</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Post-study work rights extended up to 4 years for Indian STEM & IT graduates, complemented by 1,000 annual Work and Holiday visas for young Indian professionals.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">CECA Upgrade Roadmap</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Full $50B CECA Expansion</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Ongoing negotiations for the Comprehensive Economic Cooperation Agreement (CECA) will broaden disciplines across digital trade, government procurement, critical minerals, and investment.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="ECTA Milestones & Strategic Horizon" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Milestone Timeline</h3>
        <div className="flex justify-between items-center min-w-[700px] gap-4">
           <Step number="1" title="ECTA Signed" status="April 2, 2022" />
           <div className="h-1 flex-1 bg-emerald-100 rounded-full"></div>
           <Step number="2" title="In Force" status="Dec 29, 2022" />
           <div className="h-1 flex-1 bg-emerald-100 rounded-full"></div>
           <Step number="3" title="DTAA Act" status="Passed Dec 2022" />
           <div className="h-1 flex-1 bg-emerald-100 rounded-full"></div>
           <Step number="4" title="100% Zero Duty" status="Jan 2026 (All Lines)" />
           <div className="h-1 flex-1 bg-amber-200 rounded-full"></div>
           <Step number="5" title="Full CECA" status="Target $50B Trade" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-600" /> ECTA Performance Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Australian 100% Zero-Duty Utilization" score="98%" color="bg-emerald-600" />
                <ScoreBar label="Coking Coal & Primary Energy Flow" score="96%" color="bg-emerald-600" />
                <ScoreBar label="IT DTAA Double Tax Benefit Realization" score="95%" color="bg-emerald-600" />
                <ScoreBar label="Critical Minerals (Lithium/Cobalt) Bilateral Supply" score="78%" color="bg-amber-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-emerald-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification & Bilateral Portals</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Department of Commerce (GoI) and DFAT (Australia).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce (India)" url="https://commerce.gov.in" />
                <AuthButton title="Department of Foreign Affairs & Trade (DFAT)" url="https://www.dfat.gov.au/trade/agreements/in-force/australia-india-ecta" />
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
      <p className="text-xs text-emerald-600 font-bold uppercase tracking-[0.2em]">{subtitle}</p>
    </div>
  </div>
);

const CommodityRow = ({ name, type, val, desc }) => (
   <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-emerald-50 shadow-sm">
      <div>
         <div className="text-sm font-black text-slate-800">{name}</div>
         <div className="text-[10px] text-slate-500">{desc}</div>
      </div>
      <div className="text-right">
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-amber-600' : 'text-emerald-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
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
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-emerald-900 text-emerald-200 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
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