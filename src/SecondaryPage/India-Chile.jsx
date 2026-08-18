import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Landmark, Mountain
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-CHILE PTA) ---

// Sectoral focus: India-Chile PTA (Expanded 2017) is heavily skewed towards Minerals (Imports) and Autos/Pharma (Exports).
const RADAR_DATA = [
  { subject: 'Mining/Minerals', A: 150, B: 140, fullMark: 150 }, // Copper/Lithium dominant
  { subject: 'Automobiles', A: 130, B: 110, fullMark: 150 }, // Major India Export
  { subject: 'Agriculture', A: 120, B: 100, fullMark: 150 }, // Fruits/Walnuts
  { subject: 'Pharma', A: 110, B: 90, fullMark: 150 }, // Generics
  { subject: 'Chemicals', A: 100, B: 110, fullMark: 150 }, // Lithium/Iodine
  { subject: 'Textiles', A: 90, B: 80, fullMark: 150 }, // Traditional
];

// High Level Overview Data (Merchandise Trade)
// Source: DGCIS / Ministry of Commerce / Embassy of India, Santiago
const TRADE_DATA = [
  { year: '2019-20', export: 0.99, import: 1.22, balance: -0.23 },
  { year: '2020-21', export: 0.81, import: 1.09, balance: -0.28 }, // Pandemic Dip
  { year: '2021-22', export: 1.18, import: 1.37, balance: -0.19 }, // Commodity Price Surge
  { year: '2022-23', export: 1.17, import: 1.57, balance: -0.40 }, // Widening Deficit (Copper)
  { year: '2023-24', export: 1.32, import: 1.61, balance: -0.29 }, // Export Recovery
];

// PRECISE MINISTRY OF COMMERCE DATA FOR DEDICATED STATS VIEW
// Values in USD Million (Merchandise Trade)
const DETAILED_TRADE_DATA = [
  { year: '2019-20', exports: 996, imports: 1222, balance: -226, status: 'Deficit' },
  { year: '2020-21', exports: 808, imports: 1092, balance: -284, status: 'Deficit' },
  { year: '2021-22', exports: 1184, imports: 1374, balance: -190, status: 'Deficit' },
  { year: '2022-23', exports: 1167, imports: 1569, balance: -402, status: 'Deficit' },
  { year: '2023-24', exports: 1321, imports: 1612, balance: -291, status: 'Deficit' },
];

// Goods Inventory based on India-Chile PTA Concessions & Major Trade Lines
const INVENTORY_DATA = [
  // --- CHILE EXPORTS (Imports to India) ---
  {
    id: 1,
    hs: "HS 2603",
    title: "Copper Ores & Concentrates",
    status: "Strategic Import",
    desc: "Critical raw material for India's power & infrastructure. Accounts for ~60% of import value.",
    type: "winner",
    origin: "Chile Export"
  },
  {
    id: 2,
    hs: "HS 2801",
    title: "Iodine",
    status: "PTA Concession",
    desc: "Chile is the world's largest producer. Essential for pharma and industrial salt.",
    type: "winner",
    origin: "Chile Export"
  },
  {
    id: 3,
    hs: "HS 2613",
    title: "Molybdenum Ores",
    status: "PTA Concession",
    desc: "Used in high-strength steel alloys. India relies on Chile for this strategic mineral.",
    type: "winner",
    origin: "Chile Export"
  },
  {
    id: 4,
    hs: "HS 2836",
    title: "Lithium Carbonates",
    status: "Future Strategic",
    desc: "Key for EV batteries. Preferential access aids India's green mobility goals.",
    type: "winner",
    origin: "Chile Export"
  },
  {
    id: 5,
    hs: "HS 0808",
    title: "Fresh Apples",
    status: "PTA Concession (50%)",
    desc: "Chilean apples enjoy tariff preference. Major counter-seasonal supply.",
    type: "winner",
    origin: "Chile Export"
  },
  {
    id: 6,
    hs: "HS 0809",
    title: "Fresh Kiwis & Cherries",
    status: "PTA Concession",
    desc: "Premium fruits granted Margin of Preference (MoP) under 2017 expansion.",
    type: "winner",
    origin: "Chile Export"
  },
  {
    id: 7,
    hs: "HS 4703",
    title: "Chemical Wood Pulp",
    status: "PTA Concession",
    desc: "Soda or sulphate wood pulp. Essential feedstock for India's paper industry.",
    type: "winner",
    origin: "Chile Export"
  },
  {
    id: 8,
    hs: "HS 0802",
    title: "Walnuts",
    status: "PTA Concession",
    desc: "Shelled or in-shell walnuts. High demand in Indian festive market.",
    type: "winner",
    origin: "Chile Export"
  },
  {
    id: 9,
    hs: "HS 2301",
    title: "Fish Meal",
    status: "Standard Tariff",
    desc: "Flour/meal of fish for animal feed. Supporting India's aquaculture.",
    type: "neutral",
    origin: "Chile Export"
  },
  {
    id: 10,
    hs: "HS 2601",
    title: "Iron Ores",
    status: "Spot Trade",
    desc: "Occasional high volume trade depending on global price fluctuations.",
    type: "neutral",
    origin: "Chile Export"
  },
  {
    id: 11,
    hs: "HS 2204",
    title: "Wine (Fresh Grapes)",
    status: "PTA Concession",
    desc: "Chilean wines granted access. Growing market in urban India.",
    type: "winner",
    origin: "Chile Export"
  },
  {
    id: 12,
    hs: "HS 3105",
    title: "Fertilizers",
    status: "Strategic Import",
    desc: "Mineral or chemical fertilizers containing nitrates/phosphates.",
    type: "winner",
    origin: "Chile Export"
  },
  {
    id: 13,
    hs: "HS 4407",
    title: "Sawn Wood",
    status: "PTA Concession",
    desc: "Radiata Pine wood used in construction and furniture.",
    type: "winner",
    origin: "Chile Export"
  },

  // --- INDIAN EXPORTS (Exports from India) ---
  {
    id: 14,
    hs: "HS 8703",
    title: "Motor Cars",
    status: "PTA Concession",
    desc: "Passenger vehicles. Tata, Maruti, and Mahindra have a strong market share in Chile.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 3004",
    title: "Medicaments",
    status: "PTA Concession",
    desc: "Retail dosage forms. Affordable generics for Chilean healthcare system.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 8711",
    title: "Motorcycles",
    status: "Market Leader",
    desc: "Bajaj and TVS dominate the two-wheeler segment in Chile.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 84",
    title: "Industrial Machinery",
    status: "PTA Concession",
    desc: "Textile machinery, pumps, and construction equipment.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 5402",
    title: "Polyester Yarn",
    status: "PTA Concession",
    desc: "Synthetic filament yarn. Input for Chile's limited textile sector.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 61/62",
    title: "Apparel & Clothing",
    status: "PTA Concession",
    desc: "Knitted and woven garments. India competes with China/Vietnam here.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 4202",
    title: "Leather Goods",
    status: "PTA Concession",
    desc: "Handbags, wallets, and leather accessories. High value-add export.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 7306",
    title: "Iron/Steel Pipes",
    status: "Infrastructure",
    desc: "Tubes and pipes used in Chile's mining infrastructure.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 29",
    title: "Organic Chemicals",
    status: "PTA Concession",
    desc: "Agrochemicals and dye intermediates.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 8708",
    title: "Auto Parts",
    status: "Supply Chain",
    desc: "Parts and accessories for tractors and motor vehicles.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 6403",
    title: "Footwear",
    status: "PTA Concession",
    desc: "Leather footwear. Preferential access helps compete with Brazil.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "HS 5703",
    title: "Carpets",
    status: "Niche Export",
    desc: "Tufted carpets and other textile floor coverings.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "HS 7326",
    title: "Articles of Iron/Steel",
    status: "Mining Input",
    desc: "Grinding balls and similar articles used in ore processing.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Maritime", title: "Valparaiso-Nhava Sheva", desc: "Long haul route via Cape of Good Hope or Pacific. Transit time ~45-60 days.", icon: Anchor },
  { mode: "Lithium Route", title: "Atacama-Gujarat", desc: "Strategic corridor for moving Lithium Carbonate from Chilean salt flats to India.", icon: Mountain },
  { mode: "Auto Route", title: "Mundra-San Antonio", desc: "Dedicated RORO (Roll-on/Roll-off) vessels for Indian car exports to Chile.", icon: Truck },
  { mode: "Diplomatic", title: "Pacific Alliance", desc: "Chile is India's gateway to the Pacific Alliance (Mexico, Colombia, Peru, Chile).", icon: Globe }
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
          ? 'bg-red-700 text-white shadow-red-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-red-200' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-red-300" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-red-100 selection:text-red-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-blue-800 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-Chile PTA</h1>
              <span className="text-[10px] font-bold text-red-400 uppercase tracking-widest">Expanded 2017</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory" icon={Truck} />
          <NavItem id="logistics" label="Logistics & Mining" icon={Mountain} />
          <NavItem id="impact" label="Strategic Impact" icon={Landmark} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-red-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Ministry of Commerce & Industry (GoI) - DGCIS Trade Statistics.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-Chile PTA</span>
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
          <NavItem id="logistics" label="Logistics & Mining" icon={Mountain} />
          <NavItem id="impact" label="Strategic Impact" icon={Landmark} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>India-Chile Preferential Trade Agreement</span>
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-900/40 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-red-200 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> PTA Expanded: May 2017
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-Chile <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-200 to-blue-200">
              Preferential Trade Analysis
            </span>
          </h1>
          <p className="text-red-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Auditing the strategic Latin American partner. Focus on <strong>Copper, Lithium, Automobiles, and Agriculture</strong> under the 2017 Expanded PTA.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={Mountain} 
          label="Top Import" 
          value="Copper" 
          sub="Ores & Concentrates" 
          color="red" 
        />
        <KpiCard 
          icon={Truck} 
          label="Total Trade" 
          value="$2.9 Bn" 
          sub="FY 2023-24" 
          color="slate" 
        />
        <KpiCard 
          icon={Zap} 
          label="Strategic Asset" 
          value="Lithium" 
          sub="EV Battery Supply Chain" 
          color="blue" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-red-50 rounded-2xl text-red-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Merchandise Trade Overview</h2>
                <p className="text-sm text-slate-500">Exports vs Imports over the last 5 years. Structural deficit driven by Copper imports.</p>
             </div>
         </div>
         
         <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={TRADE_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorExport" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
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
                  <Area type="monotone" dataKey="export" name="India Exports" stroke="#2563eb" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports" stroke="#dc2626" fillOpacity={1} fill="url(#colorImport)" />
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
                 The PTA focuses on resource security. <strong>Mining (Copper/Lithium)</strong> dominates imports, while India supplies value-added <strong>Autos & Pharma</strong>.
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
            <h3 className="text-xl font-black text-red-900 mb-4">Top Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Copper Ores" type="Import" val="Strategic" desc="~60% of total import value from Chile." />
               <CommodityRow name="Lithium & Iodine" type="Import" val="Mineral" desc="Critical inputs for EV & Pharma." />
               <CommodityRow name="Motor Vehicles" type="Export" val="Auto" desc="Cars & Motorcycles (Tata/Bajaj)." />
               <CommodityRow name="Pharma/Medicines" type="Export" val="Health" desc="Generics & Retail dosage forms." />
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
           <div className="text-5xl font-black text-red-400 mb-2">-$291 Mn</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             India runs a trade deficit primarily due to the high value and volume of Copper Ore imports, which are essential for India's domestic industry.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Deficit Trend Analysis</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            The deficit is structural (Commodity driven). However, Indian exports (Autos/Pharma) are growing steadily, preventing the gap from widening excessively despite rising Copper prices.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2019-20</div>
                <div className="text-2xl font-black text-red-600">-$226 Mn</div>
                <div className="text-[10px] font-bold text-red-700">Deficit</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2022-23 (High)</div>
                <div className="text-2xl font-black text-red-600">-$402 Mn</div>
                <div className="text-[10px] font-bold text-red-700">Deficit</div>
             </div>
             <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <div className="text-[10px] font-black uppercase text-blue-400 mb-1">2023-24 (Current)</div>
                <div className="text-2xl font-black text-red-600">-$291 Mn</div>
                <div className="text-[10px] font-bold text-green-700">Improving</div>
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
                  <span className="w-3 h-3 rounded-full bg-blue-500"></span> Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-red-600"></span> Imports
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
                  <Bar dataKey="exports" name="India Exports" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={40} />
                  <Bar dataKey="imports" name="India Imports" fill="#dc2626" radius={[4, 4, 0, 0]} barSize={40} />
                  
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
                         <td className="px-6 py-4 text-right text-blue-600 font-medium">{row.exports}</td>
                         <td className="px-6 py-4 text-right text-red-700 font-medium">{row.imports}</td>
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

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="03" title="Goods Inventory (PTA)" subtitle="Concessions & Major Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'Chile Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-red-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All' : f === 'Chile Export' ? 'Imports from Chile' : 'Exports to Chile'}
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
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'Chile Export' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                         {item.origin === 'Chile Export' ? 'Import to India' : 'Export from India'}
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
      <SectionHeader number="04" title="Logistics & Mining" subtitle="Corridors & Assets" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Connectivity Matrix</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-red-700 flex items-center justify-center text-white shrink-0">
                       <l.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-xs font-black text-red-400 uppercase mb-1">{l.mode}</div>
                       <div className="text-sm font-bold text-white leading-tight mb-1">{l.title}</div>
                       <div className="text-[10px] text-slate-400 leading-snug">{l.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-red-50 p-8 rounded-[2.5rem] border border-red-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-red-900 mb-4">Strategic Minerals: The Lithium Triangle</h3>
            <p className="text-sm text-red-800/80 mb-6 leading-relaxed">
               Chile, along with Bolivia and Argentina, forms the "Lithium Triangle" holding a majority of the world's lithium. India's state-owned KABIL (Khanij Bidesh India Ltd) is actively engaging with Chilean entities (like ENAMI and Codelco) to secure long-term lithium and copper supplies.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Resource Security</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">Critical</div>
                     <div className="text-[10px] font-bold text-slate-500">For India's EV Goals</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-red-600">KABIL Engagement</div>
                     <div className="text-[10px] text-slate-400">Ongoing Talks</div>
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
      <SectionHeader number="05" title="Strategic Impact" subtitle="PTA Expansion (2017)" />

      <div className="bg-blue-50 border border-blue-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-2xl text-blue-700">
               <Landmark className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-blue-900 mb-2">Expansion from 2007 to 2017</h3>
               <p className="text-sm text-blue-800/80 leading-relaxed max-w-4xl">
                  The initial PTA (2007) was limited. The 2017 expansion was a game-changer, increasing coverage from ~474 tariff lines to nearly 2,800 lines. India offered concessions on 1,031 products, while Chile offered concessions on 1,798 products.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Access</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Agriculture</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Chile gained vital access for its Fruits (Apples, Kiwis, Cherries) to the vast Indian consumer market.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Exports</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Pharma & Autos</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Indian generics and vehicles received tariff cuts, helping them compete against Japanese and Korean brands in Chile.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Future</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">CEPA Negotiations</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Both nations are currently discussing upgrading the PTA to a full Comprehensive Economic Partnership Agreement (CEPA).
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="Agreement Status & Future" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Timeline</h3>
        <div className="flex justify-between items-center min-w-[600px] gap-4">
           <Step number="1" title="Initial PTA" status="Aug 2007" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="2" title="Negotiations" status="2010-16" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="3" title="Expansion Signed" status="Sep 2016" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="4" title="Active (Expanded)" status="May 2017" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="5" title="CEPA Talks" status="Ongoing" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-red-600" /> Success Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Resource Security (Copper)" score="95%" color="bg-emerald-500" />
                <ScoreBar label="Market Access (Pharma/Auto)" score="85%" color="bg-emerald-500" />
                <ScoreBar label="Trade Balance (Deficit)" score="40%" color="bg-red-500" />
                <ScoreBar label="Logistics Efficiency" score="60%" color="bg-blue-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-red-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Ministry of Commerce & Industry (GoI).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce" url="https://commerce.gov.in" />
                <AuthButton title="Embassy of India, Santiago" url="https://www.eoissantiago.gov.in/" />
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
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-red-600' : 'text-blue-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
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
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-red-200 text-red-200 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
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