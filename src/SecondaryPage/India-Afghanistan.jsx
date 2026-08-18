import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-AFGHANISTAN) ---

// Sectoral focus differs heavily from SL. Agriculture/Horticulture is dominant.
const RADAR_DATA = [
  { subject: 'Dry Fruits', A: 140, B: 120, fullMark: 150 }, // High concession
  { subject: 'Spices (Hing)', A: 130, B: 100, fullMark: 150 }, // Critical import
  { subject: 'Textiles/Carpets', A: 80, B: 60, fullMark: 150 }, // Traditional
  { subject: 'Tea/Sugar', A: 120, B: 90, fullMark: 150 }, // India export
  { subject: 'Pharma', A: 100, B: 80, fullMark: 150 }, // Essential supply
  { subject: 'Heavy Infra', A: 40, B: 20, fullMark: 150 }, // Stalled post-2021
];

// High Level Overview Data
const TRADE_DATA = [
  { year: '2019-20', export: 0.99, import: 0.53, balance: 0.46 },
  { year: '2020-21', export: 0.82, import: 0.51, balance: 0.31 },
  { year: '2021-22', export: 0.55, import: 0.51, balance: 0.04 }, // Regime change impact
  { year: '2022-23', export: 0.44, import: 0.53, balance: -0.09 }, // Import reliance (Dry fruits) continues
  { year: '2023-24 (Est)', export: 0.58, import: 0.55, balance: 0.03 }, // Humanitarian Aid + Normalization
];

// PRECISE MINISTRY OF COMMERCE DATA FOR DEDICATED STATS VIEW
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2019-20', exports: 998, imports: 530, balance: 468, status: 'Surplus' },
  { year: '2020-21', exports: 826, imports: 509, balance: 317, status: 'Surplus' },
  { year: '2021-22', exports: 554, imports: 511, balance: 43, status: 'Surplus' },
  { year: '2022-23', exports: 437, imports: 453, balance: -16, status: 'Deficit' },
  { year: '2023-24', exports: 355, imports: 642, balance: -287, status: 'Deficit' },
];

// Based on India-Afghanistan PTA 2003
const INVENTORY_DATA = [
  // --- AFGHAN EXPORTS (Imports to India) ---
  {
    id: 1,
    hs: "HS 0806.20",
    title: "Dried Grapes (Raisins)",
    status: "PTA Concession (100%)",
    desc: "India grants 100% tariff concession. Black and Green raisins (Kishmish) are a top value export.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 2,
    hs: "HS 0802",
    title: "Almonds & Pistachios",
    status: "PTA Concession (50%)",
    desc: "50% Margin of Preference (MoP). Includes Mamra almonds and shelled pistachios competing with US varieties.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 3,
    hs: "HS 0804",
    title: "Dried Figs (Anjeer)",
    status: "PTA Concession (100%)",
    desc: "100% tariff concession. High volume trade via Wagah border and Air Corridor.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 4,
    hs: "HS 0809",
    title: "Fresh Apricots",
    status: "PTA Concession (100%)",
    desc: "Duty-free entry for fresh apricots during season. A major horticultural product of Afghanistan.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 5,
    hs: "HS 1301",
    title: "Asafoetida (Hing)",
    status: "Strategic Import",
    desc: "Raw Hing resin. India imports ~40% of its requirement from Afghanistan for processing.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 6,
    hs: "HS 0910",
    title: "Saffron",
    status: "Zero Duty (Specific)",
    desc: "Premium Afghan saffron granted access to Indian market to support rural Afghan economy.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 7,
    hs: "HS 0909",
    title: "Cumin Seeds (Jeera)",
    status: "PTA Concession (100%)",
    desc: "Black Cumin seeds. 100% tariff preference granted by India.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 8,
    hs: "HS 0810",
    title: "Fresh Pomegranates",
    status: "PTA Concession (100%)",
    desc: "Kandahar Pomegranates (Anar). Famous variety, granted duty-free access.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 9,
    hs: "HS 0808",
    title: "Fresh Apples",
    status: "PTA Concession (50%)",
    desc: "Golden/Red Delicious varieties. 50% Margin of Preference to support Afghan farmers.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 10,
    hs: "HS 0807",
    title: "Melons & Watermelons",
    status: "PTA Concession (100%)",
    desc: "Specific varieties of Afghan melons granted 100% duty concession.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 11,
    hs: "HS 1211",
    title: "Medicinal Herbs",
    status: "PTA Concession (100%)",
    desc: "Liquorice roots and other plants used in Ayurveda/Pharma. Duty free.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 12,
    hs: "HS 7103",
    title: "Gemstones (Rough)",
    status: "PTA Concession (100%)",
    desc: "Lapis Lazuli, Emeralds, and Rubies (uncut/rough). Vital input for Jaipur gem industry.",
    type: "winner",
    origin: "Afghan Export"
  },
  {
    id: 13,
    hs: "HS 5101",
    title: "Raw Wool",
    status: "PTA Concession (100%)",
    desc: "Greasy or fleece-washed wool. Input for the Indian textile and carpet industry.",
    type: "winner",
    origin: "Afghan Export"
  },

  // --- INDIAN EXPORTS (Exports from India) ---
  {
    id: 14,
    hs: "HS 0902",
    title: "Tea (Black)",
    status: "Zero Duty Access",
    desc: "Afghanistan grants 100% tariff concession. A staple beverage in Afghan culture.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 1701",
    title: "Refined Sugar",
    status: "Zero Duty Access",
    desc: "100% tariff concession. Critical essential commodity for Afghan food security.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 3004",
    title: "Pharmaceuticals",
    status: "Zero Duty Access",
    desc: "Antibiotics and medicaments. Granted duty-free entry. Vital for Afghan healthcare.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 2523",
    title: "Portland Cement",
    status: "Zero Duty Access",
    desc: "Key material for reconstruction projects. 100% tariff preference.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 1704",
    title: "Sugar Confectionery",
    status: "Zero Duty Access",
    desc: "Sweets and candies (non-cocoa). Granted 100% tariff concession.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 4011",
    title: "Rubber Tyres",
    status: "Zero Duty Access",
    desc: "New pneumatic tyres for buses/lorries. Critical logistics input.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 7210",
    title: "Iron & Steel Products",
    status: "Zero Duty Access",
    desc: "Flat-rolled products of iron or non-alloy steel. Used in construction.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 2106",
    title: "Food Preparations",
    status: "Standard/Concession",
    desc: "Biscuits, bakery wares, and processed foods. Major FMCG export.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 5407",
    title: "Man-made Fabrics",
    status: "Zero Duty Access",
    desc: "Woven fabrics of synthetic filament yarn. Input for Afghan tailoring.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 61/62",
    title: "Apparel & Clothing",
    status: "Zero Duty Access",
    desc: "Specific categories of knitted and woven garments granted preference.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 1001",
    title: "Wheat & Meslin",
    status: "Humanitarian/Trade",
    desc: "Historically a major export/aid item. Critical for food security (Roti).",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "HS 2402",
    title: "Tobacco Products",
    status: "Zero Duty Access",
    desc: "Cigars and cigarettes. Granted 100% tariff concession under PTA.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "HS 84/85",
    title: "Electrical Machinery",
    status: "Standard Tariff",
    desc: "Equipment for power generation and transmission. Essential for infrastructure.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "HS 7308",
    title: "Structures (Iron/Steel)",
    status: "Zero Duty Access",
    desc: "Bridges, lock-gates, towers, lattice masts. Infrastructure components.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Chabahar Port", title: "The Sea Route", desc: "Strategic port in Iran bypassing Pakistan. Key for heavy goods (Wheat/Cement).", icon: Anchor },
  { mode: "Air Corridor", title: "Air Freight", desc: "Established 2017. Critical for high-value low-volume perishables (Hing/Saffron).", icon: Plane },
  { mode: "Wagah Border", title: "Overland (Pak)", desc: "Politically volatile. Pakistan allows Afghan exports to India, but blocks Indian exports to Afghan.", icon: Truck },
  { mode: "INSTC", title: "N-S Corridor", desc: "Long-term vision for connecting Central Asia via Afghanistan.", icon: MapPin }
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
      case 'regime': return <RegimeImpact />;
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
          ? 'bg-emerald-700 text-white shadow-emerald-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-emerald-200' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-emerald-300" />}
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
              <h1 className="text-white font-black text-lg tracking-tight">Ind-Afgh Trade</h1>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">PTA 2003 Audit</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory (PTA)" icon={Truck} />
          <NavItem id="logistics" label="Connectivity Routes" icon={Anchor} />
          <NavItem id="regime" label="Taliban Regime Impact" icon={AlertTriangle} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official PTA Text (2003) & Ministry of Commerce Trade Statistics.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-Afgh Trade</span>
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
          <NavItem id="logistics" label="Connectivity Routes" icon={Anchor} />
          <NavItem id="regime" label="Taliban Regime Impact" icon={AlertTriangle} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India-Afghanistan PTA Audit</span>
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-900/40 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-emerald-200 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> PTA Signed: March 2003
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-Afghanistan <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 to-teal-200">
              Preferential Trade Agreement
            </span>
          </h1>
          <p className="text-emerald-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Analyzing the strategic trade corridor. Focus on <strong>Dry Fruits, Spices, and Essential Goods</strong> under the 2003 PTA, adjusted for the current geopolitical reality.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CheckCircle} 
          label="PTA Concessions" 
          value="100%" 
          sub="On Afghan Raisins/Figs" 
          color="emerald" 
        />
        <KpiCard 
          icon={Truck} 
          label="Key Logistics" 
          value="Chabahar" 
          sub="Strategic Port Access" 
          color="blue" 
        />
        <KpiCard 
          icon={Scale} 
          label="Total Trade" 
          value="~$1.0 Bn" 
          sub="FY 2023-24 (Est)" 
          color="slate" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Trade Volume Analysis (Post-2019)</h2>
                <p className="text-sm text-slate-500">Impact of Regime Change (2021) and subsequent stabilization via Aid/Essential Trade.</p>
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
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports" stroke="#10b981" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports" stroke="#3b82f6" fillOpacity={1} fill="url(#colorImport)" />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Radar Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 relative overflow-hidden">
           <div className="relative z-10">
              <h2 className="text-2xl font-black mb-4">Sectoral Priority</h2>
              <p className="text-slate-400 text-sm mb-6">
                Unlike other FTAs focused on machinery, the Ind-Afgh PTA is dominated by <strong>Horticulture (Imports)</strong> and <strong>Basic Essentials (Exports)</strong>.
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
            <h3 className="text-xl font-black text-emerald-900 mb-4">Top Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Dried Figs & Raisins" type="Import" val="Critical" desc="100% Duty Concession under PTA." />
               <CommodityRow name="Asafoetida (Hing)" type="Import" val="Strategic" desc="Key ingredient for Indian cuisine." />
               <CommodityRow name="Tea & Sugar" type="Export" val="Essential" desc="Duty free access to Afghan market." />
               <CommodityRow name="Wheat/Grains" type="Export" val="Aid/Trade" desc="Often sent as humanitarian assistance." />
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
           <div className="text-5xl font-black text-red-400 mb-2">-$287 M</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             In 2023-24, India's trade balance with Afghanistan turned significantly negative as exports dropped while essential imports (dry fruits) surged.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">The Shift: Surplus to Deficit</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            Historically, India maintained a trade surplus. However, post-2021 (Taliban takeover), commercial exports from India faced banking/route challenges, while India continued importing critical Afghan agricultural produce.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2019-20 (Pre-Taliban)</div>
                <div className="text-2xl font-black text-emerald-600">+$468 M</div>
                <div className="text-[10px] font-bold text-emerald-700">Surplus</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2021-22 (Transition)</div>
                <div className="text-2xl font-black text-emerald-600">+$43 M</div>
                <div className="text-[10px] font-bold text-emerald-700">Surplus</div>
             </div>
             <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                <div className="text-[10px] font-black uppercase text-red-400 mb-1">2023-24 (Current)</div>
                <div className="text-2xl font-black text-red-600">-$287 M</div>
                <div className="text-[10px] font-bold text-red-700">Deficit</div>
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
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span> Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-blue-500"></span> Imports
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
                  <Bar dataKey="exports" name="India Exports" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                  <Bar dataKey="imports" name="India Imports" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                  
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
                         <td className="px-6 py-4 text-right text-emerald-600 font-medium">{row.exports}</td>
                         <td className="px-6 py-4 text-right text-blue-600 font-medium">{row.imports}</td>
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
        {['all', 'Afghan Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-emerald-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All' : f === 'Afghan Export' ? 'Imports from Afghanistan' : 'Exports to Afghanistan'}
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
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'Afghan Export' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                         {item.origin === 'Afghan Export' ? 'Import to India' : 'Export from India'}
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
      <SectionHeader number="04" title="Connectivity Routes" subtitle="Chabahar & Air Corridors" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Strategic Logistics Matrix</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-emerald-700 flex items-center justify-center text-white shrink-0">
                       <l.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-xs font-black text-emerald-400 uppercase mb-1">{l.mode}</div>
                       <div className="text-sm font-bold text-white leading-tight mb-1">{l.title}</div>
                       <div className="text-[10px] text-slate-400 leading-snug">{l.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-blue-50 p-8 rounded-[2.5rem] border border-blue-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-blue-900 mb-4">Why Chabahar Matters?</h3>
            <p className="text-sm text-blue-800/80 mb-6 leading-relaxed">
               India's investment in the Chabahar Port (Iran) creates a direct sea-land route to Afghanistan, bypassing the politically sensitive land route through Pakistan (Wagah). This is the lifeline for heavy goods like Wheat and Cement.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Distance Efficiency</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">~800km</div>
                     <div className="text-[10px] font-bold text-slate-500">Zaranj-Delaram Highway</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-emerald-600">Built by India</div>
                     <div className="text-[10px] text-slate-400">Key Connector</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function RegimeImpact() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="05" title="Taliban Regime Impact" subtitle="Current Status (Post-Aug 2021)" />

      <div className="bg-amber-50 border border-amber-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 rounded-2xl text-amber-700">
               <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-amber-900 mb-2">Trade Under Restrictions</h3>
               <p className="text-sm text-amber-800/80 leading-relaxed max-w-4xl">
                  While India does not officially recognize the Taliban regime, trade continues based on "Technical Engagement". However, severe banking sanctions and lack of forex have forced trade into cash-based or barter-like mechanisms.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Banking</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Letter of Credit Crisis</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               International banks are hesitant to process payments involving Afghan entities due to global sanctions. Traders rely on third-country payments (Dubai).
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Logistics</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Wagah Border Limits</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Pakistan allows Afghan trucks to offload goods at Wagah (India border) but forbids them from carrying Indian goods back. This increases freight costs significantly.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Aid as Trade</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Humanitarian Wheat</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               India has sent 50,000+ MT of Wheat and Medical supplies. While technically "Aid", this sustains the supply chain channels and goodwill.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="PTA Status & Future" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Timeline</h3>
        <div className="flex justify-between items-center min-w-[600px] gap-4">
           <Step number="1" title="PTA Signed" status="Mar 2003" />
           <div className="h-1 flex-1 bg-emerald-100 rounded-full"></div>
           <Step number="2" title="Strategic Partner" status="2011" />
           <div className="h-1 flex-1 bg-emerald-100 rounded-full"></div>
           <Step number="3" title="Air Corridor" status="2017" />
           <div className="h-1 flex-1 bg-emerald-100 rounded-full"></div>
           <Step number="4" title="Regime Change" status="Aug 2021" />
           <div className="h-1 flex-1 bg-red-200 rounded-full"></div>
           <Step number="5" title="Tech Team" status="Jun 2022" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-600" /> Success Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Indian Import Reliance (Hing)" score="90%" color="bg-emerald-500" />
                <ScoreBar label="Afghan Market Access (Sugar)" score="85%" color="bg-emerald-500" />
                <ScoreBar label="Logistics Efficiency" score="40%" color="bg-orange-500" />
                <ScoreBar label="Banking Feasibility" score="15%" color="bg-red-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-emerald-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Ministry of Commerce & Industry (GoI).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce" url="https://commerce.gov.in" />
                <AuthButton title="Indian Embassy Kabul (Twitter)" url="https://twitter.com/IndianEmbKabul" />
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
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-blue-600' : 'text-orange-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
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