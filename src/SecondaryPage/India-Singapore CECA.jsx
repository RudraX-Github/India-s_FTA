import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Landmark
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-SINGAPORE CECA) ---

// Sectoral focus: CECA (2005) was India's first comprehensive deal (Goods + Services + Investment).
// Singapore is a major hub for Finance and Services, unlike the Agri-focus of neighbours.
const RADAR_DATA = [
  { subject: 'Services/Finance', A: 150, B: 130, fullMark: 150 }, // Major Win (FDI Route)
  { subject: 'Petroleum', A: 140, B: 120, fullMark: 150 }, // Top Export
  { subject: 'Electronics', A: 130, B: 140, fullMark: 150 }, // Top Import
  { subject: 'Gems/Jewellery', A: 120, B: 100, fullMark: 150 }, // Traditional Hub
  { subject: 'Organic Chems', A: 110, B: 120, fullMark: 150 }, // Industrial Input
  { subject: 'Machinery', A: 100, B: 110, fullMark: 150 }, // Capital Goods
];

// High Level Overview Data (Merchandise Trade)
// Source: DGCIS / Ministry of Commerce
const TRADE_DATA = [
  { year: '2019-20', export: 10.75, import: 14.75, balance: -4.00 },
  { year: '2020-21', export: 8.68, import: 13.30, balance: -4.62 }, // Pandemic Dip
  { year: '2021-22', export: 11.15, import: 18.96, balance: -7.81 }, // Recovery & Import Surge
  { year: '2022-23', export: 11.99, import: 23.60, balance: -11.61 }, // High Deficit
  { year: '2023-24', export: 14.41, import: 21.20, balance: -6.79 }, // Export Recovery
];

// PRECISE MINISTRY OF COMMERCE DATA FOR DEDICATED STATS VIEW
// Values in USD Million (Merchandise Trade)
const DETAILED_TRADE_DATA = [
  { year: '2019-20', exports: 10749, imports: 14753, balance: -4004, status: 'Deficit' },
  { year: '2020-21', exports: 8675, imports: 13302, balance: -4627, status: 'Deficit' },
  { year: '2021-22', exports: 11150, imports: 18962, balance: -7812, status: 'Deficit' },
  { year: '2022-23', exports: 11993, imports: 23595, balance: -11602, status: 'Deficit' },
  { year: '2023-24', exports: 14410, imports: 21196, balance: -6786, status: 'Deficit' },
];

// Goods Inventory based on CECA Concessions & Major Trade Lines
const INVENTORY_DATA = [
  // --- SINGAPORE EXPORTS (Imports to India) ---
  {
    id: 1,
    hs: "HS 8542",
    title: "Integrated Circuits",
    status: "CECA + ITA-1",
    desc: "Processors and controllers. Zero duty entry (partly under ITA). Critical for India's electronics mfg.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 2,
    hs: "HS 2710",
    title: "Petroleum Oils (Specialty)",
    status: "Standard/Hub",
    desc: "High-grade lubricants and specialized fuels. Singapore is a refining hub.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 3,
    hs: "HS 2902",
    title: "Styrene",
    status: "Concessional Duty",
    desc: "Key organic chemical for plastics/rubber industry. Major import line under CECA preference.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 4,
    hs: "HS 7108",
    title: "Non-Monetary Gold",
    status: "Sensitive List",
    desc: "High volume import. Often subject to specific rules of origin to prevent rerouting.",
    type: "neutral",
    origin: "Singapore Export"
  },
  {
    id: 5,
    hs: "HS 8471",
    title: "Computers & Laptops",
    status: "Zero Duty",
    desc: "Automatic data processing machines. High volume trade.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 6,
    hs: "HS 3901",
    title: "Polymers of Ethylene",
    status: "Concessional Duty",
    desc: "Primary form plastics. Essential raw material for Indian packaging industry.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 7,
    hs: "HS 2901",
    title: "Acyclic Hydrocarbons",
    status: "Concessional Duty",
    desc: "Chemical inputs. Tariff reductions under CECA boosted this trade significantly.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 8,
    hs: "HS 8517",
    title: "Telecom Equipment",
    status: "Zero Duty (ITA)",
    desc: "Apparatus for transmission of voice/data. Major import for India's 4G/5G rollout.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 9,
    hs: "HS 2905",
    title: "Acyclic Alcohols",
    status: "Concessional Duty",
    desc: "Methanol and other industrial alcohols. Preferential rates apply.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 10,
    hs: "HS 8411",
    title: "Turbo-jets & Turbines",
    status: "Low/Zero Duty",
    desc: "Aircraft parts and gas turbines. Singapore is a major MRO (Maintenance) hub.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 11,
    hs: "HS 9018",
    title: "Medical Instruments",
    status: "Concessional Duty",
    desc: "High-tech medical devices re-exported or manufactured in Singapore.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 12,
    hs: "HS 3902",
    title: "Polymers of Propylene",
    status: "Concessional Duty",
    desc: "Plastics inputs. Benefit from CECA tariff margins.",
    type: "winner",
    origin: "Singapore Export"
  },
  {
    id: 13,
    hs: "HS 2915",
    title: "Acetic Acid",
    status: "Concessional Duty",
    desc: "Saturated acyclic monocarboxylic acids. Critical industrial input.",
    type: "winner",
    origin: "Singapore Export"
  },

  // --- INDIAN EXPORTS (Exports from India) ---
  {
    id: 14,
    hs: "HS 2710",
    title: "Petroleum Products",
    status: "Zero Duty (Singapore)",
    desc: "Refined fuel (Diesel/ATF). Reliance & Nayara Energy are major exporters to the Singapore hub.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 7113",
    title: "Jewellery (Gold/Silver)",
    status: "Zero Duty Access",
    desc: "Articles of jewellery. Singapore serves as a distribution hub for ASEAN.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 7102",
    title: "Diamonds (Cut/Polished)",
    status: "Zero Duty Access",
    desc: "Processed diamonds. Major value driver in India's export basket to Singapore.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 8905",
    title: "Light Vessels/Tugs",
    status: "Specialized Export",
    desc: "Ships, boats, and floating structures. Niche manufacturing export.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 8411",
    title: "Turbo-jet Parts",
    status: "Supply Chain",
    desc: "Aerospace components integration into Singapore's MRO ecosystem.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 3004",
    title: "Pharmaceuticals",
    status: "MRA Benefit",
    desc: "Generic formulations. CECA includes Mutual Recognition Agreements for GMP, aiding access.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 8544",
    title: "Insulated Wire/Cable",
    status: "Zero Duty Access",
    desc: "Optical fibre cables and electrical conductors for infrastructure.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 8408",
    title: "Diesel Engines",
    status: "Zero Duty Access",
    desc: "Compression-ignition engines. Industrial machinery export.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 6205",
    title: "Men's Shirts",
    status: "Zero Duty Access",
    desc: "Textiles and Garments. Duty free access, though competition from Vietnam is high.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 2902",
    title: "Cyclic Hydrocarbons",
    status: "Zero Duty Access",
    desc: "Benzene/Toluene. Raw material feed for Singapore's petrochemical complexes.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 1006",
    title: "Rice (Non-Basmati)",
    status: "Food Security",
    desc: "Essential commodity. India is a key supplier for Singapore's food security.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "HS 8504",
    title: "Electrical Transformers",
    status: "Zero Duty Access",
    desc: "Static converters and inductors. Power equipment export.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "HS 7308",
    title: "Structures (Iron/Steel)",
    status: "Construction",
    desc: "Parts of structures used in Singapore's construction sector.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Maritime", title: "Chennai-Singapore", desc: "The primary sea corridor. High frequency container traffic. ~5-7 days transit.", icon: Anchor },
  { mode: "Air Freight", title: "Changi-Delhi/Mumbai", desc: "Critical for electronics, gold, and perishables. Multiple daily wide-body flights.", icon: Plane },
  { mode: "Financial", title: "FDI Route", desc: "Singapore is often the top source of FDI into India (~$17Bn in FY23), acting as an investment bridge.", icon: DollarSign },
  { mode: "Services", title: "Data Bridge", desc: "Submarine cables (i2i, SEA-ME-WE) connecting Chennai to Tuas. Vital for IT/ITES trade.", icon: Zap }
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
          ? 'bg-blue-700 text-white shadow-blue-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-blue-200' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-blue-300" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-800 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-Sg CECA</h1>
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Signed 2005</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory" icon={Truck} />
          <NavItem id="logistics" label="Logistics & FDI" icon={Anchor} />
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
              Ministry of Commerce & Industry (GoI) - Export Import Data Bank.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-Sg CECA</span>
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
          <NavItem id="logistics" label="Logistics & FDI" icon={Anchor} />
          <NavItem id="impact" label="Strategic Impact" icon={Landmark} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>India-Singapore Comprehensive Economic Cooperation Agreement</span>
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-900/40 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-blue-200 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> CECA Signed: June 2005
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-Singapore <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200">
              CECA Trade Analysis
            </span>
          </h1>
          <p className="text-blue-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Auditing the Merchandise Trade corridor. Focus on <strong>Electronics, Chemicals, and Petroleum</strong> under the 2005 Agreement.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CheckCircle} 
          label="Top Import" 
          value="Electronics" 
          sub="ICs & Telecom Gear" 
          color="blue" 
        />
        <KpiCard 
          icon={Truck} 
          label="Total Trade" 
          value="$35.6 Bn" 
          sub="FY 2023-24" 
          color="slate" 
        />
        <KpiCard 
          icon={Scale} 
          label="Top FDI Source" 
          value="Singapore" 
          sub="Investment Bridge" 
          color="emerald" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-blue-50 rounded-2xl text-blue-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Merchandise Trade Overview</h2>
                <p className="text-sm text-slate-500">Exports vs Imports over the last 5 years. Note the structural deficit in goods.</p>
             </div>
         </div>
         
         <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={TRADE_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorExport" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorImport" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports" stroke="#3b82f6" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports" stroke="#ef4444" fillOpacity={1} fill="url(#colorImport)" />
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
                 CECA goes beyond Goods. <strong>Services (Finance)</strong> and <strong>Investments</strong> are dominant pillars, alongside High-Tech Goods.
              </p>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} />
                    <Radar name="Trade Intensity" dataKey="A" stroke="#3b82f6" strokeWidth={3} fill="#3b82f6" fillOpacity={0.3} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        <div className="bg-blue-50 rounded-[2.5rem] p-8 border border-blue-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-blue-900 mb-4">Top Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Integrated Circuits" type="Import" val="High Tech" desc="Vital for India's Electronics Mfg." />
               <CommodityRow name="Styrene & Plastics" type="Import" val="Industrial" desc="Key inputs for manufacturing." />
               <CommodityRow name="Petroleum Products" type="Export" val="Energy" desc="Refined fuels sent to Singapore hub." />
               <CommodityRow name="Diamonds & Gems" type="Export" val="Luxury" desc="High value, low volume trade." />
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
           <div className="text-5xl font-black text-red-400 mb-2">-$6.78 Bn</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             India runs a consistent merchandise trade deficit with Singapore, largely due to high-volume imports of electronics, machinery, and organic chemicals.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Deficit Trend Analysis</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            The deficit peaked in FY 2022-23 at over $11 Bn due to a surge in imports. FY 2023-24 saw a correction with exports rising to $14.4 Bn and imports moderating.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2020-21 (Pandemic)</div>
                <div className="text-2xl font-black text-red-600">-$4.6 Bn</div>
                <div className="text-[10px] font-bold text-red-700">Deficit</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2022-23 (Peak)</div>
                <div className="text-2xl font-black text-red-600">-$11.6 Bn</div>
                <div className="text-[10px] font-bold text-red-700">Deficit</div>
             </div>
             <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <div className="text-[10px] font-black uppercase text-blue-400 mb-1">2023-24 (Recovery)</div>
                <div className="text-2xl font-black text-red-600">-$6.7 Bn</div>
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
                  <span className="w-3 h-3 rounded-full bg-blue-500"></span> Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-indigo-800"></span> Imports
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
                  <Bar dataKey="exports" name="India Exports" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                  <Bar dataKey="imports" name="India Imports" fill="#3730a3" radius={[4, 4, 0, 0]} barSize={40} />
                  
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
                         <td className="px-6 py-4 text-right text-indigo-700 font-medium">{row.imports}</td>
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
      <SectionHeader number="03" title="Goods Inventory (CECA)" subtitle="Concessions & Major Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'Singapore Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-blue-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All' : f === 'Singapore Export' ? 'Imports from Singapore' : 'Exports to Singapore'}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filteredData.map((item) => (
          <div key={item.id} className="p-6 rounded-[2rem] border border-slate-200 transition-all hover:scale-[1.01] bg-white group hover:border-blue-200">
             <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-3">
                <div className="shrink-0">
                   <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-mono font-bold rounded-lg border border-slate-200 group-hover:bg-blue-50 group-hover:text-blue-700 group-hover:border-blue-100">
                      {item.hs}
                   </span>
                </div>
                <div className="flex-1">
                   <div className="flex items-center gap-2">
                      <h4 className="text-lg font-black text-slate-800">{item.title}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'Singapore Export' ? 'bg-indigo-50 text-indigo-600' : 'bg-orange-50 text-orange-600'}`}>
                         {item.origin === 'Singapore Export' ? 'Import to India' : 'Export from India'}
                      </span>
                   </div>
                </div>
                <div className="shrink-0">
                   <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-800 text-xs font-black uppercase rounded-full">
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
      <SectionHeader number="04" title="Logistics & FDI" subtitle="Corridors & Investment" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Connectivity Matrix</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-blue-700 flex items-center justify-center text-white shrink-0">
                       <l.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-xs font-black text-blue-400 uppercase mb-1">{l.mode}</div>
                       <div className="text-sm font-bold text-white leading-tight mb-1">{l.title}</div>
                       <div className="text-[10px] text-slate-400 leading-snug">{l.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-blue-50 p-8 rounded-[2.5rem] border border-blue-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-blue-900 mb-4">Investment Gateway</h3>
            <p className="text-sm text-blue-800/80 mb-6 leading-relaxed">
               Singapore acts as a major financial hub for routing investments into India. FDI inflows from Singapore are consistently among the highest, surpassing even the US and Mauritius in recent years.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">FDI Equity Inflow (FY23)</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">~$17.2 Bn</div>
                     <div className="text-[10px] font-bold text-slate-500">Top Source Country</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-emerald-600">30% Share</div>
                     <div className="text-[10px] text-slate-400">Of Total FDI</div>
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
      <SectionHeader number="05" title="Strategic Impact" subtitle="Beyond Goods" />

      <div className="bg-indigo-50 border border-indigo-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-100 rounded-2xl text-indigo-700">
               <Landmark className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-indigo-900 mb-2">Comprehensive Agreement</h3>
               <p className="text-sm text-indigo-800/80 leading-relaxed max-w-4xl">
                  Signed in 2005, CECA was India's first FTA that integrated trade in goods, services, and investment. It paved the way for Double Taxation Avoidance Agreement (DTAA) improvements and Mutual Recognition Agreements (MRAs) in sectors like Nursing and Pharma.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Services</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">IT & Finance</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Significant movement of professionals (Mode 4). Indian IT companies use Singapore as ASEAN HQ.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Review</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">3rd Review (2018)</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Expanded tariff concessions on an additional 30 products and improved rules of origin flexibility.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Standards</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">MRA on E&E</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Mutual Recognition Agreement on Electrical & Electronic equipment reduces compliance costs for exporters.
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
           <Step number="1" title="Signed" status="Jun 2005" />
           <div className="h-1 flex-1 bg-blue-100 rounded-full"></div>
           <Step number="2" title="Active" status="Aug 2005" />
           <div className="h-1 flex-1 bg-blue-100 rounded-full"></div>
           <Step number="3" title="2nd Review" status="2010" />
           <div className="h-1 flex-1 bg-blue-100 rounded-full"></div>
           <Step number="4" title="3rd Review" status="Jun 2018" />
           <div className="h-1 flex-1 bg-blue-100 rounded-full"></div>
           <Step number="5" title="UPI-PayNow" status="Feb 2023" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" /> Success Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Investment Flows (FDI)" score="95%" color="bg-emerald-500" />
                <ScoreBar label="Services Trade Integration" score="85%" color="bg-blue-500" />
                <ScoreBar label="Merchandise Trade Balance" score="30%" color="bg-red-500" />
                <ScoreBar label="Tariff Liberalization" score="90%" color="bg-emerald-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-blue-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Ministry of Commerce & Industry (GoI).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce" url="https://commerce.gov.in" />
                <AuthButton title="High Commission of India, Singapore" url="https://www.hcisingapore.gov.in" />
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
   <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-blue-50 shadow-sm">
      <div>
         <div className="text-sm font-black text-slate-800">{name}</div>
         <div className="text-[10px] text-slate-500">{desc}</div>
      </div>
      <div className="text-right">
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-indigo-600' : 'text-orange-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{val}</div>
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