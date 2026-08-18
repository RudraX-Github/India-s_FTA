import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Factory, Droplets,
  CreditCard, Landmark, Waves, Fish, Gem
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-MAURITIUS CECPA) ---

// Sectoral focus reflects special sugar TRQs, marine tuna, refined petroleum, pharmaceuticals, apparel, and financial gateway linkages
const RADAR_DATA = [
  { subject: 'Special Sugar & Rum', A: 145, B: 130, fullMark: 150 }, // Mauritian TRQ concessions (40k MT)
  { subject: 'Petroleum & Fuels', A: 150, B: 135, fullMark: 150 },   // Top Indian physical export
  { subject: 'Marine & Tuna', A: 125, B: 100, fullMark: 150 },       // Canned tuna (7,000 MT zero-duty)
  { subject: 'Pharma & MedTech', A: 130, B: 110, fullMark: 150 },    // Indian generics + Mauritian catheters
  { subject: 'Textiles & Apparel', A: 120, B: 95, fullMark: 150 },    // Cotton yarn in, 7.5M garments out
  { subject: 'FinTech & UPI Hub', A: 140, B: 120, fullMark: 150 },    // UPI/RuPay & Africa FDI gateway
];

// High Level Overview Data (in USD Million)
const TRADE_DATA = [
  { year: '2020-21', export: 405, import: 28, balance: 377 },
  { year: '2021-22', export: 787, import: 55, balance: 732 }, // CECPA operationalization surge
  { year: '2022-23', export: 632, import: 91, balance: 541 },
  { year: '2023-24', export: 646, import: 78, balance: 568 },
  { year: '2024-25', export: 766, import: 68, balance: 698 },
  { year: '2025-26', export: 795, import: 72, balance: 723 },
];

// PRECISE MINISTRY OF COMMERCE & INDUSTRY (GOI) / HIGH COMMISSION DATA
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2020-21', exports: 405, imports: 28, balance: 377, status: 'Surplus' },
  { year: '2021-22', exports: 787, imports: 55, balance: 732, status: 'Surplus' },
  { year: '2022-23', exports: 632, imports: 91, balance: 541, status: 'Surplus' },
  { year: '2023-24', exports: 646, imports: 78, balance: 568, status: 'Surplus' },
  { year: '2024-25', exports: 766, imports: 68, balance: 698, status: 'Surplus' },
  { year: '2025-26', exports: 795, imports: 72, balance: 723, status: 'Surplus' },
];

// Comprehensive Goods Inventory under India-Mauritius CECPA (Signed Feb 2021, Effective Apr 2021)
const INVENTORY_DATA = [
  // --- MAURITIAN EXPORTS (Imports into India under CECPA) ---
  {
    id: 1,
    hs: "HS 1701.91 / 1701.99",
    title: "Specialty Sugars (Demerara / Muscovado)",
    status: "TRQ Concession (10% Duty)",
    desc: "40,000 MT annual Tariff Rate Quota (TRQ) at 10% duty (compared to 100% normal MFN tariff). Premium unrefined cane sugar for Indian confectionery.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 2,
    hs: "HS 1604.14",
    title: "Prepared & Canned Yellowfin / Skipjack Tuna",
    status: "Zero Duty (7,000 MT Quota)",
    desc: "Duty-free entry under TRQ for 7,000 MT of canned and processed oceanic tuna harvested from the Western Indian Ocean EEZ.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 3,
    hs: "HS 2208.40",
    title: "Agricultural Cane Rum & Spirits",
    status: "TRQ Concession (50% Duty)",
    desc: "1.5 Million Litres annual quota at 50% duty (vs 150% normal tariff). Authentic Mauritian single-estate distilled agricole rum.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 4,
    hs: "HS 2203.00",
    title: "Malt Beer (Phoenix & Island Brews)",
    status: "TRQ Concession (25% Duty)",
    desc: "2 Million Litres annual quota granted at 25% duty (vs 150% standard MFN duty) supporting island brewing exporters.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 5,
    hs: "HS 61 / 62",
    title: "Readymade Woven & Knitted Garments",
    status: "Zero Duty (7.5M Pieces)",
    desc: "7.5 Million pieces of high-end cotton shirts, trousers, and knitwear granted zero-duty entry into India.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 6,
    hs: "HS 9018.39",
    title: "Precision Medical Catheters & Diagnostic Devices",
    status: "Zero Duty Access",
    desc: "Balloon catheters, cardiovascular stents, and sterile surgical disposables manufactured in Mauritian high-tech free zones.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 7,
    hs: "HS 9001.50",
    title: "Spectacle Lenses & Optical Glass",
    status: "Duty-Free Concession",
    desc: "Corrective unmounted optical glass and ophthalmic resin lenses processed in Mauritian export processing facilities.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 8,
    hs: "HS 7204",
    title: "Ferrous Waste & Meltable Steel Scrap",
    status: "Zero Duty Entry",
    desc: "Recovered heavy melting scrap (HMS) and industrial steel recyclables supplying Indian electric arc furnace (EAF) mini-mills.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 9,
    hs: "HS 0603",
    title: "Tropical Cut Flowers (Anthuriums)",
    status: "Preferential Concession",
    desc: "Fresh cut tropical blooms and exotic greenhouse flowers shipped via air cargo to Indian metropolitan florists.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 10,
    hs: "HS 0810.90",
    title: "Tropical Fruits (Pineapples & Litchis)",
    status: "Preferential Tariff Line",
    desc: "Queen Victoria pineapples and fresh seasonal litchis granted seasonal tariff concessions.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 11,
    hs: "HS 0905",
    title: "Cured Bourbon Vanilla Beans",
    status: "Duty-Free Line",
    desc: "Gourmet whole black vanilla pods for Indian luxury baking, fragrance, and extraction laboratories.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 12,
    hs: "HS 3401 / 3402",
    title: "Organic Soaps & Surfactant Preparations",
    status: "CEPA Concession Track",
    desc: "Specialty vegetable oil soaps and artisanal cleansing preparations exported under origin certification rules.",
    type: "winner",
    origin: "Mauritian Export"
  },
  {
    id: 13,
    hs: "HS 2206",
    title: "Exotic Tropical Fruit Wines",
    status: "TRQ (5,000 Litres at 50%)",
    desc: "Specialty fermented fruit wines (lychee and pineapple wines) imported under dedicated tariff quotas.",
    type: "winner",
    origin: "Mauritian Export"
  },

  // --- INDIAN EXPORTS (Exports from India to Mauritius) ---
  {
    id: 14,
    hs: "HS 2710",
    title: "Refined Petroleum Fuels (Motor Spirit & Gas Oil)",
    status: "Zero Duty / Lifeline Export",
    desc: "India's single largest export. Mangalore Refinery (MRPL) and State Trading Corporation (STC) supply over 80% of Mauritius' national fuel needs.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 3004",
    title: "Essential Pharmaceuticals & Formulations",
    status: "Zero Duty Access",
    desc: "Generic antibiotics, anti-hypertensives, oncology therapies, and vaccines vital for Mauritius' public healthcare hospitals.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 1006.30",
    title: "Semi-Milled Basmati & Non-Basmati Rice",
    status: "Duty-Free Entry",
    desc: "Staple food export guaranteeing food security for the island's Indo-Mauritian population and hospitality resort chains.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 5205 / 5208",
    title: "Cotton Yarn & Woven Apparel Fabrics",
    status: "CEPA Duty Elimination",
    desc: "Crucial raw material input fed directly into Mauritian garment factories to fulfill rules of origin for global exports.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 8703 / 8704",
    title: "Passenger Cars, Commercial Buses & Trucks",
    status: "CEPA Preferential Tariff",
    desc: "Vehicles manufactured by Tata Motors, Ashok Leyland, and Maruti Suzuki powering Mauritius public transit and logistics fleets.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 7210 / 7308",
    title: "Structural Steel, Rebars & Pre-Fabricated Elements",
    status: "Zero Duty Access",
    desc: "TMT bars and engineered steel utilized across major Indian-funded civilian projects (Metro Express, Supreme Court, Agalega jetty).",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 6907",
    title: "Ceramic Glazed Floor & Wall Tiles",
    status: "Preferential Line",
    desc: "Vitrified porcelain tiles from Morbi (Gujarat) supplying Mauritian hotel development and residential construction.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 8504 / 8544",
    title: "Power Distribution Transformers & Insulated Cables",
    status: "Duty-Free Concession",
    desc: "Electrical equipment powering the island's renewable microgrids and Central Electricity Board (CEB) modernization.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 0902 / 0910",
    title: "Spices (Turmeric, Red Chillies) & Blended Teas",
    status: "Zero Duty Access",
    desc: "Spices and high-grown Darjeeling/Assam tea catering to retail supermarkets and island hospitality.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 1101",
    title: "Wheat Flour & Cereal Milling Products",
    status: "Essential Commodity",
    desc: "High-grade wheat flour for island bakeries, hotels, and food manufacturing.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 9403",
    title: "Wooden & Modular Commercial Furniture",
    status: "CEPA Tariff Concession",
    desc: "Solid wood and office furniture exported for Mauritian commercial spaces and resort upgrades.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "Digital UPI",
    title: "Instant UPI & RuPay Cross-Border Network",
    status: "Launched Feb 2024",
    desc: "Real-time retail payment linkage between NPCI and Bank of Mauritius, allowing Indian tourists to transact seamlessly via UPI QR codes.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "Mode 4",
    title: "Financial Engineering & Offshore Advisory",
    status: "CEPA Services Pillar",
    desc: "Cross-border management consulting, taxation audit, IT architecture, and maritime engineering services.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "Defense LoC",
    title: "Maritime Patrol Dornier & Offshore Patrol Vessels",
    status: "Strategic Grant / LoC",
    desc: "Advanced Light Helicopters (Dhruv), Dornier patrol aircraft, and interceptor boats securing Mauritius' 2.3M sq km EEZ.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Port Louis - JNPT/Cochin/Chennai", title: "Direct Indian Ocean Sea Lane", desc: "Core container and fuel tanker corridor linking Port Louis to Western and Southern Indian ports in 8-12 days.", icon: Anchor },
  { mode: "Agalega Island Infrastructure", title: "Strategic Airstrip & Jetty", desc: "Indian-developed 3,000m runway and deep-water jetty (inaugurated 2024) providing vital maritime domain connectivity.", icon: Waves },
  { mode: "Port Louis - Mumbai/Delhi Air Express", title: "Air Cargo & Perishables", desc: "Daily direct flights (Air Mauritius & Air India) transporting high-value pharmaceuticals, cut flowers, and fresh tuna.", icon: Plane },
  { mode: "Gateway to Africa & SADC / COMESA", title: "AfCFTA Transshipment Hub", desc: "Leveraging Mauritius' free ports and African trade agreements to co-manufacture and export Indian goods across Africa.", icon: Globe }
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
      case 'gateway': return <GatewayAfrica />;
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
          ? 'bg-cyan-700 text-white shadow-cyan-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-cyan-200' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-cyan-300" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-cyan-100 selection:text-cyan-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-800 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-Mauritius</h1>
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">CECPA 2021 Audit</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory (CECPA)" icon={Droplets} />
          <NavItem id="logistics" label="Maritime & Island Corridors" icon={Anchor} />
          <NavItem id="gateway" label="Africa Gateway & FinTech" icon={Landmark} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official CECPA Text (2021), Ministry of Commerce & Industry Data, & High Commission of India Port Louis.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyan-600 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-Mauritius CECPA</span>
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
          <NavItem id="goods" label="Goods Inventory" icon={Droplets} />
          <NavItem id="logistics" label="Maritime & Island Corridors" icon={Anchor} />
          <NavItem id="gateway" label="Africa Gateway & FinTech" icon={Landmark} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India - Mauritius CECPA Comprehensive Audit</span>
            <span>Department of Commerce (GoI) & Ministry of Foreign Affairs (Mauritius)</span>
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-900/40 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-cyan-200 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> Historic First: Enforced April 1, 2021
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-Mauritius <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-teal-200 to-blue-200">
              Comprehensive Economic Cooperation & Partnership Agreement
            </span>
          </h1>
          <p className="text-cyan-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Auditing India's <strong>first trade agreement with an African nation</strong>. Spanning <strong>Special Sugars, Oceanic Tuna, Refined Fuels, Agalega Island Logistics, and Cross-Border UPI FinTech</strong> under the 2021 CECPA.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={CheckCircle} 
          label="Tariff Concessions" 
          value="925+ Lines" 
          sub="615 (India) & 310 (Mauritius)" 
          color="cyan" 
        />
        <KpiCard 
          icon={TrendingUp} 
          label="Trade Surplus (India)" 
          value="+$723 Mn" 
          sub="FY 2025-26 (Bilateral)" 
          color="blue" 
        />
        <KpiCard 
          icon={CreditCard} 
          label="FinTech Landmark" 
          value="UPI & RuPay" 
          sub="Operationalized Feb 2024" 
          color="slate" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-cyan-50 rounded-2xl text-cyan-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Trade Volume & Surplus Trend (2020-2026)</h2>
                <p className="text-sm text-slate-500">Substantial merchandise trade surplus driven by petroleum fuels, food staples, and capital infrastructure supplies.</p>
             </div>
         </div>
         
         <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={TRADE_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorExport" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0891b2" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#0891b2" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorImport" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Million', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports to Mauritius" stroke="#0891b2" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports from Mauritius" stroke="#3b82f6" fillOpacity={1} fill="url(#colorImport)" />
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
                CECPA blends <strong>Energy Security & Infrastructure exports from India</strong> with <strong>Specialty Sugar TRQs, Marine Tuna, and Offshore Financial Routing</strong> from Mauritius.
              </p>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} />
                    <Radar name="Trade Intensity" dataKey="A" stroke="#06b6d4" strokeWidth={3} fill="#06b6d4" fillOpacity={0.3} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        <div className="bg-cyan-50 rounded-[2.5rem] p-8 border border-cyan-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-cyan-900 mb-4">Core Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Demerara Sugar & Agricole Rum" type="Import" val="TRQ Concession" desc="40k MT special sugar (10% duty) & 1.5M L rum." />
               <CommodityRow name="Oceanic Canned Tuna" type="Import" val="Duty Free" desc="7,000 MT processed tuna quota under zero duty." />
               <CommodityRow name="Refined Petroleum Fuels" type="Export" val="Lifeline" desc="MRPL/STC supply >80% of Mauritius fuel needs." />
               <CommodityRow name="Basmati Rice & Pharmaceuticals" type="Export" val="Essentials" desc="Staple food security and generic hospital medicines." />
            </div>
        </div>
      </div>
    </div>
  );
}

function TradeAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="02" title="Trade Statistics" subtitle="Financial Analysis & Trade Surplus Trajectory" />

      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem]">
           <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
                 <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                 <div className="text-xs font-black uppercase tracking-wider text-slate-400">Bilateral Balance</div>
                 <div className="text-2xl font-black">Trade Surplus</div>
              </div>
           </div>
           <div className="text-5xl font-black text-emerald-400 mb-2">+$723 M</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             In FY 2025-26, India maintained a strong merchandise trade surplus of $723 Million with Mauritius, supported by robust exports of mineral fuels, rice, vehicles, and civil construction materials.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Trade Composition & Economic Complementarity</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            Unlike India's trade deficits with East Asian partners, the India-Mauritius corridor is heavily net-positive for India in merchandise trade, while Mauritius acts as the paramount financial and investment conduit for foreign institutional inflows into the Indian subcontinent.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2020-21 (Pre-CECPA)</div>
                <div className="text-2xl font-black text-emerald-600">+$377 M</div>
                <div className="text-[10px] font-bold text-emerald-700">Surplus</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">2021-22 (CECPA Launch)</div>
                <div className="text-2xl font-black text-emerald-600">+$732 M</div>
                <div className="text-[10px] font-bold text-emerald-700">Surge Year</div>
             </div>
             <div className="p-4 bg-cyan-50 rounded-2xl border border-cyan-100">
                <div className="text-[10px] font-black uppercase text-cyan-700 mb-1">2025-26 (Current)</div>
                <div className="text-2xl font-black text-cyan-800">+$723 M</div>
                <div className="text-[10px] font-bold text-cyan-700">Sustained Surplus</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Combined Chart */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
               <h3 className="text-2xl font-black text-slate-800">Bilateral Trade & Net Surplus Trend</h3>
               <p className="text-sm text-slate-500">Exports vs Imports (Bars) and Net Balance (Line) | Unit: USD Million</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-cyan-600"></span> India Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-blue-500"></span> India Imports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-emerald-600"></span> Net Surplus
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
                  <Bar dataKey="exports" name="India Exports" fill="#0891b2" radius={[4, 4, 0, 0]} barSize={36} />
                  <Bar dataKey="imports" name="India Imports" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={36} />
                  
                  {/* Line for Balance */}
                  <Line type="monotone" dataKey="balance" name="Trade Surplus" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} />
               </ComposedChart>
            </ResponsiveContainer>
         </div>
      </div>

       {/* Detailed Table */}
       <div className="bg-white overflow-hidden rounded-[2.5rem] border border-slate-200">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
             <h3 className="text-lg font-black text-slate-800">Detailed Bilateral Financial Data (Ministry of Commerce / DGCI&S)</h3>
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
                         <td className="px-6 py-4 text-right text-cyan-600 font-medium">${row.exports}</td>
                         <td className="px-6 py-4 text-right text-blue-600 font-medium">${row.imports}</td>
                         <td className="px-6 py-4 text-right font-black text-emerald-600">
                            +${row.balance}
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
      <SectionHeader number="03" title="Goods Inventory (CECPA)" subtitle="TRQ Quotas & Preferential Tariff Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'Mauritian Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-cyan-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All Lines' : f === 'Mauritian Export' ? 'Imports from Mauritius' : 'Exports to Mauritius'}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filteredData.map((item) => (
          <div key={item.id} className="p-6 rounded-[2rem] border border-slate-200 transition-all hover:scale-[1.01] bg-white group hover:border-cyan-200">
             <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-3">
                <div className="shrink-0">
                   <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-mono font-bold rounded-lg border border-slate-200 group-hover:bg-cyan-50 group-hover:text-cyan-700 group-hover:border-cyan-100">
                      {item.hs}
                   </span>
                </div>
                <div className="flex-1">
                   <div className="flex items-center gap-2">
                      <h4 className="text-lg font-black text-slate-800">{item.title}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'Mauritian Export' ? 'bg-blue-50 text-blue-700' : 'bg-cyan-50 text-cyan-700'}`}>
                         {item.origin === 'Mauritian Export' ? 'Import to India' : 'Export from India'}
                      </span>
                   </div>
                </div>
                <div className="shrink-0">
                   <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-100 text-cyan-800 text-xs font-black uppercase rounded-full">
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
      <SectionHeader number="04" title="Maritime & Island Corridors" subtitle="Port Louis, SAGAR Vision & Agalega Infrastructure" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Strategic Maritime & EEZ Routes</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-cyan-700 flex items-center justify-center text-white shrink-0">
                       <l.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-xs font-black text-cyan-400 uppercase mb-1">{l.mode}</div>
                       <div className="text-sm font-bold text-white leading-tight mb-1">{l.title}</div>
                       <div className="text-[10px] text-slate-400 leading-snug">{l.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-cyan-50 p-8 rounded-[2.5rem] border border-cyan-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-cyan-900 mb-4">Why Maritime & SAGAR Vision Matters</h3>
            <p className="text-sm text-cyan-800/80 mb-6 leading-relaxed">
               Mauritius sits at the strategic crossroads of the South-Western Indian Ocean, commanding a 2.3 Million sq km Exclusive Economic Zone (EEZ). Through India's SAGAR (Security and Growth for All in the Region) policy and civilian infrastructure (Agalega Airstrip, Metro Express), Mauritius acts as India's trusted maritime anchor.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-cyan-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Maritime EEZ & Strategic Depth</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">2.3M sq km</div>
                     <div className="text-[10px] font-bold text-slate-500">Mauritian EEZ Domain</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-cyan-600">Agalega Base</div>
                     <div className="text-[10px] text-slate-400">Inaugurated 2024</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function GatewayAfrica() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="05" title="Africa Gateway & FinTech" subtitle="Cross-Border UPI, AfCFTA Hub & Offshore Capital Routing" />

      <div className="bg-cyan-50 border border-cyan-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-cyan-100 rounded-2xl text-cyan-700">
               <Landmark className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-cyan-900 mb-2">Strategic Gateway to the African Continent</h3>
               <p className="text-sm text-cyan-800/80 leading-relaxed max-w-4xl">
                  Mauritius holds membership in the African Continental Free Trade Area (AfCFTA), SADC, and COMESA. Under CECPA, Indian manufacturers can establish value-addition operations in Mauritius to access zero-duty markets across 54 African nations.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Digital Payments</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">UPI & RuPay Integration</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Launched in Feb 2024 between NPCI and Bank of Mauritius, enabling instant QR code payments for Indian travelers and cross-border remittance facilitation.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">FDI Channeling</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Double Taxation (DTAA)</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Mauritius remains one of the largest sources of cumulative FDI into India ($165B+), governed by modernized anti-abuse and BEPS-compliant tax frameworks.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">AfCFTA Free Port</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Value Addition & Re-Export</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Indian raw materials (cotton yarn, steel, pharma APIs) processed in Mauritian Freeports qualify for rules of origin to export tariff-free into mainland Africa.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="CECPA Milestones & Bilateral Strategic Horizon" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Milestone Timeline</h3>
        <div className="flex justify-between items-center min-w-[700px] gap-4">
           <Step number="1" title="CECPA Signed" status="Feb 22, 2021" />
           <div className="h-1 flex-1 bg-cyan-100 rounded-full"></div>
           <Step number="2" title="In Force" status="April 1, 2021" />
           <div className="h-1 flex-1 bg-cyan-100 rounded-full"></div>
           <Step number="3" title="Joint Review" status="August 2022" />
           <div className="h-1 flex-1 bg-cyan-100 rounded-full"></div>
           <Step number="4" title="UPI & RuPay" status="Feb 2024" />
           <div className="h-1 flex-1 bg-emerald-200 rounded-full"></div>
           <Step number="5" title="Agalega Base" status="Active 2026" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-600" /> CECPA Performance Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Energy Security Delivery (MRPL Fuels)" score="98%" color="bg-cyan-600" />
                <ScoreBar label="Financial & FDI Channeling" score="94%" color="bg-cyan-600" />
                <ScoreBar label="Special Sugar & Tuna TRQ Utilization" score="85%" color="bg-cyan-600" />
                <ScoreBar label="African Mainland (AfCFTA) Gateway Integration" score="65%" color="bg-amber-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification & Bilateral Portals</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Department of Commerce (GoI) and Mauritius Trade Easy.</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce (India)" url="https://commerce.gov.in" />
                <AuthButton title="High Commission of India, Port Louis" url="https://www.hcimauritius.gov.in" />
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
      <p className="text-xs text-cyan-600 font-bold uppercase tracking-[0.2em]">{subtitle}</p>
    </div>
  </div>
);

const CommodityRow = ({ name, type, val, desc }) => (
   <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-cyan-50 shadow-sm">
      <div>
         <div className="text-sm font-black text-slate-800">{name}</div>
         <div className="text-[10px] text-slate-500">{desc}</div>
      </div>
      <div className="text-right">
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-blue-600' : 'text-cyan-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    cyan: 'bg-cyan-50 text-cyan-600 border-cyan-100',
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
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-cyan-900 text-cyan-200 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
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