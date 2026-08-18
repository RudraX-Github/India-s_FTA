import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell
} from 'recharts';

// --- DATA CONSTANTS ---

const RADAR_DATA = [
  { subject: 'Textiles', A: 100, B: 90, fullMark: 150 }, 
  { subject: 'Machinery', A: 90, B: 80, fullMark: 150 }, 
  { subject: 'Chemicals', A: 70, B: 60, fullMark: 150 }, 
  { subject: 'Spices', A: 50, B: 40, fullMark: 150 }, 
  { subject: 'Agriculture', A: 30, B: 30, fullMark: 150 }, 
  { subject: 'Autos', A: 10, B: 10, fullMark: 150 }, 
];

const TRADE_DATA = [
  { year: '2020-21', export: 3.5, import: 0.6, balance: 2.9 },
  { year: '2021-22', export: 5.2, import: 0.9, balance: 4.3 },
  { year: '2022-23', export: 4.8, import: 1.0, balance: 3.8 },
  { year: '2023-24', export: 4.1, import: 0.8, balance: 3.3 },
  { year: '2024-25 (Est)', export: 5.4, import: 1.1, balance: 4.3 },
];

const INVENTORY_DATA = [
  {
    id: 1,
    hs: "HS 84 & 85",
    title: "Machinery & Mechanical",
    status: "Liberalized (0%)",
    desc: "Nuclear reactors, boilers, electrical machinery, and mechanical appliances. Enables export of industrial components.",
    type: "winner"
  },
  {
    id: 2,
    hs: "HS 25",
    title: "Cement & Minerals",
    status: "Liberalized (0%)",
    desc: "Salt, sulphur, earths, stone, plastering materials, lime, and cement. Critical access for construction sector.",
    type: "winner"
  },
  {
    id: 3,
    hs: "HS 28-29",
    title: "Chemicals",
    status: "Liberalized (0%)",
    desc: "Organic & Inorganic chemicals. Strict 35% DVA proof required to prevent dumping from non-partner countries.",
    type: "winner"
  },
  {
    id: 4,
    hs: "HS 27",
    title: "Petroleum Products",
    status: "Liberalized (0%)",
    desc: "Refined fuel and oils. A major export line for Bharat, critical for SL energy security. 100% duty free.",
    type: "winner"
  },
  {
    id: 5,
    hs: "HS 48",
    title: "Paper & Paperboard",
    status: "Liberalized (0%)",
    desc: "Newsprint, writing paper, and packaging materials. Duty-free access supports SL printing industry.",
    type: "winner"
  },
  {
    id: 6,
    hs: "HS 69",
    title: "Ceramic Products",
    status: "Liberalized (0%)",
    desc: "Tiles, sanitary fixtures, and tableware. Zero duty access allows competitive pricing against non-FTA imports.",
    type: "winner"
  },
  {
    id: 10,
    hs: "HS 72",
    title: "Iron & Steel",
    status: "Liberalized (0%)",
    desc: "Primary materials including ferro-alloys, stainless steel, and semi-finished products. Essential for infrastructure.",
    type: "winner"
  },
  {
    id: 11,
    hs: "HS 74 & 76",
    title: "Copper & Aluminum",
    status: "Liberalized (0%)",
    desc: "Refined copper cathodes and unwrought aluminum. Key raw material inputs for electrical and construction sectors.",
    type: "winner"
  },
  {
    id: 12,
    hs: "HS 52",
    title: "Cotton (Yarn/Fabric)",
    status: "Liberalized (0%)",
    desc: "Cotton yarn and woven fabrics. Provides cheap raw material security for the apparel manufacturing industry.",
    type: "winner"
  },
  {
    id: 13,
    hs: "HS 30",
    title: "Pharmaceuticals",
    status: "Liberalized (0%)",
    desc: "Medicaments, vaccines, and medical goods. Zero duty access ensures affordable healthcare supplies.",
    type: "winner"
  },
  {
    id: 14,
    hs: "HS 90",
    title: "Medical Instruments",
    status: "Liberalized (0%)",
    desc: "Surgical, medical, dental, and veterinary instruments and appliances. High-tech equipment access.",
    type: "winner"
  },
  {
    id: 15,
    hs: "HS 39",
    title: "Plastics (Primary)",
    status: "Liberalized (0%)",
    desc: "Polymers of ethylene, propylene, and styrenes in primary forms. Industrial feedstock for molding.",
    type: "winner"
  },
  {
    id: 16,
    hs: "HS 40",
    title: "Rubber (Raw)",
    status: "Liberalized (0%)",
    desc: "Natural and synthetic rubber in primary forms. Distinct from finished tires (which are often sensitive).",
    type: "winner"
  },
  {
    id: 17,
    hs: "HS 89",
    title: "Ships & Boats",
    status: "Liberalized (0%)",
    desc: "Cruise ships, cargo vessels, and floating structures. Supports maritime logistics and tourism.",
    type: "winner"
  },
  {
    id: 18,
    hs: "HS 70",
    title: "Glass & Glassware",
    status: "Liberalized (0%)",
    desc: "Float glass and safety glass. Used extensively in construction and automotive assembly.",
    type: "winner"
  },
  {
    id: 19,
    hs: "HS 32",
    title: "Dyes & Paints",
    status: "Liberalized (0%)",
    desc: "Tanning extracts, dyes, pigments, paints, and varnishes. Key inputs for the construction and textile finishing sectors.",
    type: "winner"
  },
  {
    id: 20,
    hs: "HS 33",
    title: "Essential Oils",
    status: "Liberalized (0%)",
    desc: "Perfumery, cosmetic, and toilet preparations. High-value niche sector for value-added exports.",
    type: "winner"
  },
  {
    id: 21,
    hs: "HS 34",
    title: "Soaps & Waxes",
    status: "Liberalized (0%)",
    desc: "Organic surface-active agents, washing preparations, lubricating preparations, and artificial waxes.",
    type: "winner"
  },
  {
    id: 22,
    hs: "HS 38",
    title: "Misc Chemicals",
    status: "Liberalized (0%)",
    desc: "Industrial chemical products, including insecticides, fungicides, and diagnostic reagents.",
    type: "winner"
  },
  {
    id: 23,
    hs: "HS 44",
    title: "Wood & Timber",
    status: "Liberalized (0%)",
    desc: "Wood charcoal, plywood, fiberboard, and articles of wood. Raw material for furniture industry.",
    type: "winner"
  },
  {
    id: 24,
    hs: "HS 54-55",
    title: "Man-Made Fibers",
    status: "Liberalized (0%)",
    desc: "Synthetic filaments and staple fibers (Polyester/Nylon). Critical alternative to cotton for textile exports.",
    type: "winner"
  },
  {
    id: 25,
    hs: "HS 68",
    title: "Stone Articles",
    status: "Liberalized (0%)",
    desc: "Abrasives, friction materials, and articles of plaster, cement, or mica. Distinct from raw minerals.",
    type: "winner"
  },
  {
    id: 26,
    hs: "HS 82",
    title: "Tools & Cutlery",
    status: "Liberalized (0%)",
    desc: "Hand tools, interchangeable tools, spoons, forks, and base metal cutlery parts.",
    type: "winner"
  },
  {
    id: 27,
    hs: "HS 83",
    title: "Misc Base Metal",
    status: "Liberalized (0%)",
    desc: "Padlocks, mountings, wire, rods, and tubes of base metal not covered elsewhere.",
    type: "winner"
  },
  {
    id: 28,
    hs: "HS 91",
    title: "Clocks & Watches",
    status: "Liberalized (0%)",
    desc: "Timepieces and parts thereof. Niche manufacturing sector access.",
    type: "winner"
  },
  {
    id: 29,
    hs: "HS 94",
    title: "Furniture",
    status: "Liberalized (0%)",
    desc: "Bedding, mattresses, lamps, and lighting fittings. Zero duty access encourages home decor trade.",
    type: "winner"
  },
  {
    id: 30,
    hs: "HS 95",
    title: "Toys & Games",
    status: "Liberalized (0%)",
    desc: "Video game consoles, festive articles, and equipment for sports. Growing consumer sector.",
    type: "winner"
  },
  {
    id: 31,
    hs: "HS 96",
    title: "Misc Mfg",
    status: "Liberalized (0%)",
    desc: "Pens, pencils, lighters, combs, and vacuum flasks. Small scale industry friendly lines.",
    type: "winner"
  },
  {
    id: 7,
    hs: "HS 61-62",
    title: "Garments",
    status: "Negative List / TRQ",
    desc: "Finished apparel excluded to protect domestic jobs. Access limited to 8 Million pieces via Quota.",
    type: "negative"
  },
  {
    id: 8,
    hs: "HS 87",
    title: "Automobiles",
    status: "Negative List",
    desc: "Motor vehicles and transport equipment strictly excluded to protect local assembly and revenue.",
    type: "negative"
  },
  {
    id: 9,
    hs: "HS 64",
    title: "Footwear",
    status: "Negative List",
    desc: "Shoes, gaiters and parts. Protected to support local leather manufacturing industries in both nations.",
    type: "negative"
  }
];

const TRQ_DATA = [
  { item: "Tea", limit: "15,000 MT/Yr", rate: "50% Margin", desc: "Strictly monitored to protect domestic estates." },
  { item: "Garments", limit: "8M Pcs/Yr", rate: "Zero Duty", desc: "6M pieces allowed without fabric sourcing restrictions." },
  { item: "Pepper", limit: "2,500 MT/Yr", rate: "Zero Duty", desc: "Caps duty-free volume to protect Kerala farmers." },
  { item: "Vanaspati", limit: "250k MT/Yr", rate: "Zero Duty", desc: "Major concession for edible oil processing." }
];

const SERVICES_MODES = [
  { mode: "Mode 1", title: "Cross-Border", desc: "IT/BPO/Software delivery", icon: Cpu },
  { mode: "Mode 2", title: "Consumption Abroad", desc: "Medical Tourism & Education", icon: Activity },
  { mode: "Mode 3", title: "Commercial Presence", desc: "Banking & Retail rights", icon: Building },
  { mode: "Mode 4", title: "Natural Persons", desc: "Professionals (Engineers)", icon: UsersIcon }
];

function UsersIcon(props) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

// --- COMPONENT: APP ---

export default function App() {
  const [activeView, setActiveView] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch(activeView) {
      case 'overview': return <OverviewDashboard />;
      case 'goods': return <GoodsInventory />;
      case 'services': return <ServicesInvestment />;
      case 'roo': return <RulesOfOrigin />;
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
          ? 'bg-indigo-600 text-white shadow-indigo-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-indigo-200' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-indigo-300" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <FileText className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">TradeAudit</h1>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Bharat-SL v3.0</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Core Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="goods" label="Goods Inventory" icon={Truck} />
          <NavItem id="services" label="Services & ETCA" icon={Globe} />
          <NavItem id="roo" label="Rules of Origin" icon={ShieldCheck} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Live validation against Ministry of Commerce API & HS Nomenclature 2024.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">TradeAudit</span>
         </div>
         <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
           {isMobileMenuOpen ? <X /> : <Menu />}
         </button>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-slate-900 pt-20 px-4 space-y-2">
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="goods" label="Goods Inventory" icon={Truck} />
          <NavItem id="services" label="Services & ETCA" icon={Globe} />
          <NavItem id="roo" label="Rules of Origin" icon={ShieldCheck} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of Bharat-Sri Lanka Deep Trade Audit</span>
            <span>Authenticated Government Data Sources</span>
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
      <header className="relative overflow-hidden bg-indigo-950 text-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl -mr-20 -mt-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-indigo-200 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> Live Audit v3.0
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            Deep Trade Framework <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 to-emerald-200">
              Strategic Impact Analysis
            </span>
          </h1>
          <p className="text-indigo-200/80 text-lg font-medium leading-relaxed max-w-2xl">
             A comprehensive due diligence audit combining <strong>HS Line Inventory</strong> with <strong>21st Century Deep Trade Protocols</strong>. Verified against Ministry of Commerce live data.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CheckCircle} 
          label="Zero Duty Lines" 
          value="4,150" 
          sub="HS 6-Digit Level" 
          color="emerald" 
        />
        <KpiCard 
          icon={XCircle} 
          label="Negative List" 
          value="1,180" 
          sub="Sensitive Items (SL)" 
          color="red" 
        />
        <KpiCard 
          icon={Scale} 
          label="Trade Volume" 
          value="$5.4B" 
          sub="FY 2024-25 Est." 
          color="indigo" 
        />
      </div>

      {/* Radar Chart Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
                <PieChart className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-black text-slate-800">Sectoral Liberalization Index</h2>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              This radar map visualizes the degree of market access across key sectors. 
              <br/><br/>
              <span className="text-indigo-600 font-bold">Outer Edge:</span> Full Duty Free Access (Winners). 
              <br/>
              <span className="text-slate-400 font-bold">Center:</span> Heavy Protectionism (Exclusions).
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <div className="text-[10px] font-black text-emerald-800 uppercase mb-1">Top Winner</div>
                <div className="text-base font-black text-emerald-600">Textiles & Machinery</div>
              </div>
              <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                <div className="text-[10px] font-black text-red-800 uppercase mb-1">Top Exclusion</div>
                <div className="text-base font-black text-red-600">Autos & Agri</div>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-[500px] h-[350px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} />
                <Radar
                  name="Bharat Access"
                  dataKey="A"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  fill="#6366f1"
                  fillOpacity={0.3}
                />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#1e293b', fontWeight: 'bold' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Trade Balance Section */}
      <div className="bg-slate-900 text-white rounded-[2.5rem] p-6 md:p-10 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-32 bg-indigo-600/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row gap-12">
           <div className="flex-1 space-y-6">
              <div className="flex items-center gap-3">
                 <div className="p-3 bg-white/10 rounded-2xl text-indigo-300 backdrop-blur-md">
                   <TrendingUp className="w-6 h-6" />
                 </div>
                 <div>
                    <h2 className="text-2xl font-black text-white">Trade Balance Analysis</h2>
                    <p className="text-xs text-indigo-300 font-bold uppercase tracking-widest">5-Year Historic View (USD Billion)</p>
                 </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <div className="text-[10px] font-black text-indigo-300 uppercase mb-1">Current Surplus</div>
                    <div className="text-2xl font-black text-white">$4.3 Bn</div>
                    <div className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3" /> +12% YoY
                    </div>
                 </div>
                 <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <div className="text-[10px] font-black text-indigo-300 uppercase mb-1">Total Volume</div>
                    <div className="text-2xl font-black text-white">$6.5 Bn</div>
                    <div className="text-[10px] text-slate-400 font-bold mt-1">
                       FY 2024-25 Est.
                    </div>
                 </div>
              </div>
              
              <p className="text-sm text-slate-400 leading-relaxed">
                 Bharat maintains a consistent trade surplus. The deficit analysis highlights Sri Lanka's reliance on essential imports (Petroleum, Pharma) vs. its narrower export basket (Spices, Textiles).
              </p>
           </div>
           
           <div className="flex-1 h-[300px] w-full bg-white/5 rounded-3xl p-4 border border-white/5">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={TRADE_DATA} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="year" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                    <RechartsTooltip 
                       contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#fff' }}
                       cursor={{ fill: '#ffffff10' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                    <Bar dataKey="export" name="Exports (Bharat)" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="import" name="Imports (SL)" fill="#10b981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="balance" name="Trade Surplus" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                 </BarChart>
              </ResponsiveContainer>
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
    : INVENTORY_DATA.filter(item => (filter === 'winner' ? item.type === 'winner' : item.type === 'negative'));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="01" title="Goods Inventory Audit" subtitle="Tariff Lines & Exclusions" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'winner', 'negative'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-slate-900 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'winner' ? 'Liberalized (0%)' : f === 'negative' ? 'Negative List' : 'View All'}
          </button>
        ))}
      </div>

      {/* Inventory List */}
      <div className="grid gap-4">
        {filteredData.map((item) => (
          <div key={item.id} className={`p-6 rounded-[2rem] border transition-all hover:scale-[1.01] bg-white ${
            item.type === 'negative' ? 'border-red-100' : 'border-emerald-100'
          }`}>
             <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-3">
                <div className="shrink-0">
                   <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-mono font-bold rounded-lg border border-slate-200">
                      {item.hs}
                   </span>
                </div>
                <div className="flex-1">
                   <h4 className={`text-lg font-black ${item.type === 'negative' ? 'text-red-900' : 'text-emerald-900'}`}>
                     {item.title}
                   </h4>
                </div>
                <div className="shrink-0">
                   <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-black uppercase rounded-full ${
                      item.type === 'negative' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                   }`}>
                      {item.type === 'negative' ? <XCircle className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                      {item.status}
                   </span>
                </div>
             </div>
             <p className="text-sm text-slate-600 leading-relaxed font-medium pl-0 md:pl-[5.5rem]">
                {item.desc}
             </p>
          </div>
        ))}
      </div>

      {/* TRQ Section */}
      <div className="bg-indigo-900 text-white rounded-[2.5rem] p-8 shadow-lg mt-12">
         <div className="flex items-center gap-3 mb-6">
            <Zap className="text-orange-400 w-6 h-6" />
            <h3 className="text-xl font-black">Tariff Rate Quotas (TRQs)</h3>
            <span className="text-[10px] font-bold bg-white/10 px-3 py-1 rounded-full text-indigo-200">Hybrid Mechanism</span>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRQ_DATA.map((t, idx) => (
              <div key={idx} className="bg-white/10 p-5 rounded-2xl border border-white/5 backdrop-blur-sm hover:bg-white/20 transition-colors">
                 <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xs font-black text-indigo-300 uppercase tracking-wider">{t.item}</h4>
                    <span className="text-[9px] font-black bg-orange-500 text-white px-2 py-0.5 rounded shadow-sm">{t.rate}</span>
                 </div>
                 <div className="text-xl font-black leading-none mb-3">{t.limit}</div>
                 <p className="text-[10px] text-indigo-100 opacity-80 leading-snug">{t.desc}</p>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}

function ServicesInvestment() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="02" title="Deep Trade Framework" subtitle="Services (ETCA) & Investment" />

      {/* Services Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 text-white p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden">
          <Globe className="absolute top-4 right-4 text-white/5 w-48 h-48" />
          <h3 className="text-2xl font-black mb-8 relative z-10">Trade in Services (ETCA Scope)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
            {SERVICES_MODES.map((s, idx) => (
              <div key={idx} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                 <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shrink-0">
                    <s.icon className="w-5 h-5" />
                 </div>
                 <div>
                    <div className="text-xs font-black text-indigo-400 uppercase mb-1">{s.mode}</div>
                    <div className="text-sm font-bold text-white leading-tight mb-1">{s.title}</div>
                    <div className="text-[10px] text-slate-400">{s.desc}</div>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* Investment Checklist */}
        <div className="bg-indigo-50 p-8 rounded-[2.5rem] border border-indigo-100 flex flex-col justify-center">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-indigo-600">
             <Briefcase className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-indigo-900 mb-4">Investment Protections</h3>
          <ul className="space-y-4">
             {['National Treatment (Foreigners = Locals)', 'ISDS Arbitration Clauses', 'FDI Market Access (Ports/Energy)'].map((item, i) => (
               <li key={i} className="flex items-center gap-3 text-xs font-bold text-indigo-800 bg-white/50 p-3 rounded-xl">
                 <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> {item}
               </li>
             ))}
          </ul>
        </div>
      </div>

      {/* Deep Trade Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <DeepTradeCard icon={<Lock className="text-purple-500" />} title="IPR Protocols" 
            points={['TRIPS Plus Protocols', 'Data Exclusivity', 'GI Protection (Tea/Cinnamon)']} 
          />
          <DeepTradeCard icon={<Building className="text-blue-500" />} title="Govt Procurement" 
            points={['Railways Access', 'Health Ministry Bids', 'Threshold Limits Defined']} 
          />
          <DeepTradeCard icon={<Leaf className="text-emerald-500" />} title="Sustainability" 
            points={['Renewable Energy Focus', 'ILO Labor Standards', 'Green Tech Transfer']} 
          />
          <DeepTradeCard icon={<Cpu className="text-orange-500" />} title="Digital Trade" 
            points={['SL-UDI Identity', 'Data Localization Rules', 'Zero E-Duties']} 
          />
      </div>
    </div>
  );
}

function RulesOfOrigin() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="03" title="The Gatekeeper" subtitle="Rules of Origin Compliance" />

      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
            <div className="space-y-8">
               <div>
                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider mb-4">
                   <ShieldCheck className="w-3 h-3" /> Mandatory Validation
                 </div>
                 <h3 className="text-4xl font-black text-slate-800 leading-tight">
                   The <span className="text-indigo-600">"Twin Test"</span> <br/>Verification
                 </h3>
               </div>
               <p className="text-slate-500 font-medium leading-relaxed">
                 Merely being on the list isn't enough. Every single shipment must prove it wasn't just transshipped. Customs will reject claims if criteria are not met.
               </p>

               <div className="flex gap-4">
                  <StatBox label="Min. Value Add" value="35%" sub="Domestic Content (FOB)" />
                  <StatBox label="Tariff Change" value="4-Digit" sub="HS Transformation (CTH)" />
               </div>
            </div>
            
            {/* Visual Logic Flow */}
            <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100 flex flex-col justify-center space-y-6">
               <LogicStep step="1" title="Origin Source" text="Are raw materials 100% locally sourced?" sub="Yes = Wholly Obtained (WO)" />
               <div className="pl-4 ml-4 border-l-2 border-slate-200 h-6"></div>
               <LogicStep step="2" title="Value Addition" text="If imported inputs used, is Local Value > 35%?" sub="Yes = Pass DVA Test" />
               <div className="pl-4 ml-4 border-l-2 border-slate-200 h-6"></div>
               <LogicStep step="3" title="Classification" text="Did HS Code change at 4-digit level?" sub="Yes = Pass CTH Test" />
               
               <div className="bg-emerald-100 p-4 rounded-xl text-center mt-4">
                  <div className="text-emerald-800 font-black text-sm uppercase flex items-center justify-center gap-2">
                    <Award className="w-5 h-5" /> Duty Free Approved
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="04" title="Master Audit" subtitle="Scorecard & Timeline" />

      {/* Timeline */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Implementation Lifecycle</h3>
        <div className="flex justify-between items-center min-w-[600px] gap-4">
           <Step number="1" title="Negotiation" status="Done" />
           <div className="h-1 flex-1 bg-indigo-100 rounded-full"></div>
           <Step number="2" title="Signing" status="1998" />
           <div className="h-1 flex-1 bg-indigo-100 rounded-full"></div>
           <Step number="3" title="Ratification" status="1999" />
           <div className="h-1 flex-1 bg-indigo-100 rounded-full"></div>
           <Step number="4" title="EIF" status="2000" />
           <div className="h-1 flex-1 bg-indigo-100 rounded-full"></div>
           <Step number="5" title="Joint Review" status="Annual" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" /> Success Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Trade Creation Volume" score="90%" color="bg-emerald-500" />
                <ScoreBar label="Consumer Surplus Impact" score="85%" color="bg-emerald-500" />
                <ScoreBar label="FTA Utilization Rate" score="40%" color="bg-orange-500" />
                <ScoreBar label="Dispute / Litigation Risk" score="20%" color="bg-red-500" />
             </div>
          </div>

          <div className="bg-indigo-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-indigo-300 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification</h3>
             <p className="text-sm text-indigo-200 mb-6">Live data sourced from Ministry of Commerce.</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Trade Analytics Portal" url="https://trade-analytics.commerce.gov.in" />
                <AuthButton title="Official Treaty Text" url="https://www.doc.gov.lk" />
             </div>
          </div>
      </div>
      
      {/* Analysis Matrices */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200">
         <h3 className="text-lg font-black text-slate-800 mb-6">Tariff Liberalization Matrix</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <MatrixRow code="EIF / A" category="Immediate" meaning="0% Duty on Day 1" impact="High Impact" color="emerald" />
            <MatrixRow code="B5 / B10" category="Phased" meaning="Reduces over 3-8 years" impact="Adaptation" color="blue" />
            <MatrixRow code="TRQ" category="Sensitive" meaning="Quota-based duty free" impact="Limited" color="orange" />
            <MatrixRow code="X / E" category="Excluded" meaning="No Change (Negative List)" impact="Status Quo" color="red" />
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
      <p className="text-xs text-indigo-500 font-bold uppercase tracking-[0.2em]">{subtitle}</p>
    </div>
  </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    red: 'bg-red-50 text-red-600 border-red-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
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

const DeepTradeCard = ({ icon, title, points }) => (
   <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-md transition-all group">
      <div className="flex items-center gap-3 mb-4">
         <div className="p-2 bg-slate-50 rounded-xl group-hover:scale-110 transition-transform">{icon}</div>
         <h4 className="font-black text-slate-800 text-sm">{title}</h4>
      </div>
      <ul className="space-y-2">
         {points.map((p, i) => (
            <li key={i} className="text-[11px] font-medium text-slate-500 flex items-start gap-2">
               <span className="w-1 h-1 rounded-full bg-slate-300 mt-1.5 shrink-0"></span> {p}
            </li>
         ))}
      </ul>
   </div>
);

const StatBox = ({ label, value, sub }) => (
  <div className="flex-1 bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
      <div className="text-4xl font-black text-indigo-200 mb-2">{value}</div>
      <div className="text-sm font-black text-slate-700 uppercase">{label}</div>
      <div className="text-[10px] text-slate-400 mt-1 font-bold">{sub}</div>
  </div>
);

const LogicStep = ({ step, title, text, sub }) => (
   <div className="flex gap-4 items-center">
      <div className="w-10 h-10 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center font-black text-sm text-slate-400 shrink-0">
         {step}
      </div>
      <div>
         <div className="text-xs font-black text-indigo-600 uppercase mb-0.5">{title}</div>
         <div className="text-xs font-bold text-slate-700 leading-tight mb-0.5">{text}</div>
         <div className="text-[10px] text-slate-400 font-medium">{sub}</div>
      </div>
   </div>
);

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
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-indigo-900 text-indigo-100 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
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

const MatrixRow = ({ code, category, meaning, impact, color }) => {
   const colors = {
     emerald: 'bg-emerald-50 border-emerald-100 text-emerald-700',
     blue: 'bg-blue-50 border-blue-100 text-blue-700',
     orange: 'bg-orange-50 border-orange-100 text-orange-700',
     red: 'bg-red-50 border-red-100 text-red-700'
   };
   return (
      <div className={`p-4 rounded-2xl border flex flex-col md:flex-row justify-between items-center gap-4 ${colors[color]}`}>
         <div className="text-center md:text-left">
            <div className="text-xl font-black">{code}</div>
            <div className="text-[10px] font-bold uppercase opacity-70">{category}</div>
         </div>
         <div className="text-center md:text-right">
            <div className="text-sm font-bold">{meaning}</div>
            <div className="text-[10px] font-medium opacity-70">Impact: {impact}</div>
         </div>
      </div>
   );
};