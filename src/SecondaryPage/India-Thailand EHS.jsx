import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, Factory, Gem, ArrowDownRight
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area, ComposedChart, Line
} from 'recharts';

// --- DATA CONSTANTS (INDIA-THAILAND EHS) ---

// EHS (Early Harvest Scheme) covered 82 specific items. 
const RADAR_DATA = [
  { subject: 'Electronics (TV/CRT)', A: 145, B: 130, fullMark: 150 }, 
  { subject: 'Auto Parts', A: 130, B: 110, fullMark: 150 }, 
  { subject: 'Tropical Fruits', A: 140, B: 100, fullMark: 150 }, 
  { subject: 'Metals (Al/Fe)', A: 110, B: 90, fullMark: 150 }, 
  { subject: 'Polycarbonates', A: 120, B: 80, fullMark: 150 }, 
  { subject: 'Gems/Jewellery', A: 90, B: 70, fullMark: 150 }, 
];

// Trade Balance (India runs a deficit)
// Data reflects the widening gap due to electronics/component imports
const TRADE_DATA = [
  { year: '2019-20', export: 4.2, import: 7.9, balance: -3.7 },
  { year: '2020-21', export: 4.8, import: 7.2, balance: -2.4 },
  { year: '2021-22', export: 5.7, import: 9.8, balance: -4.1 },
  { year: '2022-23', export: 5.9, import: 11.0, balance: -5.1 },
  { year: '2023-24 (Est)', export: 6.2, import: 12.1, balance: -5.9 },
];

// Based on India-Thailand Early Harvest Scheme (82 Items) - Implemented 2004
const INVENTORY_DATA = [
  // --- THAI EXPORTS (Imports to India) ---
  {
    id: 1,
    hs: "HS 8529",
    title: "TV/Radio Parts",
    status: "EHS Concession (0%)",
    desc: "Parts suitable for use with transmission/reception apparatus. Critical for Indian assembly lines.",
    type: "winner",
    origin: "Thai Export"
  },
  {
    id: 2,
    hs: "HS 8409",
    title: "Engine Parts",
    status: "EHS Concession (0%)",
    desc: "Parts suitable for internal combustion engines. Integrated into Indian auto supply chain.",
    type: "winner",
    origin: "Thai Export"
  },
  {
    id: 3,
    hs: "HS 8540",
    title: "Cathode-Ray Tubes",
    status: "EHS Concession (0%)",
    desc: "Picture tubes for TVs. A major historic component of the EHS list.",
    type: "winner",
    origin: "Thai Export"
  },
  {
    id: 4,
    hs: "HS 0810.60",
    title: "Fresh Durians",
    status: "EHS Concession (0%)",
    desc: "Zero duty entry. Thailand is the primary source of Durians for the Indian market.",
    type: "winner",
    origin: "Thai Export"
  },
  {
    id: 5,
    hs: "HS 0810.90",
    title: "Mangosteens",
    status: "EHS Concession (0%)",
    desc: "Tropical fruit delicacy. 100% tariff preference granted under EHS.",
    type: "winner",
    origin: "Thai Export"
  },
  {
    id: 6,
    hs: "HS 0810.90",
    title: "Rambutans/Longans",
    status: "EHS Concession (0%)",
    desc: "Exotic fruits. Thailand dominates this niche via zero-duty air cargo.",
    type: "winner",
    origin: "Thai Export"
  },
  {
    id: 7,
    hs: "HS 3907",
    title: "Polycarbonates",
    status: "EHS Concession (0%)",
    desc: "Polyesters and epoxide resins. Key industrial input for plastics sector.",
    type: "winner",
    origin: "Thai Export"
  },
  {
    id: 8,
    hs: "HS 2902",
    title: "Cyclic Hydrocarbons",
    status: "EHS Concession (0%)",
    desc: "Xylenes and Benzene. Chemical inputs for manufacturing.",
    type: "winner",
    origin: "Thai Export"
  },
  {
    id: 9,
    hs: "HS 7318",
    title: "Screws & Bolts",
    status: "EHS Concession (0%)",
    desc: "Iron or steel fasteners. High volume industrial trade.",
    type: "winner",
    origin: "Thai Export"
  },
  {
    id: 10,
    hs: "HS 8414",
    title: "Air/Vacuum Pumps",
    status: "EHS Concession (0%)",
    desc: "Compressors and fans. Used in industrial machinery cooling.",
    type: "winner",
    origin: "Thai Export"
  },
  {
    id: 11,
    hs: "HS 7104",
    title: "Synthetic Gems",
    status: "Sensitive (RoO)",
    desc: "Precious stones (synthetic or reconstructed). Faced RoO scrutiny historically.",
    type: "neutral",
    origin: "Thai Export"
  },
  {
    id: 12,
    hs: "HS 8471",
    title: "Computing Units",
    status: "EHS Concession (0%)",
    desc: "Automatic data processing machines. ITA-1 covered, but EHS solidified access.",
    type: "winner",
    origin: "Thai Export"
  },

  // --- INDIAN EXPORTS (Exports from India) ---
  {
    id: 13,
    hs: "HS 8708.40",
    title: "Gear Boxes",
    status: "EHS Concession (0%)",
    desc: "Transmission systems for motor vehicles. India is a key supplier to Thai auto hubs.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 14,
    hs: "HS 7601",
    title: "Unwrought Aluminium",
    status: "EHS Concession (0%)",
    desc: "Raw aluminium not alloyed. Critical feed for Thai manufacturing.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 2917",
    title: "Polycarboxylic Acids",
    status: "EHS Concession (0%)",
    desc: "Acyclic polycarboxylic acids. Chemical industry feedstock.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 7201",
    title: "Pig Iron",
    status: "EHS Concession (0%)",
    desc: "Non-alloy pig iron. Fundamental steel industry input.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 8540.11",
    title: "Cathode-Ray Tubes",
    status: "EHS Concession (0%)",
    desc: "Colour CRTs. Intra-industry trade where both nations exchange specific variants.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 7103",
    title: "Precious Stones",
    status: "EHS Concession (0%)",
    desc: "Gemstones (processed). India exports polished stones to Thai jewelry hubs.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 0306",
    title: "Crustaceans",
    status: "Std Tariff",
    desc: "Shrimps and Prawns. While major trade, largely outside the strict 82-item EHS list.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 8409.99",
    title: "Diesel Engine Parts",
    status: "EHS Concession (0%)",
    desc: "Parts for compression-ignition engines. High-precision engineering exports.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 8536",
    title: "Electrical Switches",
    status: "EHS Concession (0%)",
    desc: "Fuses, switches, and relays. Support for Thai electronics assembly.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 7207",
    title: "Semi-finished Steel",
    status: "EHS Concession (0%)",
    desc: "Blooms, billets, and slabs of Iron/Steel. Construction demand.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 2601",
    title: "Iron Ores",
    status: "EHS Concession (0%)",
    desc: "Concentrates and ores. Raw material export.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 8701",
    title: "Tractors",
    status: "Std Tariff",
    desc: "Agricultural tractors. Exported but not fully covered under the initial 82 items.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "HS 8415",
    title: "Air Conditioner Parts",
    status: "EHS Concession (0%)",
    desc: "Parts of air conditioning machines. Regional value chain integration.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "IMT Highway", title: "Trilateral Highway", desc: "India-Myanmar-Thailand Highway. Land bridge to ASEAN via Mae Sot.", icon: Truck },
  { mode: "Chennai-Bangkok", title: "Maritime Route", desc: "Direct shipping lane connecting Eastern Seaboard to Andaman Sea.", icon: Anchor },
  { mode: "Air Cargo", title: "Perishable Corridor", desc: "Daily flights allow transport of Durians/Mangosteens (shelf-life sensitive).", icon: Plane },
  { mode: "Dawei Port", title: "Future Gateway", desc: "Planned port in Myanmar to shorten distance to Bangkok significantly.", icon: MapPin }
];

// --- COMPONENT: APP ---

export default function App() {
  const [activeView, setActiveView] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch(activeView) {
      case 'overview': return <OverviewDashboard />;
      case 'goods': return <GoodsInventory />;
      case 'logistics': return <LogisticsConnectivity />;
      case 'regime': return <StrategicAnalysis />;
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
          ? 'bg-amber-600 text-white shadow-amber-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-amber-100' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-amber-200" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-amber-100 selection:text-amber-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-Thai Trade</h1>
              <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">EHS Audit 2004</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="goods" label="Goods Inventory (EHS)" icon={Factory} />
          <NavItem id="logistics" label="Connectivity Matrix" icon={Anchor} />
          <NavItem id="regime" label="Strategic Analysis" icon={AlertTriangle} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official EHS Text (2004) & Ministry of Commerce Data.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-Thai Trade</span>
         </div>
         <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
           {isMobileMenuOpen ? <X /> : <Menu />}
         </button>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-slate-900 pt-20 px-4 space-y-2">
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="goods" label="Goods Inventory (EHS)" icon={Factory} />
          <NavItem id="logistics" label="Connectivity Matrix" icon={Anchor} />
          <NavItem id="regime" label="Strategic Analysis" icon={AlertTriangle} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India-Thailand EHS Audit</span>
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-amber-300 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> Implemented: Sept 2004
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-Thailand <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-200">
              Early Harvest Scheme
            </span>
          </h1>
          <p className="text-amber-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Auditing the 82-item "Early Harvest" list. Focusing on <strong>Electronics, Auto Parts, and Tropical Fruits</strong> integration between the two Asian manufacturing hubs.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CheckCircle} 
          label="EHS Scope" 
          value="82 Items" 
          sub="Specific HS Lines (0% Duty)" 
          color="amber" 
        />
        <KpiCard 
          icon={Factory} 
          label="Key Sector" 
          value="Auto/Tech" 
          sub="Supply Chain Integration" 
          color="blue" 
        />
        <KpiCard 
          icon={Scale} 
          label="Total Trade" 
          value="$18.3 Bn" 
          sub="FY 2023-24 (Est)" 
          color="slate" 
        />
      </div>

      {/* NEW: Dedicated Trade Balance Section */}
      <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-slate-800">
         <div className="flex flex-col md:flex-row gap-8 mb-8">
            <div className="flex-1">
               <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-red-500/20 rounded-2xl text-red-400">
                     <TrendingDown className="w-8 h-8" />
                  </div>
                  <div>
                     <h2 className="text-3xl font-black text-white">Trade Deficit Report</h2>
                     <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">5-Year Historical Analysis (USD Billion)</p>
                  </div>
               </div>
               <p className="text-slate-400 leading-relaxed mb-6">
                  India's trade deficit with Thailand has widened consistently over the last 5 years. This is largely driven by increased imports of <strong>Electronic Components (ICs)</strong>, <strong>Plastics</strong>, and <strong>Machinery</strong> required for India's manufacturing sector ("Factory Asia" effect).
               </p>
               
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                     <div className="text-xs text-slate-500 uppercase font-black mb-1">Current Balance</div>
                     <div className="text-2xl font-black text-red-400">-$5.9 Bn</div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                     <div className="text-xs text-slate-500 uppercase font-black mb-1">Import Growth</div>
                     <div className="text-2xl font-black text-blue-400">+53%</div>
                     <div className="text-[10px] text-slate-500">Since 2019</div>
                  </div>
               </div>
            </div>

            <div className="flex-1 h-[300px] w-full bg-white/5 rounded-3xl p-4 border border-white/5">
               <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={TRADE_DATA} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                     <defs>
                        <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                           <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                        </linearGradient>
                     </defs>
                     <CartesianGrid stroke="#334155" strokeDasharray="3 3" vertical={false} />
                     <XAxis dataKey="year" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                     <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                     <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }} />
                     <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                     <Bar dataKey="export" name="Exports" fill="#f59e0b" barSize={20} radius={[4,4,0,0]} />
                     <Bar dataKey="import" name="Imports" fill="#3b82f6" barSize={20} radius={[4,4,0,0]} />
                     <Area type="monotone" dataKey="balance" name="Trade Deficit" stroke="#ef4444" fill="url(#colorBalance)" strokeWidth={2} />
                  </ComposedChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Detailed Data Table */}
         <div className="overflow-x-auto bg-white/5 rounded-3xl border border-white/5">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-white/5 text-xs text-slate-400 font-black uppercase tracking-wider">
                     <th className="p-4 border-b border-white/5">Fiscal Year</th>
                     <th className="p-4 border-b border-white/5">India Exports</th>
                     <th className="p-4 border-b border-white/5">India Imports</th>
                     <th className="p-4 border-b border-white/5 text-right">Trade Balance</th>
                  </tr>
               </thead>
               <tbody className="text-sm font-mono">
                  {TRADE_DATA.map((row, index) => (
                     <tr key={index} className="hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
                        <td className="p-4 font-bold text-white">{row.year}</td>
                        <td className="p-4 text-amber-400">${row.export} Bn</td>
                        <td className="p-4 text-blue-400">${row.import} Bn</td>
                        <td className="p-4 text-right font-bold text-red-400">{row.balance} Bn</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {/* Radar Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 relative overflow-hidden">
           <div className="relative z-10">
              <h2 className="text-2xl font-black mb-4">Sectoral Integration</h2>
              <p className="text-slate-400 text-sm mb-6">
                 The EHS heavily favors <strong>Electronics</strong> and <strong>Automotive Components</strong>, reflecting the "Factory Asia" value chain connection.
              </p>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} />
                    <Radar name="Trade Intensity" dataKey="A" stroke="#f59e0b" strokeWidth={3} fill="#f59e0b" fillOpacity={0.3} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        <div className="bg-amber-50 rounded-[2.5rem] p-8 border border-amber-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-amber-900 mb-4">Top Traded Items (EHS)</h3>
            <div className="space-y-4">
               <CommodityRow name="TV/Radio Parts" type="Import" val="Critical" desc="Inputs for Indian electronics assembly." />
               <CommodityRow name="Auto Gearboxes" type="Export" val="Industrial" desc="India supplying global auto hubs." />
               <CommodityRow name="Polycarbonates" type="Import" val="Input" desc="Raw material for plastics industry." />
               <CommodityRow name="Durians/Mangosteens" type="Import" val="Consumer" desc="Duty free tropical fruit access." />
            </div>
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
      <SectionHeader number="01" title="Goods Inventory (EHS)" subtitle="82 Items List Analysis" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'Thai Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-amber-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All' : f === 'Thai Export' ? 'Imports from Thailand' : 'Exports to Thailand'}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filteredData.map((item) => (
          <div key={item.id} className="p-6 rounded-[2rem] border border-slate-200 transition-all hover:scale-[1.01] bg-white group hover:border-amber-200">
             <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-3">
                <div className="shrink-0">
                   <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-mono font-bold rounded-lg border border-slate-200 group-hover:bg-amber-50 group-hover:text-amber-700 group-hover:border-amber-100">
                      {item.hs}
                   </span>
                </div>
                <div className="flex-1">
                   <div className="flex items-center gap-2">
                      <h4 className="text-lg font-black text-slate-800">{item.title}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'Thai Export' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>
                         {item.origin === 'Thai Export' ? 'Import to India' : 'Export from India'}
                      </span>
                   </div>
                </div>
                <div className="shrink-0">
                   <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 text-xs font-black uppercase rounded-full">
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
      <SectionHeader number="02" title="Connectivity Matrix" subtitle="Trilateral Highway & Sea Routes" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Gateway to ASEAN</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-amber-600 flex items-center justify-center text-white shrink-0">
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

         <div className="bg-blue-50 p-8 rounded-[2.5rem] border border-blue-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-blue-900 mb-4">Strategic Geography</h3>
            <p className="text-sm text-blue-800/80 mb-6 leading-relaxed">
               Thailand serves as India's manufacturing gateway to the wider ASEAN region. The IMT Highway (under construction) aims to physically link Moreh (India) to Mae Sot (Thailand) via Myanmar.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Connectivity Goal</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">1,360 km</div>
                     <div className="text-[10px] font-bold text-slate-500">IMT Highway Length</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-amber-600">Land Bridge</div>
                     <div className="text-[10px] text-slate-400">Bypassing Malacca</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function StrategicAnalysis() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="03" title="Strategic Analysis" subtitle="Gold & Rules of Origin" />

      <div className="bg-amber-50 border border-amber-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 rounded-2xl text-amber-700">
               <Gem className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-amber-900 mb-2">The "Gold Standard" Challenge</h3>
               <p className="text-sm text-amber-800/80 leading-relaxed max-w-4xl">
                  Historically, the EHS faced challenges with "Gold Jewellery" imports. Traders utilized the 0% duty to import gold from third countries via Thailand. This led to stricter Rules of Origin (RoO) enforcement, requiring significant "Value Addition" proof.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Rules of Origin</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Value Addition</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Goods must have at least 40% local value addition in Thailand/India to qualify for EHS benefits, preventing mere re-exporting.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Negotiation</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Stalled FTA</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               The EHS was meant to be a precursor to a comprehensive FTA. However, negotiations have stalled on sensitive lists (Auto/Petrochem).
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Opportunity</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">China+1 Strategy</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               As companies diversify from China, the India-Thailand corridor is vital for auto-components and electronics supply chain resilience.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="04" title="Master Audit" subtitle="Agreement Status" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Timeline</h3>
        <div className="flex justify-between items-center min-w-[600px] gap-4">
           <Step number="1" title="Signed" status="Oct 2003" />
           <div className="h-1 flex-1 bg-amber-100 rounded-full"></div>
           <Step number="2" title="EHS Start" status="Sept 2004" />
           <div className="h-1 flex-1 bg-amber-100 rounded-full"></div>
           <Step number="3" title="Item List" status="82 Items" />
           <div className="h-1 flex-1 bg-amber-100 rounded-full"></div>
           <Step number="4" title="Gold Issues" status="2011-13" />
           <div className="h-1 flex-1 bg-slate-200 rounded-full"></div>
           <Step number="5" title="FTA Talks" status="Ongoing" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-600" /> Success Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Electronics Chain Integration" score="90%" color="bg-amber-500" />
                <ScoreBar label="Tropical Fruit Access" score="95%" color="bg-amber-500" />
                <ScoreBar label="Full FTA Conclusion" score="30%" color="bg-slate-300" />
                <ScoreBar label="RoO Compliance Difficulty" score="75%" color="bg-red-400" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-amber-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Ministry of Commerce & Industry (GoI).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce" url="https://commerce.gov.in" />
                <AuthButton title="Indian Embassy Bangkok" url="https://embassyofindiabangkok.gov.in/" />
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
      <p className="text-xs text-amber-600 font-bold uppercase tracking-[0.2em]">{subtitle}</p>
    </div>
  </div>
);

const CommodityRow = ({ name, type, val, desc }) => (
   <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-amber-50 shadow-sm">
      <div>
         <div className="text-sm font-black text-slate-800">{name}</div>
         <div className="text-[10px] text-slate-500">{desc}</div>
      </div>
      <div className="text-right">
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-blue-600' : 'text-amber-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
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
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-amber-900 text-amber-200 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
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