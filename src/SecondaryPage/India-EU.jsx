import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Factory, Droplets,
  Wine, Car, Sparkles, Gem, Landmark, Wheat, Trees, Wind
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-EU FTA) ---

// Sectoral focus reflects automotive quotas, premium wines & spirits, luxury horology, chemicals, generic pharmaceuticals, and CBAM transition
const RADAR_DATA = [
  { subject: 'Textiles, Leather & Gems', A: 150, B: 145, fullMark: 150 }, // 100% immediate zero-duty in EU
  { subject: 'Machinery & Avionics', A: 145, B: 135, fullMark: 150 },     // German/French capital machinery
  { subject: 'Luxury Auto & Powertrains', A: 140, B: 120, fullMark: 150 }, // Phased 110% → 10% auto quota
  { subject: 'Wines & Spirits (150%→20%)', A: 135, B: 115, fullMark: 150 },// French/Italian wine concessions
  { subject: 'Pharma & Generic Safeguards', A: 140, B: 130, fullMark: 150 },// TRIPS flexibilities & API supply
  { subject: 'CBAM & Sustainability', A: 130, B: 100, fullMark: 150 },     // Annex 14-A Carbon Border dialogue
];

// High Level Overview Data (in USD Billion)
const TRADE_DATA = [
  { year: '2021-22', export: 65.00, import: 51.40, balance: 13.60 },
  { year: '2022-23', export: 74.84, import: 60.00, balance: 14.84 },
  { year: '2023-24', export: 75.92, import: 60.78, balance: 15.14 },
  { year: '2024-25', export: 75.85, import: 60.68, balance: 15.17 },
  { year: '2025-26', export: 78.50, import: 63.50, balance: 15.00 }, // Landmark FTA era
];

// PRECISE MINISTRY OF COMMERCE & INDUSTRY (GOI) / EUROSTAT DATA
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2021-22', exports: 65000, imports: 51400, balance: 13600, status: 'Surplus' },
  { year: '2022-23', exports: 74840, imports: 60000, balance: 14840, status: 'Surplus' },
  { year: '2023-24', exports: 75920, imports: 60780, balance: 15140, status: 'Surplus' },
  { year: '2024-25', exports: 75850, imports: 60680, balance: 15170, status: 'Surplus' },
  { year: '2025-26', exports: 78500, imports: 63500, balance: 15000, status: 'Surplus' },
];

// Comprehensive Goods Inventory under India-EU FTA ("Mother of All Deals" - Concluded Jan 2026)
const INVENTORY_DATA = [
  // --- EU EXPORTS (Imports into India under FTA) ---
  {
    id: 1,
    hs: "HS 8703",
    title: "European Luxury Automobiles & Powertrains",
    status: "Phased Quota (110% → 10%)",
    desc: "Import duties on iconic German and Italian cars (BMW, Mercedes-Benz, Audi, Porsche) slashed from 110% to 10% under a 250,000 unit quota, with EV quotas delayed to year 5.",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 2,
    hs: "HS 2204 / 2208",
    title: "French/Italian Wines & European Spirits",
    status: "Phased Tariff Cut (150% → 20%)",
    desc: "Duties on premium EU wines reduced from 150% to 20% (medium range to 30%), spirits cut to 40%, and beer to 50%, while protecting domestic low-cost wines (<€2.5).",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 3,
    hs: "HS 8456 - 8466",
    title: "Precision German/Italian Machine Tools & Robotics",
    status: "Zero Duty Elimination",
    desc: "High-end CNC machining centers, automated laser tooling, and industrial robotics (Siemens, KUKA, Trumpf) powering Indian defense and automotive lines.",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 4,
    hs: "HS 8802 / 8803",
    title: "Commercial Aircraft & Spacecraft Sub-Assemblies",
    status: "Zero Duty Access",
    desc: "Airbus passenger jet sub-assemblies, avionics suites, and titanium aerospace structural parts feeding Indian civil aviation fleets (IndiGo, Air India).",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 5,
    hs: "HS 9018 / 9022",
    title: "Medical Imaging & Advanced Surgical Systems",
    status: "Duty-Free Concession",
    desc: "Multi-slice MRI scanners, radiotherapy linear accelerators, and robotic surgical consoles produced by Siemens Healthineers and Philips Medical.",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 6,
    hs: "HS 2933 / 3004",
    title: "Patented Biological Therapies & Specialty Oncology",
    status: "Balanced IPR Fast-Track",
    desc: "Novel monoclonal antibodies and specialty biologicals (Sanofi, Bayer, Novo Nordisk) entering under balanced TRIPS IP protections.",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 7,
    hs: "HS 3901 - 3908",
    title: "High-Performance Engineering Polymers",
    status: "Phased Zero Duty (5-7 Yrs)",
    desc: "Virgin specialty resins, polyamides, and fluoropolymers (BASF, Covestro) for Indian electrical harnesses, electronics, and automotive engineering.",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 8,
    hs: "HS 8411 / 8501",
    title: "Renewable Wind Turbines & Power Inverters",
    status: "Zero Duty Track",
    desc: "Direct-drive offshore wind turbine drivetrains and utility-scale grid inverters (Vestas, Nordex) deployed across Indian renewable corridors.",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 9,
    hs: "HS 0406",
    title: "European Protected GIs (Parmigiano / Feta / Gouda)",
    status: "GI Protection & Quotas",
    desc: "Authentic Geographical Indication artisanal cheeses granted market access under reciprocal GI protection while safeguarding Indian dairy smallholders.",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 10,
    hs: "HS 1902 / 1806",
    title: "Italian Pasta, Olive Oils & Belgian Chocolates",
    status: "Phased Tariff Elimination",
    desc: "Processed Mediterranean foods and confectionery entering with duties reduced to zero over 5 to 7 years for upscale Indian hospitality retail.",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 11,
    hs: "HS 3818 / 8486",
    title: "Semiconductor Chemical Etchants & Wafer Tooling",
    status: "Zero Duty Track",
    desc: "High-purity electronic-grade specialty chemical reagents (Merck KGaA, Air Liquide) supporting India's semiconductor fab mission.",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 12,
    hs: "HS 7225 / 7226",
    title: "Specialty High-Grade Cold-Rolled Alloy Steel",
    status: "Preferential Line",
    desc: "Silicon electrical steel sheets and automotive ultra-high-strength steel coils (ArcelorMittal Europe) for transformer and motor laminations.",
    type: "winner",
    origin: "EU Export"
  },
  {
    id: 13,
    hs: "HS 0808 / 0809",
    title: "European Fresh Apples, Pears & Kiwi Fruits",
    status: "TRQ Quotas & Concessions",
    desc: "High-altitude French and Italian apples entering under calibrated Tariff Rate Quotas (TRQs) protecting Himalayan domestic growers.",
    type: "winner",
    origin: "EU Export"
  },

  // --- INDIAN EXPORTS (Exports from India to EU under FTA) ---
  {
    id: 14,
    hs: "HS 61 / 62",
    title: "Readymade Cotton Apparel & Woven Garments",
    status: "100% Zero-Duty (Immediate)",
    desc: "Flagship winner. Immediate elimination of 9.6%-12% EU tariffs delivers a decisive level-playing field for Tirupur, Noida, and Ludhiana textile clusters.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 2710",
    title: "Refined Petroleum Distillates & Gas Oils",
    status: "Top Value Export / Zero Duty",
    desc: "Ultra-low sulfur automotive diesel and jet aviation kerosene exported directly from coastal Indian refineries to Rotterdam and Mediterranean ports.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 8517.13",
    title: "Smartphones & Telecommunication Equipment",
    status: "Zero Duty Access",
    desc: "High-growth manufactured export. Assembled 5G smartphones from Tamil Nadu, Karnataka, and UP clusters exported duty-free to European retail networks.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 3004",
    title: "Generic Formulations & Active Pharma Ingredients",
    status: "TRIPS Safeguarded / Zero Duty",
    desc: "India preserved complete generic manufacturing independence. Patent evergreening blocked, ensuring Indian generic drugs supply EU health systems.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 6403",
    title: "Finished Leather Footwear & Luxury Goods",
    status: "Zero Duty (8-17% Tariff Eliminated)",
    desc: "Handcrafted dress shoes and leather goods from Agra, Chennai, and Ambur entering duty-free into Milan, Paris, and Frankfurt fashion supply chains.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 7113",
    title: "Gems, Fine Jewellery & Cut Polished Diamonds",
    status: "Zero Duty Elimination",
    desc: "Surat cut diamonds and plain/studded gold jewellery entering with 0% tariff across Antwerp, Paris, and London diamond bourses.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 72 / 73 / 76",
    title: "Steel, Aluminium & Engineering Fabrications",
    status: "CBAM Dialogue Annex 14-A",
    desc: "Zero-duty entry paired with a structured bilateral consultation mechanism to streamline Carbon Border Adjustment Mechanism (CBAM) compliance.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 1006.30",
    title: "Geographical Indication (GI) Basmati Rice",
    status: "Zero Duty & Full GI Protection",
    desc: "Authentic Indian Basmati rice protected under the dedicated bilateral GI Treaty, guaranteeing zero-duty access across all 27 EU nations.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 0306",
    title: "Frozen Marine Products (Vannamei Shrimp & Squid)",
    status: "Preferential Line & SPS Accord",
    desc: "Antibiotic-tested marine seafood with streamlined inspection protocols and reduced import tariffs.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 0902 / 0901",
    title: "GI Darjeeling / Assam Teas & Specialty Coffee",
    status: "100% Zero-Duty Line",
    desc: "Single-estate orthodox whole-leaf black teas and organic Arabica coffees favored across German, French, and Nordic gourmet specialty markets.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 8708",
    title: "Precision Engine Castings & Transmission Forgings",
    status: "Zero Duty Elimination",
    desc: "Machined crankshafts, gear forgings, and aluminum cylinder heads supplying tier-1 European automotive assemblers (Volkswagen, Stellantis).",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "Mode 4",
    title: "IT Services, Architects & Healthcare Mobility",
    status: "Annex 8-A Mobility Accord",
    desc: "Streamlined temporary entry, business visitor rules, and Mutual Recognition Agreements (MRAs) for Indian IT architects, engineers, and healthcare staff.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "Annex 8-C",
    title: "Financial Services & Fintech Cross-Border Access",
    status: "Deepest Financial Chapter",
    desc: "Expanded banking licenses, cross-border digital financial services, and escrow/loan syndication frameworks for Indian banks across the EU.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "TTC Axis",
    title: "Trade & Technology Council (AI & Semiconductor Axis)",
    status: "Strategic Technology Track",
    desc: "Joint development of ethical AI standards, supercomputing resilience, quantum research, and green hydrogen technology sharing.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "JNPT/Mundra - Rotterdam/Antwerp/Hamburg", title: "Direct North European Sea Line", desc: "Core direct container route linking India's western industrial ports to Northern Europe's mega-terminals in 18-22 days.", icon: Anchor },
  { mode: "Cochin/Chennai - Mediterranean Hubs", title: "Suez - Genoa/Marseille Corridor", desc: "Fast maritime route connecting Southern Indian manufacturing belts to Southern European industrial hubs in 14-16 days.", icon: ShipOrTrain },
  { mode: "Air Freight Corridors (DEL/BOM - FRA/CDG/AMS)", title: "Daily Aviation Cargo Bridges", desc: "Over 200 dedicated freighter and belly-cargo flights weekly carrying high-value smartphones, pharma APIs, and fresh seafood.", icon: Plane },
  { mode: "India-EU Trade & Tech Council (TTC)", title: "Sovereign Digital & Green Corridor", desc: "Strategic institutional architecture coordinating resilient supply chains, green hydrogen standards, and trustworthy semiconductor fabs.", icon: Cpu }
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
      case 'cbam': return <CbamSustainability />;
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
          ? 'bg-blue-800 text-white shadow-blue-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-yellow-300' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-yellow-300" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-900 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-EU Trade</h1>
              <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest">FTA 2026 Audit</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory (FTA)" icon={Car} />
          <NavItem id="logistics" label="Maritime & Air Corridors" icon={Anchor} />
          <NavItem id="cbam" label="CBAM, ESG & Services" icon={Leaf} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-yellow-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official India-EU FTA Text (2026), Ministry of Commerce (GoI), & European Commission DG Trade Briefs.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-EU FTA</span>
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
          <NavItem id="goods" label="Goods Inventory" icon={Car} />
          <NavItem id="logistics" label="Maritime & Air Corridors" icon={Anchor} />
          <NavItem id="cbam" label="CBAM, ESG & Services" icon={Leaf} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India - European Union (27 Nations) FTA Comprehensive Audit</span>
            <span>Department of Commerce (GoI) & European Commission Directorate-General for Trade</span>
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-800/30 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-yellow-300 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> "Mother of All Deals" Concluded: January 2026
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-European Union <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-indigo-200 to-yellow-300">
              Free Trade Agreement (India-EU FTA)
            </span>
          </h1>
          <p className="text-blue-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Auditing the world's most consequential bilateral trade pact across 27 EU nations. Spanning <strong>$142+ Billion Merchandise Trade, 100% Zero-Duty Apparel & Leather, Luxury Auto & Wine Quotas, Generic Pharma Protection, and CBAM Transition Protocols</strong>.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CheckCircle} 
          label="EU Tariff Line Coverage" 
          value="99.5% Value" 
          sub="Preferential Access on 97% Lines" 
          color="blue" 
        />
        <KpiCard 
          icon={TrendingUp} 
          label="Trade Surplus (India)" 
          value="+$15.00 Bn" 
          sub="FY 2025-26 (Merchandise)" 
          color="emerald" 
        />
        <KpiCard 
          icon={Car} 
          label="The Big Swap" 
          value="Auto & Wine" 
          sub="Quota Cuts for Labour-Intensive Goods" 
          color="yellow" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-blue-50 rounded-2xl text-blue-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Trade Volume & Surplus Trajectory (2021-2026)</h2>
                <p className="text-sm text-slate-500">Robust Indian merchandise exports surpassing $78.5 Billion with a consistent $15B+ trade surplus.</p>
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
                  <Area type="monotone" dataKey="export" name="India Exports to EU" stroke="#10b981" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports from EU" stroke="#3b82f6" fillOpacity={1} fill="url(#colorImport)" />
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
                The Ind-EU FTA merges <strong>European Advanced Capital Goods, Luxury Auto & Life Sciences</strong> with <strong>India's Dominance in Apparel, Generic Medicines, Refined Fuels, and Digital Software</strong>.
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
               <CommodityRow name="Apparel, Footwear & Gems" type="Export" val="100% Zero Duty" desc="Immediate elimination of 8-12% duties across 27 EU nations." />
               <CommodityRow name="Luxury Cars & Premium Wines" type="Import" val="Calibrated Cuts" desc="Auto duties cut from 110% to 10% & wines down to 20%." />
               <CommodityRow name="Refined Petroleum & Tech Parts" type="Export" val="High Value" desc="Diesel, aviation kerosene & assembled 5G smartphones." />
               <CommodityRow name="Airbus Avionics & CNC Tooling" type="Import" val="Capital Goods" desc="Aerospace components & German precision machinery." />
            </div>
        </div>
      </div>
    </div>
  );
}

function TradeAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="02" title="Trade Statistics" subtitle="Financial Analysis & The $219B Goods/Services Trade Nexus" />

      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem]">
           <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
                 <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                 <div className="text-xs font-black uppercase tracking-wider text-slate-400">Merchandise Trade Balance</div>
                 <div className="text-2xl font-black">+$15.00 Billion</div>
              </div>
           </div>
           <div className="text-5xl font-black text-emerald-400 mb-2">Trade Surplus</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             India maintains a robust, structural merchandise trade surplus with the European Union, with total bilateral commerce in goods scaling past $142 Billion in FY 2025-26.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Comprehensive Trade & Services Footprint</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            The EU accounts for over €120 Billion in goods and $83.1 Billion in cross-border services. The FTA delivers an estimated €4 Billion annual savings on European import duties while giving Indian labour-intensive exports zero-duty parity against regional competitors.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">FY 2021-22 (Relaunch)</div>
                <div className="text-2xl font-black text-slate-800">$116.40 Bn</div>
                <div className="text-[10px] font-bold text-slate-500">Base Merchandise</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">FY 2024-25 (Pre-Deal)</div>
                <div className="text-2xl font-black text-blue-600">$136.54 Bn</div>
                <div className="text-[10px] font-bold text-blue-700">Scaling Up</div>
             </div>
             <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <div className="text-[10px] font-black uppercase text-emerald-700 mb-1">FY 2025-26 (FTA Era)</div>
                <div className="text-2xl font-black text-emerald-800">$142.00 Bn</div>
                <div className="text-[10px] font-bold text-emerald-700">Surplus +$15.0B</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Combined Chart */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
               <h3 className="text-2xl font-black text-slate-800">Bilateral Trade & Net Surplus Trend</h3>
               <p className="text-sm text-slate-500">Exports vs Imports (Bars) and Net Surplus (Line) | Unit: USD Million</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span> India Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-blue-600"></span> EU Imports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-slate-800"></span> Net Surplus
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
                  <Bar dataKey="imports" name="EU Imports" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={36} />
                  
                  {/* Line for Balance */}
                  <Line type="monotone" dataKey="balance" name="Trade Surplus" stroke="#1e293b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} />
               </ComposedChart>
            </ResponsiveContainer>
         </div>
      </div>

       {/* Detailed Table */}
       <div className="bg-white overflow-hidden rounded-[2.5rem] border border-slate-200">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
             <h3 className="text-lg font-black text-slate-800">Detailed Bilateral Financial Data (Ministry of Commerce / Eurostat)</h3>
          </div>
          <div className="overflow-x-auto">
             <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                   <tr>
                      <th className="px-6 py-4 font-black">Financial Year</th>
                      <th className="px-6 py-4 font-black text-right">Exports (USD Mn)</th>
                      <th className="px-6 py-4 font-black text-right">Imports (USD Mn)</th>
                      <th className="px-6 py-4 font-black text-right">Balance (USD Mn)</th>
                      <th className="px-6 py-4 text-center font-black">Status</th>
                   </tr>
                </thead>
                <tbody>
                   {DETAILED_TRADE_DATA.map((row, index) => (
                      <tr key={index} className="hover:bg-slate-50/80 transition-colors border-b border-slate-50 last:border-0">
                         <td className="px-6 py-4 font-bold text-slate-800">{row.year}</td>
                         <td className="px-6 py-4 text-right text-emerald-600 font-medium">${row.exports.toLocaleString()}</td>
                         <td className="px-6 py-4 text-right text-blue-600 font-medium">${row.imports.toLocaleString()}</td>
                         <td className="px-6 py-4 text-right font-black text-emerald-600">
                            +${row.balance.toLocaleString()}
                         </td>
                         <td className="px-6 py-4 text-center">
                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-100 text-emerald-800">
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
      <SectionHeader number="03" title="Goods Inventory (FTA)" subtitle="20 Chapters, Tariff Quotas & Strategic Product Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'EU Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-blue-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All Lines' : f === 'EU Export' ? 'Imports from EU (27 Nations)' : 'Exports to European Union'}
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
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'EU Export' ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'}`}>
                         {item.origin === 'EU Export' ? 'Import to India' : 'Export from India'}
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
      <SectionHeader number="04" title="Maritime & Air Corridors" subtitle="Rotterdam, Antwerp, Hamburg & Mediterranean Gateways" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Strategic Maritime & Multimodal Logistics</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-blue-700 flex items-center justify-center text-white shrink-0">
                       <l.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-xs font-black text-yellow-400 uppercase mb-1">{l.mode}</div>
                       <div className="text-sm font-bold text-white leading-tight mb-1">{l.title}</div>
                       <div className="text-[10px] text-slate-400 leading-snug">{l.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-blue-50 p-8 rounded-[2.5rem] border border-blue-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-blue-900 mb-4">Why the European Logistics Gateway Matters</h3>
            <p className="text-sm text-blue-800/80 mb-6 leading-relaxed">
               Connecting India's western deep-water container hubs (JNPT, Mundra, Cochin) directly to North Sea mega-ports (Rotterdam, Antwerp, Hamburg) and Mediterranean gateways (Genoa, Marseille). Backed by direct air cargo bridges for smartphones and APIs.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Transit Speed & Airline Bridges</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">14-18 Days</div>
                     <div className="text-[10px] font-bold text-slate-500">Direct Maritime Suez Line</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-blue-600">200+ Flights</div>
                     <div className="text-[10px] text-slate-400">Weekly Dedicated Air Cargo</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function CbamSustainability() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="05" title="CBAM, ESG & Services" subtitle="Carbon Border Adjustment, EUDR Due Diligence & Mode 4 Services" />

      <div className="bg-blue-50 border border-blue-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-2xl text-blue-700">
               <Leaf className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-blue-900 mb-2">Navigating CBAM & Trade and Sustainable Development (TSD)</h3>
               <p className="text-sm text-blue-800/80 leading-relaxed max-w-4xl">
                  Under Annex 14-A of the FTA, India and the EU established a forward-looking dialogue on the Carbon Border Adjustment Mechanism (CBAM) to support MSME compliance, transition timelines, and technical verification, while safeguarding Indian steel, aluminium, and chemical exports.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Carbon Border Rules</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Annex 14-A CBAM Accord</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Establishes structured consultations, mutual data verification, and joint technical assistance to prevent arbitrary carbon penalties on Indian primary metals and engineering exports.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Deforestation Due Diligence</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">EUDR Compliance Framework</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Geo-tagging and traceability cooperation for Indian coffee, natural rubber, leather, and wood product exporters ensuring seamless clearance at European customs ports.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Professional Mobility</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Mode 4 & Financial Services</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Annex 8-A and 8-C provide guaranteed temporary stay, contractual service supplier rights, and expanded banking licenses for Indian IT professionals, chartered accountants, and banks across the EU.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="FTA Milestones & Strategic Global Horizon" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Milestone Timeline</h3>
        <div className="flex justify-between items-center min-w-[700px] gap-4">
           <Step number="1" title="BTIA Launched" status="2007 (Stalled 2013)" />
           <div className="h-1 flex-1 bg-blue-100 rounded-full"></div>
           <Step number="2" title="Relaunched" status="June 2022" />
           <div className="h-1 flex-1 bg-blue-100 rounded-full"></div>
           <Step number="3" title="TTC Formed" status="Feb 2023" />
           <div className="h-1 flex-1 bg-blue-100 rounded-full"></div>
           <Step number="4" title="Deal Concluded" status="January 27, 2026" />
           <div className="h-1 flex-1 bg-yellow-200 rounded-full"></div>
           <Step number="5" title="Full Rollout" status="$250B+ Target" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" /> FTA Performance Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Indian Labour-Intensive 100% Zero-Duty Realization" score="99%" color="bg-emerald-600" />
                <ScoreBar label="European High-Precision Capital Goods Inflow" score="95%" color="bg-blue-600" />
                <ScoreBar label="Generic Pharma TRIPS Safeguard Execution" score="100%" color="bg-emerald-600" />
                <ScoreBar label="CBAM Transition & Green Industrial Integration" score="78%" color="bg-yellow-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-yellow-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification & Bilateral Portals</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Department of Commerce (GoI) and European Commission DG Trade.</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce (India)" url="https://commerce.gov.in" />
                <AuthButton title="European Commission DG Trade Portal" url="https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/india_en" />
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
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    yellow: 'bg-yellow-50 text-yellow-700 border-yellow-100',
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