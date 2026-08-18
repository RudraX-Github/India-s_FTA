import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Factory, RefreshCw
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-SOUTH KOREA CEPA) ---

// Sectoral focus reflects high-tech manufacturing, capital goods, metals, and petrochemical integration
const RADAR_DATA = [
  { subject: 'Electronics & Chips', A: 145, B: 130, fullMark: 150 }, // High Korean import intensity
  { subject: 'Automotive & Parts', A: 140, B: 115, fullMark: 150 }, // Chaebol value chains
  { subject: 'Steel & Metallurgy', A: 125, B: 110, fullMark: 150 }, // Bilateral raw/finished flow
  { subject: 'Petrochemicals', A: 135, B: 120, fullMark: 150 },     // Naphtha vs Polymers
  { subject: 'Pharma & Bulk Drugs', A: 85, B: 60, fullMark: 150 },  // Indian export barrier issues
  { subject: 'IT & Mode 4 Services', A: 75, B: 50, fullMark: 150 }, // High potential, visa friction
];

// High Level Overview Data (in USD Billion)
const TRADE_DATA = [
  { year: '2019-20', export: 4.85, import: 15.65, balance: -10.80 },
  { year: '2020-21', export: 4.68, import: 12.77, balance: -8.09 },
  { year: '2021-22', export: 8.09, import: 17.49, balance: -9.40 },
  { year: '2022-23', export: 6.65, import: 21.22, balance: -14.57 },
  { year: '2023-24', export: 6.41, import: 21.12, balance: -14.71 },
  { year: '2024-25', export: 5.81, import: 21.00, balance: -15.19 },
  { year: '2025-26', export: 6.00, import: 21.35, balance: -15.35 },
];

// PRECISE MINISTRY OF COMMERCE & INDUSTRY DATA FOR DEDICATED STATS VIEW
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2019-20', exports: 4845, imports: 15652, balance: -10807, status: 'Deficit' },
  { year: '2020-21', exports: 4681, imports: 12773, balance: -8092, status: 'Deficit' },
  { year: '2021-22', exports: 8086, imports: 17487, balance: -9401, status: 'Deficit' },
  { year: '2022-23', exports: 6652, imports: 21221, balance: -14569, status: 'Deficit' },
  { year: '2023-24', exports: 6408, imports: 21124, balance: -14716, status: 'Deficit' },
  { year: '2024-25', exports: 5812, imports: 21005, balance: -15193, status: 'Deficit' },
  { year: '2025-26', exports: 6004, imports: 21352, balance: -15348, status: 'Deficit' },
];

// Based on India-Korea CEPA (Operationalized 2010 & Upgrade Rounds)
const INVENTORY_DATA = [
  // --- KOREAN EXPORTS (Imports into India) ---
  {
    id: 1,
    hs: "HS 8708",
    title: "Automotive Parts & Components",
    status: "CEPA Concession (Phased 1-5%)",
    desc: "Transmission shafts, gearboxes, and engine sub-assemblies feeding Hyundai & Kia manufacturing hubs in Chennai & Anantapur.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 2,
    hs: "HS 8542",
    title: "Integrated Circuits & Microchips",
    status: "Zero Duty (ITA-1 / CEPA)",
    desc: "Memory chips (DRAM/NAND), microprocessors, and power ICs supplied by Samsung & SK Hynix for Indian consumer tech and mobile assembly.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 3,
    hs: "HS 7225",
    title: "Flat-Rolled High-Grade Alloy Steel",
    status: "CEPA Preferential Rate (0-3%)",
    desc: "Cold-rolled coils, automotive galvanized sheets, and electrical steel sheets used in automotive bodies and home appliances (POSCO supply).",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 4,
    hs: "HS 8529",
    title: "Display Panels & Telecom Parts",
    status: "Concession / Zero Duty",
    desc: "High-resolution OLED/LCD display modules, printed circuit assemblies, and optical transceivers for electronics manufacturing clusters in Noida and Sri City.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 5,
    hs: "HS 3901 / 3902",
    title: "Polymers of Ethylene & Propylene",
    status: "CEPA Concession (0-5%)",
    desc: "Virgin plastic resins and polymer granules used as crucial raw materials across Indian injection moulding, packaging, and pipe industries.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 6,
    hs: "HS 8429",
    title: "Heavy Construction Machinery",
    status: "Preferential Concession",
    desc: "Hydraulic crawler excavators, road-building machinery, and earthmovers manufactured by HD Hyundai Infracore and Doosan.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 7,
    hs: "HS 4002",
    title: "Synthetic Rubber (SBR/BR)",
    status: "Preferential Tariff Line",
    desc: "Polybutadiene and styrene-butadiene rubber for Indian tyre manufacturers and automotive vibration isolators.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 8,
    hs: "HS 2902",
    title: "Aromatic Hydrocarbons (Benzene/Xylene)",
    status: "Duty-Free Entry (CEPA)",
    desc: "High-purity industrial petrochemical feedstocks imported by Indian chemical synthesis and polyester fiber industries.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 9,
    hs: "HS 9018",
    title: "Medical Diagnostic Equipment",
    status: "CEPA Tariff Concession",
    desc: "Advanced medical ultrasound scanners, digital X-ray detectors, and automated biochemistry analyzers for Indian healthcare infrastructure.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 10,
    hs: "HS 8479",
    title: "Industrial Automation & SMT Systems",
    status: "Concession Track",
    desc: "Surface-mount technology (SMT) pick-and-place systems and robotic arms for electronics and precision tooling lines.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 11,
    hs: "HS 8901 / 8905",
    title: "Commercial Vessels & Floating Docks",
    status: "Preferential Access",
    desc: "Specialized dredgers, tugboats, and offshore structural equipment supplied by Korean shipyards to Indian port operators.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 12,
    hs: "HS 3822",
    title: "In-Vitro Diagnostic Reagents",
    status: "Zero Duty Track",
    desc: "Clinical chemistry diagnostic kits, PCR testing assays, and immunological test strips.",
    type: "winner",
    origin: "Korean Export"
  },
  {
    id: 13,
    hs: "HS 2710",
    title: "High-Performance Base Oils & Lubricants",
    status: "Preferential Concession",
    desc: "Group III synthetic base oils for engine formulation and specialized industrial synthetic gear lubricants.",
    type: "winner",
    origin: "Korean Export"
  },

  // --- INDIAN EXPORTS (Exports from India to Korea) ---
  {
    id: 14,
    hs: "HS 2710",
    title: "Petroleum Naphtha & Refined Distillates",
    status: "Zero Duty / Top Export",
    desc: "India's highest value export to South Korea. Essential cracker feedstock for Korean petrochemical complexes in Yeosu and Daesan.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 7601",
    title: "Unwrought Primary Aluminium",
    status: "Duty-Free Access (CEPA)",
    desc: "High-purity aluminium ingots and billets produced by Nalco and Hindalco, utilized in Korean EV lightweighting and alloy casting.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 7901",
    title: "Unwrought Zinc & Zinc Alloys",
    status: "Zero Duty Track",
    desc: "Special High Grade (SHG) zinc slabs from Hindustan Zinc for Korean galvanizing lines and battery chemistry.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 7202",
    title: "Ferro-Alloys (Ferro-Chrome & Manganese)",
    status: "CEPA Preferential Concession",
    desc: "Critical metallurgy additive for Korean stainless steel production facilities operated by POSCO and Hyundai Steel.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 2933",
    title: "Organic Heterocyclic Compounds & APIs",
    status: "Preferential Tariff Line",
    desc: "Active pharmaceutical ingredients, pyrazole derivatives, and bulk intermediates for Korean formulation laboratories.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 5205",
    title: "Cotton Yarn & Combed Weaving Fibres",
    status: "Zero Duty Access",
    desc: "Single ring-spun combed cotton yarn serving Korean luxury domestic fabric weaving and technical apparel mills.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 0306",
    title: "Frozen Marine Products (Vannamei Shrimp)",
    status: "Preferential Tariff Access",
    desc: "Frozen head-on and peeled tail-on marine shrimp and cuttlefish supplying South Korean retail food distribution chains.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 2306",
    title: "De-Oiled Oilcake & Castor Meal",
    status: "Zero Duty Access",
    desc: "Rapeseed meal and solvent-extracted castor seed residue exported as high-protein livestock feed compound.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 1207",
    title: "Natural Sesame Seeds",
    status: "CEPA Tariff Concession",
    desc: "Hulled and auto-cleaned white sesame seeds for Korean culinary sesame oil and paste production.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 2601",
    title: "Iron Ore Fines & Agglomerated Pellets",
    status: "Standard / Preferential Tariff",
    desc: "High-Fe content pellets supplied to Korean blast furnaces and direct reduction iron plants.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 3004",
    title: "Formulated Generic Medicaments",
    status: "Restricted by Non-Tariff MFDS",
    desc: "Oral antibiotics and cardiovascular formulations. Market entry remains constrained by stringent Korean MFDS certification hurdles.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "HS 0806 / 0804",
    title: "Fresh Fruits (Table Grapes & Mangoes)",
    status: "SPS Vapor Heat Barrier",
    desc: "High-potential agricultural lines facing rigorous Korean Animal and Plant Quarantine Agency (APQA) irradiation and pest clearance requirements.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "HS 8708",
    title: "Precision Engine Castings & Forgings",
    status: "CEPA Concession",
    desc: "Machined crankshafts, gear forgings, and aluminum cylinder heads shipped to tier-1 Korean automotive assemblers.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "Mode 4",
    title: "IT & Professional Services Mobility",
    status: "Under Upgrade Review",
    desc: "Cross-border software engineering, systems architecture, and engineering services seeking streamlined Korean E-7 professional visa pathways.",
    type: "neutral",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Busan - Nhava Sheva", title: "Western Maritime Line", desc: "Core container shipping corridor connecting Busan/Gwangyang to JNPT (Mumbai) and Mundra in 14-18 days.", icon: Anchor },
  { mode: "Busan - Chennai/Kattupalli", title: "Automotive Maritime Route", desc: "Dedicated container & Ro-Ro link feeding the southern industrial belt (Hyundai, Kia, Samsung Sri City).", icon: Factory },
  { mode: "Incheon - Delhi/Bengaluru", title: "Air Freight Express", desc: "Critical for just-in-time shipment of semiconductors, optical sensors, display modules, and clinical APIs.", icon: Plane },
  { mode: "Indo-Pacific Supply Chain", title: "Resilience Network", desc: "Strategic diversification framework focused on critical minerals, EV battery components, and semiconductor security.", icon: MapPin }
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
              <h1 className="text-white font-black text-lg tracking-tight">Ind-Korea Trade</h1>
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">CEPA 2010 Audit</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory (CEPA)" icon={Cpu} />
          <NavItem id="logistics" label="Maritime & Industrial Hubs" icon={Anchor} />
          <NavItem id="upgrade" label="CEPA Review & Deficit" icon={AlertTriangle} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official CEPA Text (2010), Ministry of Commerce & Industry Data, & MOTIE Upgrade Briefs.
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
            <span className="text-white font-bold tracking-tight">Ind-Korea CEPA</span>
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
          <NavItem id="goods" label="Goods Inventory" icon={Cpu} />
          <NavItem id="logistics" label="Maritime & Industrial Hubs" icon={Anchor} />
          <NavItem id="upgrade" label="CEPA Review & Deficit" icon={AlertTriangle} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India - Republic of Korea CEPA Audit</span>
            <span>Department of Commerce & MOTIE Bilateral Data</span>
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
            <Activity className="w-3 h-3" /> CEPA Enforced: January 1, 2010
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-Republic of Korea <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-indigo-200 to-teal-200">
              Comprehensive Economic Partnership Agreement
            </span>
          </h1>
          <p className="text-blue-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Analyzing the high-tech trade corridor spanning <strong>Electronics, Automotive Chaebols, Specialty Steel, and Petrochemicals</strong> under the 2010 CEPA, alongside active upgradation negotiations.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CheckCircle} 
          label="Tariff Concessions" 
          value="~85-93%" 
          sub="Phased Duty Elimination" 
          color="blue" 
        />
        <KpiCard 
          icon={TrendingDown} 
          label="Trade Deficit (India)" 
          value="-$15.35 Bn" 
          sub="FY 2025-26 (Widening)" 
          color="slate" 
        />
        <KpiCard 
          icon={Scale} 
          label="2030 Bilateral Target" 
          value="$54.0 Bn" 
          sub="Targeting Double Commerce" 
          color="indigo" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-blue-50 rounded-2xl text-blue-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Trade Volume & Expansion Trend</h2>
                <p className="text-sm text-slate-500">Post-pandemic high-value electronics and industrial import surge vs. raw material exports.</p>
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
                  <Area type="monotone" dataKey="export" name="India Exports to Korea" stroke="#10b981" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports from Korea" stroke="#3b82f6" fillOpacity={1} fill="url(#colorImport)" />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Radar Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 relative overflow-hidden">
           <div className="relative z-10">
              <h2 className="text-2xl font-black mb-4">Sectoral Trade Intensity</h2>
              <p className="text-slate-400 text-sm mb-6">
                The Ind-Korea CEPA is heavily driven by <strong>High-Tech Electronics, Automotive Components, and Metallurgy</strong>, while India seeks greater services (Mode 4) and pharmaceutical access.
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
            <h3 className="text-xl font-black text-blue-900 mb-4">Core Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Automotive Components & ICs" type="Import" val="High Tech" desc="Supplying Korean OEMs across Tamil Nadu, NCR & AP." />
               <CommodityRow name="Flat-Rolled Alloy Steel" type="Import" val="Industrial" desc="High-grade automotive and electrical steel coils." />
               <CommodityRow name="Petroleum Naphtha & Oils" type="Export" val="Cracker Feed" desc="Top Indian export feeding Korean petrochemical plants." />
               <CommodityRow name="Aluminium & Zinc Ingots" type="Export" val="Raw Metals" desc="Primary metals for Korean manufacturing lines." />
            </div>
        </div>
      </div>
    </div>
  );
}

function TradeAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="02" title="Trade Statistics" subtitle="Financial Analysis & Deficit Trajectory" />

      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem]">
           <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-500/20 rounded-xl text-red-400">
                 <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                 <div className="text-xs font-black uppercase tracking-wider text-slate-400">Current Imbalance</div>
                 <div className="text-2xl font-black">Trade Deficit</div>
              </div>
           </div>
           <div className="text-5xl font-black text-red-400 mb-2">-$15.35 Bn</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             In FY 2025-26, India's trade deficit with South Korea reached $15.35 Billion, driven by elevated intermediate capital goods and electronics imports against sluggish commodity export realizations.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">The Asymmetry: Persistent Trade Deficit</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            While CEPA expanded bilateral volumes from $12B in 2010 to over $27B, the growth has been disproportionately in South Korea's favor. Korean conglomerates utilize concessional duties on high-value intermediates, while Indian agricultural and generic pharmaceutical exports face non-tariff friction.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2010-11 (Post-CEPA)</div>
                <div className="text-2xl font-black text-red-500">-$5.10 Bn</div>
                <div className="text-[10px] font-bold text-red-600">Initial Deficit</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2021-22 (Post-Covid)</div>
                <div className="text-2xl font-black text-red-500">-$9.40 Bn</div>
                <div className="text-[10px] font-bold text-red-600">Expanding Gap</div>
             </div>
             <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                <div className="text-[10px] font-black uppercase text-red-400 mb-1">2025-26 (Current)</div>
                <div className="text-2xl font-black text-red-600">-$15.35 Bn</div>
                <div className="text-[10px] font-bold text-red-700">All-Time High Deficit</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Combined Chart */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
               <h3 className="text-2xl font-black text-slate-800">Bilateral Trade & Trade Balance Trend</h3>
               <p className="text-sm text-slate-500">Exports vs Imports (Bars) and Net Trade Balance (Line) | Unit: USD Million</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span> India Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-blue-500"></span> India Imports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-slate-800"></span> Net Deficit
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
                  <Bar dataKey="imports" name="India Imports" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={36} />
                  
                  {/* Line for Balance */}
                  <Line type="monotone" dataKey="balance" name="Trade Balance" stroke="#1e293b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} />
               </ComposedChart>
            </ResponsiveContainer>
         </div>
      </div>

       {/* Detailed Table */}
       <div className="bg-white overflow-hidden rounded-[2.5rem] border border-slate-200">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
             <h3 className="text-lg font-black text-slate-800">Detailed Bilateral Financial Data (Ministry of Commerce)</h3>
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
                         <td className="px-6 py-4 text-right text-blue-600 font-medium">${row.imports.toLocaleString()}</td>
                         <td className="px-6 py-4 text-right font-black text-red-500">
                            -${Math.abs(row.balance).toLocaleString()}
                         </td>
                         <td className="px-6 py-4 text-center">
                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-red-100 text-red-700">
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
      <SectionHeader number="03" title="Goods Inventory (CEPA)" subtitle="Key Concessions & Major Tariff Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'Korean Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-blue-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All Lines' : f === 'Korean Export' ? 'Imports from South Korea' : 'Exports to South Korea'}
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
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'Korean Export' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-700'}`}>
                         {item.origin === 'Korean Export' ? 'Import to India' : 'Export from India'}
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
      <SectionHeader number="04" title="Maritime & Industrial Hubs" subtitle="Ports, Chaebol Hubs & Supply Chains" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Strategic Maritime & Industrial Links</h3>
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
            <h3 className="text-xl font-black text-blue-900 mb-4">Why Chaebol Ecosystems Matter</h3>
            <p className="text-sm text-blue-800/80 mb-6 leading-relaxed">
               South Korean industrial leaders (Hyundai Motor, Kia, Samsung Electronics, LG, POSCO, and Lotte) maintain extensive manufacturing ecosystems across India. CEPA allows these firms to import key mother-components at concessional tariffs while localizing assembly for domestic sales and third-country exports.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Major Manufacturing Clusters</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">5+ Hubs</div>
                     <div className="text-[10px] font-bold text-slate-500">Chennai, Noida, Anantapur, Pune, Sri City</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-blue-600">$5.8+ Billion</div>
                     <div className="text-[10px] text-slate-400">Cumulative FDI Inflow</div>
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
      <SectionHeader number="05" title="CEPA Review & Trade Deficit" subtitle="Addressing Imbalances & Non-Tariff Barriers" />

      <div className="bg-amber-50 border border-amber-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 rounded-2xl text-amber-700">
               <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-amber-900 mb-2">The CEPA Upgradation Imperative</h3>
               <p className="text-sm text-amber-800/80 leading-relaxed max-w-4xl">
                  While bilateral trade expanded significantly, India's trade deficit swelled from $5.1 Bn in 2010 to over $15.3 Bn in 2025-26. The 12th Round of CEPA Upgrade Negotiations in New Delhi focused on addressing market access asymmetry, relaxing stringent Rules of Origin, and overcoming Sanitary & Phytosanitary (SPS) barriers.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Non-Tariff Barriers</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Pharma & Agri Approvals</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Indian generic drugs and agricultural products face complex regulatory certification processes by Korea's Ministry of Food and Drug Safety (MFDS) and strict SPS inspection protocols on fruits.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Rules of Origin (ROO)</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Rigid 35% Value Add Rule</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Strict CTSH (Change in Tariff Sub-Heading) plus 35% Regional Value Content (RVC) requirements prevent several Indian downstream engineering and chemical items from utilizing CEPA concessions.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Services & Mobility</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Mode 4 IT Professional Visas</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               India is pressing for simplified E-7 visa access, mutual recognition of professional qualifications, and operationalizing Mode 4 services commitments for Indian software and engineering professionals.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="CEPA Evolution & 2030 Horizon" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Milestone Timeline</h3>
        <div className="flex justify-between items-center min-w-[700px] gap-4">
           <Step number="1" title="CEPA Signed" status="Aug 2009 (Seoul)" />
           <div className="h-1 flex-1 bg-blue-100 rounded-full"></div>
           <Step number="2" title="In Effect" status="Jan 1, 2010" />
           <div className="h-1 flex-1 bg-blue-100 rounded-full"></div>
           <Step number="3" title="Korea Plus" status="Launched 2016" />
           <div className="h-1 flex-1 bg-blue-100 rounded-full"></div>
           <Step number="4" title="$50B Vision" status="Set for 2030" />
           <div className="h-1 flex-1 bg-indigo-200 rounded-full"></div>
           <Step number="5" title="12th Upgrade" status="May 2026 (Delhi)" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" /> CEPA Performance Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="High-Tech Supply Chain Integration" score="92%" color="bg-blue-600" />
                <ScoreBar label="Korean Industrial FDI Inflow" score="85%" color="bg-blue-600" />
                <ScoreBar label="Indian Agriculture Market Penetration" score="35%" color="bg-orange-500" />
                <ScoreBar label="Services Mode 4 Realization" score="28%" color="bg-red-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-blue-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification & Portals</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Department of Commerce (GoI) and MOTIE (ROK).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce (India)" url="https://commerce.gov.in" />
                <AuthButton title="Embassy of India Seoul (Commerce Wing)" url="https://indembassy.or.kr" />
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
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-blue-600' : 'text-emerald-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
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
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-blue-900 text-blue-200 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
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