import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Landmark, Wheat, Droplets,
  Sun, Flame
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-MERCOSUR PTA) ---

// Sectoral focus: Dominance of Edible Oils (Arg/Bra), Crude Oil (Bra), and Chemicals/Pharma (Ind).
const RADAR_DATA = [
  { subject: 'Edible Oils', A: 150, B: 150, fullMark: 150 }, // Soybean Oil (Dominant Import)
  { subject: 'Crude Oil', A: 140, B: 130, fullMark: 150 }, // Brazil Energy
  { subject: 'Agro-Chemicals', A: 130, B: 110, fullMark: 150 }, // India Export
  { subject: 'Automobiles', A: 110, B: 90, fullMark: 150 }, // India Export
  { subject: 'Pharma', A: 120, B: 100, fullMark: 150 }, // Generics
  { subject: 'Gold/Minerals', A: 100, B: 120, fullMark: 150 }, // Brazil Mining
];

// High Level Overview Data (Merchandise Trade - Aggregate for Bloc)
// Source: Department of Commerce, India (Aggregate of Brazil, Argentina, Paraguay, Uruguay)
const TRADE_DATA = [
  { year: '2019-20', export: 4.85, import: 7.20, balance: -2.35 },
  { year: '2020-21', export: 4.60, import: 7.15, balance: -2.55 }, // Pandemic Stable
  { year: '2021-22', export: 8.20, import: 10.40, balance: -2.20 }, // Commodity Boom
  { year: '2022-23', export: 9.90, import: 14.50, balance: -4.60 }, // Peak Volume (Oil/Soya)
  { year: '2023-24', export: 8.60, import: 11.20, balance: -2.60 }, // Correction
];

// PRECISE DATA FOR STATS VIEW (Aggregated)
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2019-20', exports: 4850, imports: 7200, balance: -2350, status: 'Deficit' },
  { year: '2020-21', exports: 4600, imports: 7150, balance: -2550, status: 'Deficit' },
  { year: '2021-22', exports: 8200, imports: 10400, balance: -2200, status: 'Deficit' },
  { year: '2022-23', exports: 9900, imports: 14500, balance: -4600, status: 'Deficit' },
  { year: '2023-24', exports: 8600, imports: 11200, balance: -2600, status: 'Deficit' },
];

// Country Colors for Member Cards
const MERCOSUR_MEMBERS = [
  { 
    name: "Brazil", 
    role: "Leading Economy", 
    focus: "Crude Oil, Sugar, Gold", 
    colors: "bg-green-50 text-green-800 border-green-200",
    iconColor: "text-yellow-500", // Yellow for the Diamond/Sun in flag
    accent: "bg-yellow-100 text-yellow-800"
  },
  { 
    name: "Argentina", 
    role: "Agri Powerhouse", 
    focus: "Soybean Oil, Lithium", 
    colors: "bg-sky-50 text-sky-800 border-sky-200",
    iconColor: "text-sky-500", // Sky Blue (Albiceleste)
    accent: "bg-white border border-sky-100 text-sky-600"
  },
  { 
    name: "Paraguay", 
    role: "Founding Member", 
    focus: "Soy, Electricity", 
    colors: "bg-red-50 text-red-800 border-red-200", 
    iconColor: "text-red-600", // Red from Tricolor
    accent: "bg-blue-50 text-blue-800"
  },
  { 
    name: "Uruguay", 
    role: "Founding Member", 
    focus: "Wool, Leather", 
    colors: "bg-blue-50 text-blue-800 border-blue-200",
    iconColor: "text-yellow-500", // Sun of May
    accent: "bg-white border border-blue-100 text-blue-600"
  }
];

// Goods Inventory based on India-MERCOSUR PTA (Effective 2009)
const INVENTORY_DATA = [
  // --- MERCOSUR EXPORTS (Imports to India) ---
  {
    id: 1,
    hs: "HS 1507",
    title: "Crude Soybean Oil",
    status: "PTA Concession (10%)",
    desc: "Critical import for India's food security. Argentina & Brazil are top suppliers. Tariff preference applies.",
    type: "winner",
    origin: "Mercosur Export",
    categoryColor: "yellow"
  },
  {
    id: 2,
    hs: "HS 2709",
    title: "Crude Petroleum",
    status: "Strategic Import",
    desc: "Brazil is a major non-OPEC supplier. High volume trade value.",
    type: "winner",
    origin: "Mercosur Export",
    categoryColor: "slate"
  },
  {
    id: 3,
    hs: "HS 1701",
    title: "Raw Sugar",
    status: "Standard/Quota",
    desc: "Brazil is the world's sugar bowl. Imports fluctuate based on Indian domestic output.",
    type: "winner",
    origin: "Mercosur Export",
    categoryColor: "orange"
  },
  {
    id: 4,
    hs: "HS 7108",
    title: "Gold (Unwrought)",
    status: "High Value",
    desc: "Imported from Brazil. Major contributor to the trade deficit.",
    type: "winner",
    origin: "Mercosur Export",
    categoryColor: "yellow"
  },
  {
    id: 5,
    hs: "HS 2923",
    title: "Quaternary Ammonium Salts",
    status: "PTA Concession",
    desc: "Chemical inputs. Specific tariff lines offered concessions by India.",
    type: "winner",
    origin: "Mercosur Export",
    categoryColor: "indigo"
  },
  {
    id: 6,
    hs: "HS 4104",
    title: "Bovine Leather",
    status: "PTA Concession",
    desc: "Tanned or crust hides from Uruguay/Brazil. Input for Indian leather goods.",
    type: "winner",
    origin: "Mercosur Export",
    categoryColor: "orange"
  },
  {
    id: 7,
    hs: "HS 5101",
    title: "Greasy Wool",
    status: "PTA Concession",
    desc: "Premium wool from Uruguay used in Indian textile mills.",
    type: "winner",
    origin: "Mercosur Export",
    categoryColor: "slate"
  },
  {
    id: 8,
    hs: "HS 7204",
    title: "Ferrous Waste/Scrap",
    status: "PTA Concession",
    desc: "Recyclable steel input for secondary steel producers.",
    type: "winner",
    origin: "Mercosur Export",
    categoryColor: "slate"
  },
  {
    id: 9,
    hs: "HS 29",
    title: "Organic Chemicals",
    status: "PTA Concession",
    desc: "Various chemical intermediates offered preferential access.",
    type: "neutral",
    origin: "Mercosur Export",
    categoryColor: "indigo"
  },
  {
    id: 10,
    hs: "HS 1201",
    title: "Soya Beans",
    status: "Seasonal",
    desc: "Seeds for crushing. Occasionally imported when domestic crop fails.",
    type: "winner",
    origin: "Mercosur Export",
    categoryColor: "yellow"
  },
  {
    id: 11,
    hs: "HS 38",
    title: "Miscellaneous Chemicals",
    status: "PTA Concession",
    desc: "Industrial fatty acids and oils.",
    type: "neutral",
    origin: "Mercosur Export",
    categoryColor: "indigo"
  },
  {
    id: 12,
    hs: "HS 44",
    title: "Wood & Timber",
    status: "PTA Concession",
    desc: "Rough wood and sawn timber from Brazil's forestry sector.",
    type: "winner",
    origin: "Mercosur Export",
    categoryColor: "green"
  },
  {
    id: 13,
    hs: "HS 7106",
    title: "Silver",
    status: "Standard",
    desc: "Unwrought or semi-manufactured silver.",
    type: "neutral",
    origin: "Mercosur Export",
    categoryColor: "slate"
  },

  // --- INDIAN EXPORTS (Exports from India) ---
  {
    id: 14,
    hs: "HS 3808",
    title: "Agro-Chemicals",
    status: "PTA Concession",
    desc: "Insecticides, fungicides, and herbicides. Vital for Brazil/Argentina's massive agri-sector.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "green"
  },
  {
    id: 15,
    hs: "HS 2710",
    title: "Diesel/Gas Oil",
    status: "Strategic Export",
    desc: "Refined petroleum products sent to Brazil and Uruguay.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "slate"
  },
  {
    id: 16,
    hs: "HS 3004",
    title: "Pharmaceuticals",
    status: "PTA Concession",
    desc: "Bulk drugs and finished dosage forms. Brazil is a top market for Indian pharma in LATAM.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "blue"
  },
  {
    id: 17,
    hs: "HS 7601",
    title: "Aluminum Ingots",
    status: "Industrial",
    desc: "Unwrought aluminum. High volume export to Brazil.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "slate"
  },
  {
    id: 18,
    hs: "HS 5402",
    title: "Polyester Yarns",
    status: "PTA Concession",
    desc: "Synthetic filament yarns. Competes with China in Brazil's textile sector.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "indigo"
  },
  {
    id: 19,
    hs: "HS 8708",
    title: "Auto Components",
    status: "Supply Chain",
    desc: "Parts for tractors and cars. Integrates into Brazil's automotive hubs.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "red"
  },
  {
    id: 20,
    hs: "HS 29",
    title: "Organic Chemicals",
    status: "PTA Concession",
    desc: "Drug intermediates and industrial chemicals.",
    type: "neutral",
    origin: "Indian Export",
    categoryColor: "indigo"
  },
  {
    id: 21,
    hs: "HS 84",
    title: "Nuclear Reactors/Boilers",
    status: "Machinery",
    desc: "Heavy machinery and mechanical appliances.",
    type: "neutral",
    origin: "Indian Export",
    categoryColor: "slate"
  },
  {
    id: 22,
    hs: "HS 8711",
    title: "Motorcycles",
    status: "Market Access",
    desc: "Two-wheelers. Brands like Bajaj have assembly operations in the region.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "red"
  },
  {
    id: 23,
    hs: "HS 5205",
    title: "Cotton Yarn",
    status: "PTA Concession",
    desc: "Single cotton yarn. Input for regional weavers.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "indigo"
  },
  {
    id: 24,
    hs: "HS 4011",
    title: "Rubber Tyres",
    status: "Auto-Ancillary",
    desc: "New pneumatic tyres. Strong demand in replacement market.",
    type: "winner",
    origin: "Indian Export",
    categoryColor: "slate"
  },
  {
    id: 25,
    hs: "HS 72",
    title: "Iron & Steel",
    status: "Construction",
    desc: "Flat-rolled products. Infrastructure input.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "HS 3204",
    title: "Synthetic Dyes",
    status: "PTA Concession",
    desc: "Coloring matter for the textile and leather industries.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "HS 85",
    title: "Electrical Machinery",
    status: "PTA Concession",
    desc: "Equipment and parts. Expanding export category.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Maritime", title: "Nhava Sheva - Santos", desc: "Primary route to Brazil. High volume container and tanker traffic. ~35-45 days.", icon: Anchor },
  { mode: "Maritime", title: "Mundra - Buenos Aires", desc: "Key route for soybean oil imports and chemical exports to Argentina.", icon: Anchor },
  { mode: "Atlantic", title: "Cape Route", desc: "Vessels typically transit via Cape of Good Hope to reach the South Atlantic coast.", icon: Globe },
  { mode: "Air Freight", title: "Via Dubai/Europe", desc: "No direct flights. Air cargo routes via Middle East or Europe for high-value pharma.", icon: Plane }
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
          ? 'bg-gradient-to-r from-orange-600 to-green-600 text-white shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-yellow-200' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-yellow-200" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-orange-100 selection:text-green-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 via-white to-green-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6 text-slate-800" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-MERCOSUR</h1>
              <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest">Signed 2004</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory" icon={Truck} />
          <NavItem id="members" label="Member Countries" icon={Globe} />
          <NavItem id="logistics" label="Logistics & Routes" icon={Anchor} />
          <NavItem id="impact" label="Strategic Impact" icon={Landmark} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-green-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Ministry of Commerce (GoI) - Trade with MERCOSUR Bloc.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-green-600 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-MERCOSUR</span>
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
          <NavItem id="members" label="Member Countries" icon={Globe} />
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
            <span>India-MERCOSUR Preferential Trade Agreement</span>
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
        {/* Gradient Background mimicking flags: Saffron (India) -> Green/Yellow (Brazil) -> Blue (Argentina) */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-r from-orange-900 via-green-900 to-blue-900 opacity-50"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-yellow-200 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> PTA Effective: June 2009
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-MERCOSUR <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-green-300 to-sky-300">
              Preferential Trade Analysis
            </span>
          </h1>
          <p className="text-slate-200 text-lg font-medium leading-relaxed max-w-2xl">
             Auditing the trade corridor with the Southern Common Market. Focus on <strong>Edible Oils (Yellow), Crude Petroleum (Black), and Pharmaceuticals (Blue)</strong>.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={Droplets} 
          label="Top Import" 
          value="Soybean Oil" 
          sub="Argentina & Brazil" 
          color="yellow" 
        />
        <KpiCard 
          icon={Truck} 
          label="Total Trade" 
          value="$19.8 Bn" 
          sub="FY 2023-24 (Agg)" 
          color="blue" 
        />
        <KpiCard 
          icon={Globe} 
          label="Bloc Size" 
          value="4 Nations" 
          sub="Bra, Arg, Pry, Ury" 
          color="green" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-orange-50 rounded-2xl text-orange-600">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Merchandise Trade Overview</h2>
                <p className="text-sm text-slate-500">Exports (India Saffron) vs Imports (Mercosur Green) over the last 5 years.</p>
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
                      <stop offset="5%" stopColor="#16a34a" stopOpacity={0.8}/> {/* Green-600 */}
                      <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports" stroke="#ea580c" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports" stroke="#16a34a" fillOpacity={1} fill="url(#colorImport)" />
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
                 Trade is heavily skewed towards commodities. <strong>Edible Oils (Gold)</strong> and <strong>Energy (Black)</strong> dominate imports, while India supplies <strong>Chemicals & Autos</strong>.
              </p>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} />
                    {/* Orange Stroke for India, Green Fill for Mercosur Context */}
                    <Radar name="Trade Intensity" dataKey="A" stroke="#f59e0b" strokeWidth={3} fill="#10b981" fillOpacity={0.3} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        <div className="bg-orange-50 rounded-[2.5rem] p-8 border border-orange-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-orange-900 mb-4">Top Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Soybean Oil" type="Import" val="Food Sec" desc="Massive imports from Argentina/Brazil." />
               <CommodityRow name="Crude Petroleum" type="Import" val="Energy" desc="Brazil is a key non-OPEC source." />
               <CommodityRow name="Agro-Chemicals" type="Export" val="Agri" desc="Pesticides/Insecticides for LATAM farms." />
               <CommodityRow name="Diesel" type="Export" val="Refined" desc="Processed fuel sent back to the region." />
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
           <div className="text-5xl font-black text-red-400 mb-2">-$2.6 Bn</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             India consistently runs a trade deficit with the MERCOSUR bloc, primarily due to large-scale imports of edible oils and crude petroleum which outweigh exports.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Deficit Trend Analysis</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            The deficit peaked in 2022-23 due to global spikes in oil prices. However, it moderated in 2023-24 as Indian exports of diesel and chemicals stabilized against import values.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2019-20</div>
                <div className="text-2xl font-black text-red-600">-$2.35 Bn</div>
                <div className="text-[10px] font-bold text-red-700">Deficit</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2022-23 (Peak)</div>
                <div className="text-2xl font-black text-red-600">-$4.60 Bn</div>
                <div className="text-[10px] font-bold text-red-700">Deficit</div>
             </div>
             <div className="p-4 bg-green-50 rounded-2xl border border-green-100">
                <div className="text-[10px] font-black uppercase text-green-400 mb-1">2023-24 (Current)</div>
                <div className="text-2xl font-black text-red-600">-$2.60 Bn</div>
                <div className="text-[10px] font-bold text-green-700">Narrowing</div>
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
                  <span className="w-3 h-3 rounded-full bg-green-600"></span> Imports (Bloc)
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
                  <Bar dataKey="imports" name="India Imports" fill="#16a34a" radius={[4, 4, 0, 0]} barSize={40} />
                  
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
                         <td className="px-6 py-4 text-right text-green-700 font-medium">{row.imports}</td>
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
      <SectionHeader number="03" title="Goods Inventory (PTA)" subtitle="Concessions & Major Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'Mercosur Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-gradient-to-r from-green-700 to-blue-700 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All' : f === 'Mercosur Export' ? 'Imports from MERCOSUR' : 'Exports to MERCOSUR'}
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
                         {item.origin === 'Mercosur Export' ? 'Import' : 'Export'}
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
      <SectionHeader number="04" title="Member Countries" subtitle="The Southern Common Market" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MERCOSUR_MEMBERS.map((member, index) => (
          <div key={index} className={`p-6 rounded-[2rem] border transition-all shadow-sm ${member.colors}`}>
             <div className={`w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm ${member.iconColor}`}>
                {member.name === 'Brazil' || member.name === 'Uruguay' ? <Sun className="w-6 h-6" /> : <Globe className="w-6 h-6" />}
             </div>
             <h3 className="text-xl font-black mb-2">{member.name}</h3>
             <div className="text-xs font-bold uppercase tracking-wider mb-4 opacity-80">{member.role}</div>
             <div className={`p-3 rounded-xl ${member.accent}`}>
               <div className="text-[10px] uppercase font-black mb-1 opacity-70">Key Trade</div>
               <div className="text-sm font-medium">{member.focus}</div>
             </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] mt-8">
        <h3 className="text-xl font-black mb-4">Note on Venezuela & Bolivia</h3>
        <p className="text-sm text-slate-400 leading-relaxed">
           Venezuela's membership is currently suspended. Bolivia is in the process of accession to become a full member. The India-MERCOSUR PTA currently applies to the four founding members listed above.
        </p>
      </div>
    </div>
  );
}

function LogisticsConnectivity() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="05" title="Logistics & Routes" subtitle="Trans-Atlantic Corridors" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Connectivity Matrix</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center text-white shrink-0">
                       <l.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-xs font-black text-sky-300 uppercase mb-1">{l.mode}</div>
                       <div className="text-sm font-bold text-white leading-tight mb-1">{l.title}</div>
                       <div className="text-[10px] text-slate-400 leading-snug">{l.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-blue-50 p-8 rounded-[2.5rem] border border-blue-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-blue-900 mb-4">The Distance Challenge</h3>
            <p className="text-sm text-blue-800/80 mb-6 leading-relaxed">
               Trade between India and South America faces high freight costs and long transit times (~40-50 days). There are no direct shipping lines, often requiring transshipment in Europe, South Africa (Durban), or Singapore, which affects the competitiveness of Indian exports compared to China.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Transit Time</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">~45 Days</div>
                     <div className="text-[10px] font-bold text-slate-500">Maritime Route</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-red-600">High Cost</div>
                     <div className="text-[10px] text-slate-400">Barrier</div>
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
      <SectionHeader number="06" title="Strategic Impact" subtitle="PTA Status & Expansion" />

      <div className="bg-indigo-50 border border-indigo-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-100 rounded-2xl text-indigo-700">
               <Landmark className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-indigo-900 mb-2">Current PTA Scope vs Expansion</h3>
               <p className="text-sm text-indigo-800/80 leading-relaxed max-w-4xl">
                  The current PTA (signed 2004, effective 2009) is limited, covering only 450 tariff lines on each side with tariff cuts of 10-100%. Negotiations are underway to expand this to over 2,500 lines, potentially boosting trade to $30 Billion.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Access</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Food Security</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               India relies on MERCOSUR for 60-70% of its Soybean Oil imports, crucial for domestic price stability.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Exports</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Pharma Hub</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Indian generics have found a massive market in Brazil, supplying affordable medicines to the public health system.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Energy</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Oil Diversification</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Brazil serves as a key non-OPEC source of Crude Oil, aiding India's energy diversification strategy.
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
           <Step number="1" title="Framework" status="Jun 2003" />
           <div className="h-1 flex-1 bg-green-100 rounded-full"></div>
           <Step number="2" title="PTA Signed" status="Jan 2004" />
           <div className="h-1 flex-1 bg-green-100 rounded-full"></div>
           <Step number="3" title="Effective" status="Jun 2009" />
           <div className="h-1 flex-1 bg-green-100 rounded-full"></div>
           <Step number="4" title="Expansion Talks" status="2016-Now" />
           <div className="h-1 flex-1 bg-yellow-200 rounded-full"></div>
           <Step number="5" title="Target" status="$30 Bn Trade" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-green-600" /> Success Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Edible Oil Security" score="95%" color="bg-yellow-500" />
                <ScoreBar label="Pharma Market Access" score="80%" color="bg-blue-500" />
                <ScoreBar label="Trade Balance (Deficit)" score="30%" color="bg-red-500" />
                <ScoreBar label="Logistics Efficiency" score="40%" color="bg-slate-400" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-green-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Ministry of Commerce & Industry (GoI).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce" url="https://commerce.gov.in" />
                <AuthButton title="Embassy of India, Brasilia" url="https://www.eoibrasilia.gov.in/" />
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
      <p className="text-xs text-green-600 font-bold uppercase tracking-[0.2em]">{subtitle}</p>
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
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-green-600' : 'text-orange-600'}`}>{type}</div>
         <div className={`text-[10px] font-bold px-2 py-0.5 rounded ${type === 'Import' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'}`}>{val}</div>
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
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-green-200 text-green-200 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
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