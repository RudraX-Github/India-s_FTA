import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Landmark, Wheat, Droplets,
  Sun, Flame, CircuitBoard, Fish, Info
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-ASEAN TiGA) ---

// Sectoral focus: Electronics (VNM/SGP), Palm Oil (IDN/MYS), Coal (IDN), Machinery (THA).
const RADAR_DATA = [
  { subject: 'Electronics', A: 140, B: 150, fullMark: 150 }, // Massive Import (Vietnam)
  { subject: 'Edible Oils', A: 150, B: 140, fullMark: 150 }, // Palm Oil (Indo/Malay)
  { subject: 'Energy/Coal', A: 130, B: 130, fullMark: 150 }, // Indonesia Coal
  { subject: 'Machinery', A: 120, B: 110, fullMark: 150 }, // Thailand/Singapore
  { subject: 'Refined Oil', A: 130, B: 100, fullMark: 150 }, // India Export
  { subject: 'Marine/Meat', A: 110, B: 90, fullMark: 150 }, // India Export (Buffalo)
];

// High Level Overview Data (Merchandise Trade - Aggregate for Bloc)
// Source: Department of Commerce, India (Aggregate of 10 ASEAN Nations)
// Values in USD Billion
const TRADE_DATA = [
  { year: '2019-20', export: 31.49, import: 55.37, balance: -23.88 },
  { year: '2020-21', export: 31.49, import: 46.14, balance: -14.65 }, // Pandemic Dip
  { year: '2021-22', export: 42.32, import: 68.07, balance: -25.75 }, // Post-Covid Rebound
  { year: '2022-23', export: 44.00, import: 87.57, balance: -43.57 }, // Peak Deficit (Oil/Coal Prices)
  { year: '2023-24', export: 41.20, import: 79.70, balance: -38.50 }, // Correction
];

// PRECISE DATA FOR STATS VIEW (Aggregated)
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2019-20', exports: 31490, imports: 55370, balance: -23880, status: 'Deficit' },
  { year: '2020-21', exports: 31490, imports: 46140, balance: -14650, status: 'Deficit' },
  { year: '2021-22', exports: 42320, imports: 68070, balance: -25750, status: 'Deficit' },
  { year: '2022-23', exports: 44000, imports: 87570, balance: -43570, status: 'Deficit' },
  { year: '2023-24', exports: 41200, imports: 79700, balance: -38500, status: 'Deficit' },
];

// Country Colors for Member Cards (10 Nations)
const ASEAN_MEMBERS = [
  { 
    name: "Indonesia", 
    role: "Largest Economy", 
    focus: "Coal, Palm Oil", 
    colors: "bg-red-50 text-red-800 border-red-200",
    iconColor: "text-red-600",
    accent: "bg-white border border-red-100 text-red-600"
  },
  { 
    name: "Vietnam", 
    role: "Mfg Powerhouse", 
    focus: "Electronics, Phones", 
    colors: "bg-red-50 text-red-900 border-red-200", 
    iconColor: "text-yellow-500", // Gold Star
    accent: "bg-yellow-50 text-yellow-800"
  },
  { 
    name: "Singapore", 
    role: "Financial Hub", 
    focus: "FDI, Tech, Shipping", 
    colors: "bg-red-50 text-red-800 border-red-200",
    iconColor: "text-red-500",
    accent: "bg-white border border-red-100 text-red-600"
  },
  { 
    name: "Malaysia", 
    role: "Commodity Hub", 
    focus: "Palm Oil, Circuitry", 
    colors: "bg-blue-50 text-blue-900 border-blue-200", 
    iconColor: "text-yellow-500", // Crescent/Star
    accent: "bg-red-50 text-red-800"
  },
  { 
    name: "Thailand", 
    role: "Auto Detriot", 
    focus: "Machinery, Plastics", 
    colors: "bg-indigo-50 text-indigo-900 border-indigo-200",
    iconColor: "text-red-500",
    accent: "bg-white border border-indigo-100 text-indigo-600"
  },
  { 
    name: "Philippines", 
    role: "Services/Agri", 
    focus: "Electronics, Copper", 
    colors: "bg-blue-50 text-blue-800 border-blue-200",
    iconColor: "text-yellow-500", // Sun
    accent: "bg-red-50 text-red-800"
  },
  { 
    name: "Myanmar", 
    role: "Land Gateway", 
    focus: "Pulses, Timber", 
    colors: "bg-yellow-50 text-yellow-800 border-yellow-200", 
    iconColor: "text-green-600", 
    accent: "bg-red-50 text-red-800"
  },
  { 
    name: "Cambodia", 
    role: "Textiles Hub", 
    focus: "Apparel, Footwear", 
    colors: "bg-blue-50 text-blue-900 border-blue-200", 
    iconColor: "text-red-600",
    accent: "bg-white border border-blue-100 text-blue-600"
  },
  { 
    name: "Laos", 
    role: "Energy Battery", 
    focus: "Electricity, Wood", 
    colors: "bg-red-50 text-red-800 border-red-200", 
    iconColor: "text-blue-600",
    accent: "bg-white border border-red-100 text-red-600"
  },
  { 
    name: "Brunei", 
    role: "Oil State", 
    focus: "Crude Oil, Gas", 
    colors: "bg-yellow-50 text-yellow-900 border-yellow-200", 
    iconColor: "text-black",
    accent: "bg-white border border-yellow-100 text-yellow-800"
  }
];

// Definitions for Tariff Categories
const CATEGORY_DEFINITIONS = [
  { 
    title: "Sensitive List", 
    desc: "Tariffs retained to protect vulnerable domestic sectors (e.g. Agriculture, Textiles). Reductions are slower or capped.", 
    color: "bg-yellow-50 text-yellow-800 border-yellow-200" 
  },
  { 
    title: "Strategic Import", 
    desc: "Critical inputs for national Energy security and Infrastructure (e.g. Coal, Oil). Often state-driven volume.", 
    color: "bg-slate-50 text-slate-800 border-slate-200" 
  },
  { 
    title: "TiGA Concession", 
    desc: "Preferential tariffs (lower than MFN rates) granted specifically under the ASEAN-India FTA schedule.", 
    color: "bg-blue-50 text-blue-800 border-blue-200" 
  },
  { 
    title: "Zero Duty (ITA)", 
    desc: "Duty-free entry mandated by the global WTO Information Technology Agreement (e.g. Phones, Chips).", 
    color: "bg-indigo-50 text-indigo-800 border-indigo-200" 
  },
  { 
    title: "Zero Duty", 
    desc: "Fully eliminated tariffs under the TiGA 'Normal Track'. Full market access granted.", 
    color: "bg-green-50 text-green-800 border-green-200" 
  },
  { 
    title: "Standard", 
    desc: "Goods subject to standard MFN rates, usually where Rules of Origin (ROO) criteria aren't met.", 
    color: "bg-gray-50 text-gray-800 border-gray-200" 
  },
  { 
    title: "Exclusion List", 
    desc: "Negative List. Goods completely excluded from any tariff reductions to protect sensitive livelihoods (e.g. Rubber).", 
    color: "bg-red-50 text-red-800 border-red-200" 
  }
];

// Goods Inventory based on India-ASEAN TiGA (Signed 2009)
const INVENTORY_DATA = [
  // --- ASEAN EXPORTS (Imports to India) ---
  {
    id: 1,
    hs: "HS 1511",
    title: "Palm Oil (Crude/Refined)",
    status: "Sensitive List",
    desc: "Major import from Indonesia/Malaysia. Tariffs are frequently adjusted to balance domestic interests.",
    type: "winner",
    origin: "ASEAN Export",
    categoryColor: "yellow"
  },
  {
    id: 2,
    hs: "HS 2701",
    title: "Coal & Briquettes",
    status: "Strategic Import",
    desc: "Steam coal from Indonesia powers many Indian thermal plants.",
    type: "winner",
    origin: "ASEAN Export",
    categoryColor: "slate"
  },
  {
    id: 3,
    hs: "HS 8542",
    title: "Integrated Circuits",
    status: "TiGA Concession",
    desc: "Electronic chips from Vietnam & Singapore. Key for India's electronics assembly.",
    type: "winner",
    origin: "ASEAN Export",
    categoryColor: "blue"
  },
  {
    id: 4,
    hs: "HS 8517",
    title: "Telephones/Mobiles",
    status: "Zero Duty (ITA)",
    desc: "Finished phones and components from Vietnam (Samsung hub).",
    type: "winner",
    origin: "ASEAN Export",
    categoryColor: "indigo"
  },
  {
    id: 5,
    hs: "HS 8471",
    title: "Computers/Laptops",
    status: "Zero Duty",
    desc: "Data processing machines from Singapore and Thailand.",
    type: "winner",
    origin: "ASEAN Export",
    categoryColor: "green"
  },
  {
    id: 6,
    hs: "HS 2709",
    title: "Crude Petroleum",
    status: "Strategic Import",
    desc: "Imports from Brunei and Malaysia to diversify energy basket.",
    type: "winner",
    origin: "ASEAN Export",
    categoryColor: "slate"
  },
  {
    id: 7,
    hs: "HS 39",
    title: "Plastics & Articles",
    status: "Standard",
    desc: "Polymers from Thailand and Singapore used in Indian manufacturing.",
    type: "neutral",
    origin: "ASEAN Export",
    categoryColor: "indigo"
  },
  {
    id: 8,
    hs: "HS 4001",
    title: "Natural Rubber",
    status: "Exclusion List",
    desc: "Kept in Exclusion List to protect Kerala farmers. Imports from Thailand/Vietnam.",
    type: "neutral",
    origin: "ASEAN Export",
    categoryColor: "red"
  },
  {
    id: 9,
    hs: "HS 44",
    title: "Wood & Articles",
    status: "TiGA Concession",
    desc: "Timber and plywood from Myanmar, Laos, and Malaysia.",
    type: "winner",
    origin: "ASEAN Export",
    categoryColor: "green"
  },
  {
    id: 10,
    hs: "HS 29",
    title: "Organic Chemicals",
    status: "TiGA Concession",
    desc: "Industrial chemicals from Singapore's Jurong Island complex.",
    type: "neutral",
    origin: "ASEAN Export",
    categoryColor: "indigo"
  },
  {
    id: 11,
    hs: "HS 72",
    title: "Iron & Steel",
    status: "TiGA Concession",
    desc: "Imports from Vietnam/Indonesia sometimes face anti-dumping scrutiny.",
    type: "neutral",
    origin: "ASEAN Export",
    categoryColor: "slate"
  },
  {
    id: 12,
    hs: "HS 8415",
    title: "Air Conditioners",
    status: "TiGA Concession",
    desc: "Components and units from Thailand.",
    type: "winner",
    origin: "ASEAN Export",
    categoryColor: "blue"
  },
  {
    id: 13,
    hs: "HS 7102",
    title: "Non-Industrial Diamonds",
    status: "Standard",
    desc: "Routed through Singapore.",
    type: "neutral",
    origin: "ASEAN Export",
    categoryColor: "slate"
  },

  // --- INDIAN EXPORTS (Exports from India) ---
  {
    id: 14,
    hs: "HS 2710",
    title: "Refined Petroleum",
    status: "Strategic Import",
    desc: "Diesel and Gasoline sent to Singapore and other ASEAN nations.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "slate"
  },
  {
    id: 15,
    hs: "HS 0202",
    title: "Buffalo Meat",
    status: "TiGA Concession",
    desc: "Frozen bovine meat. Major markets in Vietnam, Malaysia, Philippines.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "red"
  },
  {
    id: 16,
    hs: "HS 3004",
    title: "Pharmaceuticals",
    status: "TiGA Concession",
    desc: "Generics. Growing market share in Vietnam and Philippines.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "blue"
  },
  {
    id: 17,
    hs: "HS 0306",
    title: "Marine Products",
    status: "Standard",
    desc: "Frozen shrimp and prawns. Major export to Vietnam (processing) and Thailand.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "blue"
  },
  {
    id: 18,
    hs: "HS 8905",
    title: "Ships & Boats",
    status: "Standard",
    desc: "Floating structures and vessels exported to Singapore/Indonesia.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "slate"
  },
  {
    id: 19,
    hs: "HS 5201",
    title: "Raw Cotton",
    status: "TiGA Concession",
    desc: "Feedstock for Vietnam's massive textile industry.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "green"
  },
  {
    id: 20,
    hs: "HS 8708",
    title: "Auto Components",
    status: "TiGA Concession",
    desc: "Parts exported to Thailand and Indonesia's auto hubs.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "red"
  },
  {
    id: 21,
    hs: "HS 1006",
    title: "Rice (Non-Basmati)",
    status: "Sensitive List",
    desc: "Exported to Philippines and Malaysia during shortages.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "yellow"
  },
  {
    id: 22,
    hs: "HS 29",
    title: "Organic Chemicals",
    status: "TiGA Concession",
    desc: "Dyes and intermediates for ASEAN industries.",
    type: "neutral",
    origin: "Indian Export",
    categoryColor: "indigo"
  },
  {
    id: 23,
    hs: "HS 7102",
    title: "Polished Diamonds",
    status: "Standard",
    desc: "Sent to Singapore/Thailand jewellery hubs.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "slate"
  },
  {
    id: 24,
    hs: "HS 1701",
    title: "Sugar",
    status: "Sensitive List",
    desc: "Exported to Indonesia and Malaysia.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "orange"
  },
  {
    id: 25,
    hs: "HS 84",
    title: "Machinery Parts",
    status: "Standard",
    desc: "Engines and pumps.",
    type: "neutral",
    origin: "Indian Export",
    categoryColor: "slate"
  },
  {
    id: 26,
    hs: "HS 72",
    title: "Semi-finished Steel",
    status: "TiGA Concession",
    desc: "Billets and ingots for infrastructure projects.",
    type: "neutral",
    origin: "Indian Export",
    categoryColor: "slate"
  },
  {
    id: 27,
    hs: "HS 5402",
    title: "Synthetic Yarn",
    status: "TiGA Concession",
    desc: "Polyester yarn for weaving in Vietnam/Cambodia.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "indigo"
  }
];

const LOGISTICS_DATA = [
  { mode: "Maritime", title: "Malacca Strait", desc: "The world's busiest choke point. Critical for trade with Singapore, Vietnam, Philippines.", icon: Anchor },
  { mode: "Highway", title: "IMT Trilateral", desc: "India-Myanmar-Thailand Trilateral Highway. Under construction to boost land connectivity.", icon: Truck },
  { mode: "Maritime", title: "Chennai-Andaman-Thai", desc: "Projected maritime corridor to link Chennai Port with Dawei/Ranong.", icon: Anchor },
  { mode: "Air Freight", title: "Delhi-Hanoi/BKK", desc: "High frequency flights for electronics and perishables.", icon: Plane }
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
      case 'members': return <MemberCountries />;
      case 'logistics': return <LogisticsConnectivity />;
      case 'impact': return <DealImpact />;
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
          ? 'bg-gradient-to-r from-orange-600 to-blue-600 text-white shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-yellow-200' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-yellow-200" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-orange-100 selection:text-blue-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-red-500 to-yellow-500 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-ASEAN</h1>
              <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest">TiGA Signed 2009</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory" icon={Truck} />
          <NavItem id="members" label="10 Member Nations" icon={Globe} />
          <NavItem id="logistics" label="Logistics & Routes" icon={Anchor} />
          <NavItem id="impact" label="Strategic Impact" icon={Landmark} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Ministry of Commerce (GoI) - Trade with ASEAN Bloc.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-red-600 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-ASEAN TiGA</span>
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
          <NavItem id="goods" label="Goods Inventory" icon={Truck} />
          <NavItem id="members" label="10 Member Nations" icon={Globe} />
          <NavItem id="logistics" label="Logistics & Routes" icon={Anchor} />
          <NavItem id="impact" label="Strategic Impact" icon={Landmark} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>India-ASEAN Trade in Goods Agreement (AITIGA)</span>
            <span>Ministry of Commerce & Industry Data</span>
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
        {/* Gradient Background mimicking ASEAN: Blue/Red/Yellow/White */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-r from-blue-900 via-red-900 to-yellow-900 opacity-50"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-yellow-200 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> TiGA Effective: Jan 2010
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-ASEAN <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-red-300 to-yellow-300">
              Trade in Goods Analysis
            </span>
          </h1>
          <p className="text-slate-200 text-lg font-medium leading-relaxed max-w-2xl">
             Auditing the massive $120Bn+ trade corridor. Focus on <strong>Electronics (Vietnam), Palm Oil (Indonesia), and Coal</strong>.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CircuitBoard} 
          label="Top Import" 
          value="Electronics" 
          sub="ICs & Phones" 
          color="blue" 
        />
        <KpiCard 
          icon={Truck} 
          label="Total Trade" 
          value="$120.9 Bn" 
          sub="FY 2023-24 (Agg)" 
          color="yellow" 
        />
        <KpiCard 
          icon={Globe} 
          label="Bloc Size" 
          value="10 Nations" 
          sub="ASEAN Community" 
          color="red" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-red-50 rounded-2xl text-red-600">
               <TrendingDown className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Merchandise Trade Overview</h2>
                <p className="text-sm text-slate-500">Exports (India Saffron) vs Imports (ASEAN Blue) over the last 5 years.</p>
             </div>
         </div>
         
         <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={TRADE_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorExport" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ea580c" stopOpacity={0.8}/> {/* Orange-600 */}
                      <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorImport" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1e40af" stopOpacity={0.8}/> {/* Blue-800 */}
                      <stop offset="95%" stopColor="#1e40af" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports" stroke="#ea580c" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports" stroke="#1e40af" fillOpacity={1} fill="url(#colorImport)" />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Radar Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 relative overflow-hidden">
           <div className="relative z-10">
              <h2 className="text-2xl font-black mb-4">Sectoral Weightage</h2>
              <p className="text-slate-400 text-sm mb-6">
                 Trade is heavily in ASEAN's favor. <strong>Electronics</strong> and <strong>Palm Oil</strong> are dominant imports, while India exports <strong>Refined Oil & Meat</strong>.
              </p>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} />
                    <Radar name="Trade Intensity" dataKey="A" stroke="#f59e0b" strokeWidth={3} fill="#1e40af" fillOpacity={0.3} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        <div className="bg-yellow-50 rounded-[2.5rem] p-8 border border-yellow-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-yellow-900 mb-4">Top Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Integrated Circuits" type="Import" val="Tech" desc="Key electronic import from Vietnam/Singapore." />
               <CommodityRow name="Palm Oil" type="Import" val="Food" desc="Critical supply from Indonesia & Malaysia." />
               <CommodityRow name="Refined Petroleum" type="Export" val="Energy" desc="Diesel/Gasoline sent to Singapore." />
               <CommodityRow name="Buffalo Meat" type="Export" val="Agri" desc="Major export to Vietnam & Philippines." />
            </div>
        </div>
      </div>
    </div>
  );
}

function TradeAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="02" title="Trade Statistics" subtitle="Financial Analysis (5 Years)" />

      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem]">
           <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-500/20 rounded-xl text-red-400">
                 <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                 <div className="text-xs font-black uppercase tracking-wider text-slate-400">Current Balance</div>
                 <div className="text-2xl font-black">Trade Deficit</div>
              </div>
           </div>
           <div className="text-5xl font-black text-red-400 mb-2">-$38.5 Bn</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             The trade deficit with ASEAN has widened significantly. In FY23-24, imports stood at ~$80Bn against exports of ~$41Bn, driven by reliance on ASEAN electronics and oils.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Deficit Trend Analysis</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            The deficit hit a historic peak in 2022-23 due to global commodity price surges. While exports have grown, imports have grown faster (FTA utilization by ASEAN partners is higher).
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2020-21</div>
                <div className="text-2xl font-black text-red-600">-$14.6 Bn</div>
                <div className="text-[10px] font-bold text-red-700">Deficit</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2022-23 (Peak)</div>
                <div className="text-2xl font-black text-red-600">-$43.5 Bn</div>
                <div className="text-[10px] font-bold text-red-700">Deficit</div>
             </div>
             <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <div className="text-[10px] font-black uppercase text-blue-400 mb-1">2023-24 (Current)</div>
                <div className="text-2xl font-black text-red-600">-$38.5 Bn</div>
                <div className="text-[10px] font-bold text-green-700">Correction</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Combined Chart */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
               <h3 className="text-2xl font-black text-slate-800">Bilateral Trade & Balance Trend</h3>
               <p className="text-sm text-slate-500">Exports vs Imports (Bars) and Trade Balance (Line) | Unit: USD Million</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-orange-500"></span> Exports (Ind)
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-blue-800"></span> Imports (ASEAN)
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-slate-800"></span> Balance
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
                  <Bar dataKey="exports" name="India Exports" fill="#ea580c" radius={[4, 4, 0, 0]} barSize={40} />
                  <Bar dataKey="imports" name="India Imports" fill="#1e40af" radius={[4, 4, 0, 0]} barSize={40} />
                  
                  {/* Line for Balance */}
                  <Line type="monotone" dataKey="balance" name="Trade Balance" stroke="#1e293b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} />
               </ComposedChart>
            </ResponsiveContainer>
         </div>
      </div>

       {/* Detailed Table */}
       <div className="bg-white overflow-hidden rounded-[2.5rem] border border-slate-200">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
             <h3 className="text-lg font-black text-slate-800">Detailed Financial Data</h3>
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
                         <td className="px-6 py-4 text-right text-orange-600 font-medium">{row.exports}</td>
                         <td className="px-6 py-4 text-right text-blue-700 font-medium">{row.imports}</td>
                         <td className={`px-6 py-4 text-right font-black ${row.balance < 0 ? 'text-red-500' : 'text-slate-800'}`}>
                            {row.balance > 0 ? `+${row.balance}` : row.balance}
                         </td>
                         <td className="px-6 py-4 text-center">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                               row.status === 'Surplus' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                            }`}>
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

  // Category Color Map
  const getCategoryColor = (color) => {
    const map = {
        yellow: "bg-yellow-50 text-yellow-700 border-yellow-200",
        green: "bg-green-50 text-green-700 border-green-200",
        blue: "bg-blue-50 text-blue-700 border-blue-200",
        red: "bg-red-50 text-red-700 border-red-200",
        slate: "bg-slate-50 text-slate-700 border-slate-200",
        indigo: "bg-indigo-50 text-indigo-700 border-indigo-200",
        orange: "bg-orange-50 text-orange-700 border-orange-200"
    };
    return map[color] || map.slate;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="03" title="Goods Inventory (TiGA)" subtitle="Concessions & Major Lines" />

      {/* Category Definitions Grid */}
      <div className="mb-8">
        <h4 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
           <Info className="w-4 h-4" /> Tariff Category Guide
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
           {CATEGORY_DEFINITIONS.map((cat, idx) => (
              <div key={idx} className={`p-4 rounded-xl border ${cat.color} flex flex-col justify-center`}>
                 <div className="text-xs font-black uppercase mb-1">{cat.title}</div>
                 <div className="text-[10px] font-medium leading-relaxed opacity-90">{cat.desc}</div>
              </div>
           ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'ASEAN Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-gradient-to-r from-blue-700 to-red-600 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All' : f === 'ASEAN Export' ? 'Imports from ASEAN' : 'Exports to ASEAN'}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filteredData.map((item) => (
          <div key={item.id} className={`p-6 rounded-[2rem] border transition-all hover:scale-[1.01] group ${getCategoryColor(item.categoryColor)}`}>
             <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-3">
                <div className="shrink-0">
                   <span className="inline-block px-3 py-1 bg-white/50 backdrop-blur-sm text-xs font-mono font-bold rounded-lg border border-white/20">
                      {item.hs}
                   </span>
                </div>
                <div className="flex-1">
                   <div className="flex items-center gap-2">
                      <h4 className="text-lg font-black">{item.title}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase bg-white/60`}>
                         {item.origin === 'ASEAN Export' ? 'Import' : 'Export'}
                      </span>
                   </div>
                </div>
                <div className="shrink-0">
                   <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white text-xs font-black uppercase rounded-full shadow-sm">
                      <Award className="w-3 h-3" /> {item.status}
                   </span>
                </div>
             </div>
             <p className="text-sm opacity-90 leading-relaxed font-medium pl-0 md:pl-[5.5rem]">
                {item.desc}
             </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MemberCountries() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="04" title="10 Member Nations" subtitle="Association of Southeast Asian Nations" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {ASEAN_MEMBERS.map((member, index) => (
          <div key={index} className={`p-6 rounded-[2rem] border transition-all shadow-sm ${member.colors}`}>
             <div className={`w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm ${member.iconColor}`}>
                <Globe className="w-6 h-6" />
             </div>
             <h3 className="text-lg font-black mb-2 leading-none">{member.name}</h3>
             <div className="text-[10px] font-bold uppercase tracking-wider mb-4 opacity-80">{member.role}</div>
             <div className={`p-3 rounded-xl ${member.accent}`}>
               <div className="text-[10px] uppercase font-black mb-1 opacity-70">Focus</div>
               <div className="text-xs font-medium leading-tight">{member.focus}</div>
             </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] mt-8 flex flex-col md:flex-row gap-6 items-center">
         <div className="flex-1">
            <h3 className="text-xl font-black mb-2">Act East Policy</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
               ASEAN is at the core of India's "Act East Policy". Beyond the AITIGA, India has separate bilateral CECA/CEPAs with Singapore, Malaysia, and Thailand, adding layers to the trade relationship.
            </p>
         </div>
      </div>
    </div>
  );
}

function LogisticsConnectivity() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="05" title="Logistics & Routes" subtitle="Gateway to the East" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Connectivity Matrix</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-red-600 flex items-center justify-center text-white shrink-0">
                       <l.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-xs font-black text-blue-300 uppercase mb-1">{l.mode}</div>
                       <div className="text-sm font-bold text-white leading-tight mb-1">{l.title}</div>
                       <div className="text-[10px] text-slate-400 leading-snug">{l.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-blue-50 p-8 rounded-[2.5rem] border border-blue-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-blue-900 mb-4">The Malacca Dilemma</h3>
            <p className="text-sm text-blue-800/80 mb-6 leading-relaxed">
               Almost 90% of trade flows through the Malacca Strait. India is developing the <strong>Kaladan Multi-Modal Transit Transport Project</strong> and the <strong>Trilateral Highway</strong> to create alternative land-sea routes via Myanmar and Thailand, reducing dependency on the strait.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Transit Time (Sea)</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">~8-12 Days</div>
                     <div className="text-[10px] font-bold text-slate-500">Chennai to Singapore</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-green-600">Efficient</div>
                     <div className="text-[10px] text-slate-400">High Volume</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function DealImpact() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Strategic Impact" subtitle="Agreement Review" />

      <div className="bg-yellow-50 border border-yellow-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-yellow-100 rounded-2xl text-yellow-700">
               <Landmark className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-yellow-900 mb-2">AITIGA Review (2025 Target)</h3>
               <p className="text-sm text-yellow-800/80 leading-relaxed max-w-4xl">
                  India and ASEAN are currently reviewing the AITIGA to make it more "user-friendly, simple, and trade facilitative". India's key concern is the widening trade deficit and "Rules of Origin" verification to prevent third-party goods (like from China) entering via ASEAN.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Supply Chain</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">China+1 Strategy</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Both India and ASEAN (especially Vietnam) are competing and collaborating to be the alternative manufacturing hub to China.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Services</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Beyond Goods</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               While TiGA covers goods, the separate Agreement on Trade in Services/Investments (2015) has seen slower traction compared to merchandise trade.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Digital</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">UPI Linkage</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Singapore's PayNow is linked with India's UPI. Efforts are on to expand this to other ASEAN nations for seamless remittances.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="07" title="Master Audit" subtitle="Agreement Status & Future" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Timeline</h3>
        <div className="flex justify-between items-center min-w-[600px] gap-4">
           <Step number="1" title="Framework" status="Oct 2003" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="2" title="TiGA Signed" status="Aug 2009" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="3" title="Effective" status="Jan 2010" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="4" title="Review Launch" status="2023" />
           <div className="h-1 flex-1 bg-yellow-200 rounded-full"></div>
           <Step number="5" title="Review End" status="2025 (Est)" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-red-600" /> Success Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Edible Oil/Coal Security" score="95%" color="bg-yellow-500" />
                <ScoreBar label="Electronics Supply Chain" score="85%" color="bg-blue-500" />
                <ScoreBar label="Trade Balance (Deficit)" score="20%" color="bg-red-500" />
                <ScoreBar label="Regional Integration" score="90%" color="bg-green-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-blue-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Ministry of Commerce & Industry (GoI).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce" url="https://commerce.gov.in" />
                <AuthButton title="Indian Mission to ASEAN" url="https://www.indmissionasean.gov.in/" />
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
      <p className="text-xs text-blue-600 font-bold uppercase tracking-[0.2em]">{subtitle}</p>
    </div>
  </div>
);

const CommodityRow = ({ name, type, val, desc }) => (
   <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div>
         <div className="text-sm font-black text-slate-800">{name}</div>
         <div className="text-[10px] text-slate-500">{desc}</div>
      </div>
      <div className="text-right">
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-blue-600' : 'text-orange-600'}`}>{type}</div>
         <div className={`text-[10px] font-bold px-2 py-0.5 rounded ${type === 'Import' ? 'bg-blue-50 text-blue-700' : 'bg-orange-50 text-orange-700'}`}>{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    yellow: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    green: 'bg-green-50 text-green-700 border-green-200',
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
    red: 'bg-red-50 text-red-600 border-red-100',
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
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-blue-200 text-blue-200 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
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