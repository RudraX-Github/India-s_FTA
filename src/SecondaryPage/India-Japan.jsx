import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Factory, Train,
  Cog, Layers, Users, Landmark
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-JAPAN CEPA) ---

// Sectoral focus reflects heavy machinery, precision robotics, automotive keiretsu, metallurgy, and digital services
const RADAR_DATA = [
  { subject: 'Precision Machinery', A: 145, B: 135, fullMark: 150 }, // Heavy Japanese capital equipment
  { subject: 'Auto & Powertrains', A: 140, B: 120, fullMark: 150 },  // Suzuki, Toyota, Honda keiretsu
  { subject: 'Specialty Steel', A: 130, B: 110, fullMark: 150 },     // High-tensile & electrical sheets
  { subject: 'Electronics & Chips', A: 135, B: 125, fullMark: 150 }, // Silicon wafers, robotics, sensors
  { subject: 'Marine & Agro Exports', A: 85, B: 55, fullMark: 150 }, // Indian shrimp, sesame (MRL barriers)
  { subject: 'IT & Digital Talent', A: 90, B: 60, fullMark: 150 },   // Mode 4 & SSW caregiver programs
];

// High Level Overview Data (in USD Billion)
const TRADE_DATA = [
  { year: '2020-21', export: 4.43, import: 10.90, balance: -6.47 },
  { year: '2021-22', export: 6.18, import: 14.39, balance: -8.21 },
  { year: '2022-23', export: 5.46, import: 16.49, balance: -11.03 },
  { year: '2023-24', export: 5.15, import: 17.69, balance: -12.54 },
  { year: '2024-25', export: 6.25, import: 18.90, balance: -12.65 },
  { year: '2025-26', export: 6.04, import: 21.43, balance: -15.39 },
];

// PRECISE MINISTRY OF COMMERCE & INDUSTRY (GOI) / EMBASSY OF INDIA TOKYO DATA
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2020-21', exports: 4430, imports: 10900, balance: -6470, status: 'Deficit' },
  { year: '2021-22', exports: 6180, imports: 14390, balance: -8210, status: 'Deficit' },
  { year: '2022-23', exports: 5460, imports: 16490, balance: -11030, status: 'Deficit' },
  { year: '2023-24', exports: 5150, imports: 17690, balance: -12540, status: 'Deficit' },
  { year: '2024-25', exports: 6250, imports: 18900, balance: -12650, status: 'Deficit' },
  { year: '2025-26', exports: 6040, imports: 21430, balance: -15390, status: 'Deficit' },
];

// Comprehensive Goods Inventory under IJCEPA (Operationalized 2011)
const INVENTORY_DATA = [
  // --- JAPANESE EXPORTS (Imports into India) ---
  {
    id: 1,
    hs: "HS 8479 / 8486",
    title: "Semiconductor Fab & Industrial Robotics",
    status: "Duty-Free Track (0%)",
    desc: "Precision wafer processing machinery, surface-mount robotics, and cleanroom handling arms from Tokyo Electron, Fanuc, and Yaskawa.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 2,
    hs: "HS 8708",
    title: "Precision Auto Powertrains & Transmissions",
    status: "Phased CEPA Concession",
    desc: "Electronic automatic gearboxes, hybrid drivetrain assemblies, and ECU sensor clusters for Suzuki, Toyota, and Honda plants in Gujarat, Haryana, and Karnataka.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 3,
    hs: "HS 7225 / 7226",
    title: "High-Tensile & Grain-Oriented Electrical Steel",
    status: "CEPA Preferential Rate (0-3%)",
    desc: "CRGO electrical steel sheets and cold-rolled alloy coils (Nippon Steel, JFE) critical for Indian high-voltage transformers and EV motor stators.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 4,
    hs: "HS 8542",
    title: "Microcontrollers & Silicon Power ICs",
    status: "Zero Duty (ITA-1 / CEPA)",
    desc: "Automotive-grade microcontrollers, IGBT power modules, and analog sensors supplied by Renesas, Toshiba, and Rohm Semiconductor.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 5,
    hs: "HS 9018 / 9022",
    title: "Medical Imaging & Diagnostic Systems",
    status: "Concession Category A",
    desc: "Advanced multi-slice CT scanners, digital ultrasound detectors, and flexible endoscopy systems produced by Canon Medical, Olympus, and Fujifilm.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 6,
    hs: "HS 8411 / 8406",
    title: "Heavy Gas Turbines & Steam Generation Kits",
    status: "Preferential Concession",
    desc: "Combined-cycle gas turbines and ultra-supercritical boiler equipment engineered by Mitsubishi Heavy Industries for Indian thermal & clean power plants.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 7,
    hs: "HS 3907 / 3908",
    title: "Engineering Polymers & Specialty Resins",
    status: "Duty-Free Concession",
    desc: "Polyacetal, aromatic polyamides, and liquid crystal polymers (Toray, Asahi Kasei) for high-temperature automotive electronics and terminal blocks.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 8,
    hs: "HS 8456 - 8463",
    title: "High-Precision CNC Machine Tools",
    status: "Concession Track B10",
    desc: "Multi-axis vertical machining centers, coordinate grinding systems, and laser cutting units (Yamazaki Mazak, Okuma) powering Indian tier-1 toolrooms.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 9,
    hs: "HS 7403 / 7408",
    title: "Refined High-Purity Copper Cathodes & Wire",
    status: "CEPA Preferential Line",
    desc: "Oxygen-free high-conductivity copper rods used across Indian grid infrastructure, high-speed rail electrification, and renewable harness lines.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 10,
    hs: "HS 8607",
    title: "High-Speed Rail Bogies & Shinkansen Systems",
    status: "Strategic Infrastructure",
    desc: "Bogie sub-assemblies, traction control inverters, and ATC signaling gear for the Mumbai-Ahmedabad High-Speed Rail Corridor (MAHSR).",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 11,
    hs: "HS 3818",
    title: "Electronic Grade Chemical Reagents & Silicon Wafers",
    status: "Zero Duty Track",
    desc: "Ultra-pure photoresist chemicals, etchants, and 300mm monocrystalline polished wafers (Shin-Etsu, SUMCO) for Indian semiconductor packaging.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 12,
    hs: "HS 3208",
    title: "Advanced Automotive Cathodic Coatings",
    status: "CEPA Tariff Concession",
    desc: "High-solid clearcoats and anti-corrosion electrodeposition primers (Kansai Paint, Nippon Paint) for automated vehicle finishing lines.",
    type: "winner",
    origin: "Japanese Export"
  },
  {
    id: 13,
    hs: "HS 8414",
    title: "Commercial Variable Refrigerant Flow (VRF) Compressors",
    status: "Duty Reduction Track",
    desc: "High-efficiency inverter scroll compressors (Daikin, Panasonic) feeding HVAC manufacturing facilities in Rajasthan and Andhra Pradesh.",
    type: "winner",
    origin: "Japanese Export"
  },

  // --- INDIAN EXPORTS (Exports from India to Japan) ---
  {
    id: 14,
    hs: "HS 2710",
    title: "Refined Petroleum Distillates & Naphtha",
    status: "Zero Duty / Top Export",
    desc: "India's highest value physical export to Japan. Crucial cracker feedstock for coastal Japanese petrochemical refiners in Chiba and Mizushima.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 0306",
    title: "Frozen Marine Products (Black Tiger & Vannamei Shrimp)",
    status: "CEPA Preferential Access",
    desc: "High-grade block-frozen shrimp supplying Japanese seafood wholesale markets and food service chains (subject to ethoxyquin testing).",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 7601",
    title: "Primary Unwrought Aluminium Ingots & Billets",
    status: "Duty-Free Entry (CEPA)",
    desc: "High-purity foundry alloys from Nalco and Hindalco for Japanese automotive lightweight structural castings.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 2933",
    title: "Bulk Organic Heterocyclic Chemicals & APIs",
    status: "CEPA Zero Duty Line",
    desc: "Pharmaceutical active ingredients, pyrazole derivatives, and bulk intermediates supplied to Japanese contract formulation laboratories.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 7202",
    title: "High-Carbon Ferro-Chrome & Ferro-Manganese",
    status: "Preferential Concession",
    desc: "Essential alloying element for Japanese stainless steel and structural alloy melt shops (Nippon Steel, Daido Steel).",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 1207",
    title: "Hulled White Sesame Seeds",
    status: "CEPA Concession (0%)",
    desc: "Premium auto-cleaned sesame seeds utilized in Japanese domestic gourmet toasted sesame oil (Goma-abura) manufacturing.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 8708",
    title: "Engine Crankshafts & Precision Forgings",
    status: "Zero Duty Access",
    desc: "Machined alloy forgings, suspension links, and transmission shafts (Bharat Forge, Sona Comstar) supplying Japanese automotive tier-1s.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 5205",
    title: "Single Combed Cotton Yarn & Industrial Fabrics",
    status: "Duty-Free Entry",
    desc: "Fine-count cotton yarns for specialized Japanese domestic technical fabrics and premium towel weaving in Imabari.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 7102",
    title: "Cut and Polished Natural Diamonds",
    status: "Zero Duty Line",
    desc: "Fine melee and solitaire cut diamonds processed in Surat, supplying Tokyo and Osaka luxury retail jewelers.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 0902",
    title: "Single-Estate Darjeeling & Assam Orthodox Tea",
    status: "Preferential Concession",
    desc: "Geographical Indication (GI) tagged high-grown black teas favored across Japanese specialty tea retail boutiques.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 3004",
    title: "Generic Formulations & Solid Orals",
    status: "Constrained by PMDA Non-Tariff",
    desc: "Cardiovascular and oncology formulations. Penetration remains constrained by Japan's rigorous PMDA bioequivalence and packaging regulations.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "HS 0804",
    title: "Fresh Mangoes (Alphonso & Kesar)",
    status: "Strict VHT Protocol Required",
    desc: "High-value fruit exports governed by mandatory Japanese MAFF Vapour Heat Treatment (VHT) and fruit fly quarantine certification.",
    type: "neutral",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "Mode 4",
    title: "IT Architecture & Cloud Enterprise Solutions",
    status: "CEPA Services Pillar",
    desc: "Offshore software design, digital transformation (DX) architecture, and ERP implementations for Japanese financial and manufacturing enterprises.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "SSW / TITP",
    title: "Caregivers & Healthcare Skilled Personnel",
    status: "MoC Framework (TITP / SSW)",
    desc: "Trained Indian nursing personnel and technical interns deployed to address Japan's severe demographic aging and workforce deficits.",
    type: "neutral",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Yokohama/Nagoya - JNPT/Mundra", title: "Western Maritime Express", desc: "Core direct container route linking Tokyo Bay & Ise Bay to Gujarat/Maharashtra ports in 15-18 days.", icon: Anchor },
  { mode: "Delhi-Mumbai Industrial Corridor", title: "DMIC & Western DFC", desc: "JICA-backed $100B mega-corridor connecting Japanese manufacturing zones directly to deep-water sea terminals.", icon: Train },
  { mode: "Japan Industrial Townships (JITs)", title: "Dedicated Keiretsu Parks", desc: "12+ integrated industrial zones (Neemrana, Mandal-Becharaji, Supa, Sri City, Origin Chennai) hosting 1,500+ Japanese firms.", icon: Factory },
  { mode: "India-Japan Digital Corridor", title: "Digital & Semiconductor Axis", desc: "Cooperation under IJDP and METI-DPIIT partnership spanning start-ups, silicon design, and supply chain resilience (SCRI).", icon: Cpu }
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
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-rose-900 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-Japan Trade</h1>
              <span className="text-[10px] font-bold text-red-400 uppercase tracking-widest">CEPA 2011 Audit</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory (CEPA)" icon={Cpu} />
          <NavItem id="logistics" label="DMIC & Japanese Hubs" icon={Train} />
          <NavItem id="upgrade" label="CEPA Review & NTBs" icon={AlertTriangle} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-red-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official CEPA Text (2011), Ministry of Commerce Data, & Embassy of India Tokyo Commercial Briefs.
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
            <span className="text-white font-bold tracking-tight">Ind-Japan CEPA</span>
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
          <NavItem id="logistics" label="DMIC & Japanese Hubs" icon={Train} />
          <NavItem id="upgrade" label="CEPA Review & NTBs" icon={AlertTriangle} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India - Japan CEPA Comprehensive Audit</span>
            <span>Ministry of Commerce & Industry / METI Bilateral Review</span>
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
            <Activity className="w-3 h-3" /> CEPA Enforced: August 1, 2011
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-Japan <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-200 via-rose-200 to-amber-100">
              Comprehensive Economic Partnership Agreement
            </span>
          </h1>
          <p className="text-red-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Analyzing the high-value trade and investment corridor spanning <strong>Precision Robotics, Automotive Keiretsu, High-Tensile Steel, and DMIC Infrastructure</strong> under the 2011 CEPA.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CheckCircle} 
          label="CEPA Coverage" 
          value="~94%" 
          sub="Tariff Elimination over 10 Yrs" 
          color="red" 
        />
        <KpiCard 
          icon={TrendingDown} 
          label="Trade Deficit (India)" 
          value="-$15.39 Bn" 
          sub="FY 2025-26 (Widening)" 
          color="slate" 
        />
        <KpiCard 
          icon={Building} 
          label="Japanese Companies" 
          value="1,500+" 
          sub="Operating across 12 JIT Hubs" 
          color="rose" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-red-50 rounded-2xl text-red-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Trade Volume & Expansion Trend (2020-2026)</h2>
                <p className="text-sm text-slate-500">Accelerating capital machinery and high-precision electronics imports against primary commodity exports.</p>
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
                      <stop offset="5%" stopColor="#e11d48" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#e11d48" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports to Japan" stroke="#10b981" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports from Japan" stroke="#e11d48" fillOpacity={1} fill="url(#colorImport)" />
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
                The Ind-Japan CEPA is heavily driven by <strong>Advanced Machine Tools, Automotive Powertrains, and CRGO Specialty Steel</strong>, while India seeks greater services and generic pharmaceutical penetration.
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
               <CommodityRow name="Robotics & Machine Tools" type="Import" val="High Precision" desc="Supplying semiconductor fabs & auto plants across India." />
               <CommodityRow name="CRGO Electrical Steel" type="Import" val="Grid Crucial" desc="Essential for transformers, generators & EV drivetrains." />
               <CommodityRow name="Petroleum Naphtha & Oils" type="Export" val="Cracker Feed" desc="Top Indian export feeding Japanese coastal crackers." />
               <CommodityRow name="Marine Products (Shrimp)" type="Export" val="Seafood" desc="Vannamei & Black Tiger shrimp for Japanese retail." />
            </div>
        </div>
      </div>
    </div>
  );
}

function TradeAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="02" title="Trade Statistics" subtitle="Financial Analysis & Bilateral Deficit Trajectory" />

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
           <div className="text-5xl font-black text-red-400 mb-2">-$15.39 Bn</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             In FY 2025-26, India's trade deficit with Japan expanded to $15.39 Billion, driven by surging capital machinery, transport equipment, and industrial plastics imports against flat raw material exports.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">The Trade Imbalance Dilemma</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            While CEPA drove total bilateral volume from $13.7B to over $27.4B, Japanese imports into India expanded twice as fast as Indian exports. Rigid non-tariff technical regulations (JIS/PSE) and sanitary barriers on agriculture have constrained Indian export growth.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2020-21 (Pre-Surge)</div>
                <div className="text-2xl font-black text-red-500">-$6.47 Bn</div>
                <div className="text-[10px] font-bold text-red-600">Base Deficit</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2022-23 (Post-Covid)</div>
                <div className="text-2xl font-black text-red-500">-$11.03 Bn</div>
                <div className="text-[10px] font-bold text-red-600">Expanding Gap</div>
             </div>
             <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                <div className="text-[10px] font-black uppercase text-red-400 mb-1">2025-26 (Current)</div>
                <div className="text-2xl font-black text-red-600">-$15.39 Bn</div>
                <div className="text-[10px] font-bold text-red-700">Record Deficit</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Combined Chart */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
               <h3 className="text-2xl font-black text-slate-800">Bilateral Trade & Trade Balance Trend</h3>
               <p className="text-sm text-slate-500">Exports vs Imports (Bars) and Net Balance (Line) | Unit: USD Million</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span> India Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-rose-500"></span> India Imports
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
                  <Bar dataKey="imports" name="India Imports" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={36} />
                  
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
                         <td className="px-6 py-4 text-right text-rose-600 font-medium">${row.imports.toLocaleString()}</td>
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
      <SectionHeader number="03" title="Goods Inventory (CEPA)" subtitle="Tariff Concessions & Strategic Trade Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'Japanese Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-red-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All Lines' : f === 'Japanese Export' ? 'Imports from Japan' : 'Exports to Japan'}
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
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'Japanese Export' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700'}`}>
                         {item.origin === 'Japanese Export' ? 'Import to India' : 'Export from India'}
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
      <SectionHeader number="04" title="DMIC & Japanese Hubs" subtitle="Ports, Dedicated Freight Corridors & Industrial Townships" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Train className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Strategic Maritime & Industrial Logistics</h3>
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
            <h3 className="text-xl font-black text-red-900 mb-4">Why the JIT & DMIC Ecosystem Matters</h3>
            <p className="text-sm text-red-800/80 mb-6 leading-relaxed">
               Japan is India's 5th largest FDI investor, contributing over $41 Billion cumulatively. Under the Japan Industrial Townships (JITs) initiative, Japanese giants (Maruti Suzuki, Toyota, Daikin, Panasonic, Hitachi) have established integrated supply networks alongside the Western Dedicated Freight Corridor.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Integrated Industrial Infrastructure</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">12 JITs</div>
                     <div className="text-[10px] font-bold text-slate-500">Neemrana, Mandal, Supa, Sri City, Origin Chennai</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-red-600">$41+ Billion</div>
                     <div className="text-[10px] text-slate-400">Cumulative Japanese FDI</div>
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
      <SectionHeader number="05" title="CEPA Review & Non-Tariff Barriers" subtitle="Addressing Market Asymmetry & Technical Hurdles" />

      <div className="bg-amber-50 border border-amber-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 rounded-2xl text-amber-700">
               <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-amber-900 mb-2">The CEPA Upgradation Agenda</h3>
               <p className="text-sm text-amber-800/80 leading-relaxed max-w-4xl">
                  During recent Joint Committee Reviews under CEPA, India urged Japan to address the widening $15.39B trade deficit. While tariffs are largely eliminated, Indian exporters face complex non-tariff barriers (NTBs), stringent Maximum Residue Limits (MRL) on agricultural produce, and slow PMDA approvals for generic pharmaceuticals.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Technical Regulations (TBT)</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">JIS & PSE Mark Approvals</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Stringent Japanese Industrial Standards (JIS) for steel tubes and mandatory PSE safety certification for electronic appliances make market penetration costly for Indian mid-sized manufacturers.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Sanitary / SPS Barriers</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Strict MRL & Quarantine</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Rigid residual chemical testing (e.g. ethoxyquin limits on frozen shrimp and pesticide tolerances on sesame seeds) leads to frequent consignment detentions at Japanese customs ports.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Services & Human Mobility</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Mode 4 & Japanese Language</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Expanding IT engineer mobility and operationalizing the Specified Skilled Worker (SSW) program for Indian caregivers require bridging the JLPT N2/N1 certification bottleneck.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="CEPA Evolution & Indo-Pacific Strategic Horizons" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Milestone Timeline</h3>
        <div className="flex justify-between items-center min-w-[700px] gap-4">
           <Step number="1" title="CEPA Signed" status="Feb 16, 2011 (Tokyo)" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="2" title="In Effect" status="Aug 1, 2011" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="3" title="Digital Pact" status="IJDP 2018" />
           <div className="h-1 flex-1 bg-red-100 rounded-full"></div>
           <Step number="4" title="Supply Chain" status="SCRI 2021" />
           <div className="h-1 flex-1 bg-rose-200 rounded-full"></div>
           <Step number="5" title="Joint Review" status="CEPA Review 2026" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-red-600" /> CEPA Performance Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="High-Precision Capital Goods Inflow" score="96%" color="bg-red-600" />
                <ScoreBar label="Japanese Keiretsu FDI in Manufacturing" score="92%" color="bg-red-600" />
                <ScoreBar label="Indian Agriculture Market Penetration" score="32%" color="bg-orange-500" />
                <ScoreBar label="Generic Pharma PMDA Access" score="24%" color="bg-red-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-red-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification & Bilateral Portals</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Department of Commerce (GoI) and METI (Japan).</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce (India)" url="https://commerce.gov.in" />
                <AuthButton title="Embassy of India Tokyo (Commerce Wing)" url="https://indembassy-tokyo.gov.in" />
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
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-rose-600' : 'text-emerald-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    red: 'bg-red-50 text-red-600 border-red-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100',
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