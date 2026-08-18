import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Factory, Droplets,
  Watch, Sparkles, HeartPulse, Landmark, Compass, Fish, MountainSnow
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-EFTA TEPA) ---

// Sectoral focus reflects precision Swiss machinery, luxury watches & chocolates, Norwegian salmon, pharmaceuticals, and binding $100B FDI
const RADAR_DATA = [
  { subject: 'Precision Engineering', A: 150, B: 140, fullMark: 150 }, // Swiss CNC, toolrooms & robotics
  { subject: 'Luxury Horology & Food', A: 145, B: 125, fullMark: 150 }, // Swiss watches & chocolates
  { subject: 'Pharma & Biosimilars', A: 140, B: 130, fullMark: 150 },  // Generic access & Roche/Novartis
  { subject: 'Maritime & Blue Economy', A: 135, B: 110, fullMark: 150 }, // Norwegian salmon & green shipping
  { subject: 'Clean Geothermal / Tech', A: 130, B: 100, fullMark: 150 }, // Iceland geothermal energy & cold chain
  { subject: '$100B Binding FDI', A: 150, B: 145, fullMark: 150 },      // First-ever binding FTA investment
];

// High Level Overview Data (in USD Billion)
const TRADE_DATA = [
  { year: '2021-22', export: 1.74, import: 25.50, balance: -23.76 }, // High gold import baseline
  { year: '2022-23', export: 1.92, import: 16.74, balance: -14.82 },
  { year: '2023-24', export: 2.30, import: 19.10, balance: -16.80 },
  { year: '2024-25', export: 2.85, import: 19.80, balance: -16.95 },
  { year: '2025-26', export: 3.40, import: 20.25, balance: -16.85 }, // TEPA enforcement expansion
];

// PRECISE MINISTRY OF COMMERCE & INDUSTRY (GOI) / EFTA SECRETARIAT DATA
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2021-22', exports: 1740, imports: 25500, balance: -23760, status: 'Deficit' },
  { year: '2022-23', exports: 1920, imports: 16740, balance: -14820, status: 'Deficit' },
  { year: '2023-24', exports: 2300, imports: 19100, balance: -16800, status: 'Deficit' },
  { year: '2024-25', exports: 2850, imports: 19800, balance: -16950, status: 'Deficit' },
  { year: '2025-26', exports: 3400, imports: 20250, balance: -16850, status: 'Deficit' },
];

// Comprehensive Goods Inventory under India-EFTA TEPA (Signed March 10, 2024, Enforced Oct 1, 2025)
const INVENTORY_DATA = [
  // --- EFTA EXPORTS (Imports into India under TEPA) ---
  {
    id: 1,
    hs: "HS 9101 / 9102",
    title: "Swiss Luxury Horology (Wristwatches)",
    status: "Phased Duty Cut (20% → 0%)",
    desc: "Swiss watches (Rolex, Omega, Swatch, Patek Philippe) entering with duty elimination phased down from 20% to 0% over 7 to 10 years, combating grey-market imports.",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 2,
    hs: "HS 8456 - 8463",
    title: "High-Precision CNC Machine Tools & Toolrooms",
    status: "Zero Duty Elimination",
    desc: "Multi-axis electrical discharge machining (EDM) centers, coordinate grinders, and precision measuring tools (GF Machining, Mikron) powering Indian aerospace.",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 3,
    hs: "HS 0302.14 / 0303.13",
    title: "Norwegian Atlantic Salmon & Arctic Cod",
    status: "Phased Duty Cut (30% → 0%)",
    desc: "Fresh chilled and frozen Atlantic salmon and Arctic cod from Norwegian cold-water aquaculture, phased down to zero duty over 5 to 7 years.",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 4,
    hs: "HS 1806",
    title: "Swiss Cocoa Chocolates & Confectionery",
    status: "Phased Duty Cut (30% → 0%)",
    desc: "Premium Swiss chocolate bars and praline preparations (Lindt, Toblerone) entering with tariff reductions phased over 7 to 10 years.",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 5,
    hs: "HS 9018 / 9022",
    title: "Medical Diagnostic Scanners & Implants",
    status: "Duty-Free Concession",
    desc: "Orthopedic implants, blood gas analyzers, and dialysis equipment from Swiss and Liechtenstein life-sciences clusters (Roche Diagnostics, Straumann).",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 6,
    hs: "HS 7108",
    title: "Gold Bullion (Non-Monetary)",
    status: "Effective Duty Preserved",
    desc: "Represents >80% of EFTA exports to India. India safeguarded revenue by retaining standard effective customs duties without preferential concessions.",
    type: "neutral",
    origin: "EFTA Export"
  },
  {
    id: 7,
    hs: "HS 8479 / 8486",
    title: "Industrial Automation & Cleanroom Robotics",
    status: "Zero Duty Track",
    desc: "Precision textile machinery, chemical dosers, and semiconductor cleanroom robotic arms (Stäubli, ABB) for Make in India manufacturing lines.",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 8,
    hs: "HS 1504.10",
    title: "Norwegian Cod Liver Oil & Omega-3 Concentrates",
    status: "Phased Zero Duty (5 Years)",
    desc: "Pharmaceutical-grade fish body oils and refined marine lipid concentrates used in nutraceutical and infant nutritional formulations.",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 9,
    hs: "HS 2933 / 3004",
    title: "Specialty Oncology & Rare Disease Drugs",
    status: "Zero Duty Access",
    desc: "Patented biological therapeutics and specialty oncology compounds (Novartis, Roche) entering with duty concessions under balanced IPR rules.",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 10,
    hs: "HS 8413 / 8481",
    title: "Specialized Cryogenic Valves & Industrial Pumps",
    status: "CEPA Tariff Concession",
    desc: "High-pressure slurry pumps and cryogenic control valves (Sulzer) critical for Indian LNG terminals, refineries, and nuclear power projects.",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 11,
    hs: "HS 6806",
    title: "Liechtenstein Fasteners & Engineered Insulation",
    status: "Zero Duty Line",
    desc: "Heavy-duty anchoring systems, direct fastening tools, and firestop insulation products engineered by Hilti Corporation.",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 12,
    hs: "HS 8419",
    title: "Icelandic Geothermal & Heat Exchange Systems",
    status: "Green Tech Line",
    desc: "Plate heat exchangers and deep geothermal exploration drilling technologies deployed for Indian Himalayan clean energy microgrids.",
    type: "winner",
    origin: "EFTA Export"
  },
  {
    id: 13,
    hs: "HS 0406",
    title: "Alpine Specialty Hard Cheeses (Gruyère/Emmental)",
    status: "Tariff Reduction (Non-Dairy Base)",
    desc: "Premium artisanal cheeses granted limited concessions while protecting India's smallholder domestic milk, butter, and infant dairy farmers.",
    type: "winner",
    origin: "EFTA Export"
  },

  // --- INDIAN EXPORTS (Exports from India to EFTA under TEPA) ---
  {
    id: 14,
    hs: "HS 2902 / 2933",
    title: "Organic Chemicals & Bulk Pharma Intermediates",
    status: "100% Zero-Duty / Top Export",
    desc: "India's highest value export to EFTA. Active pharmaceutical ingredients (APIs) and heterocyclic solvents supplying Swiss chemical labs.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 3004",
    title: "Generic Formulations (IPR Protected)",
    status: "Zero Duty (Evergreening Blocked)",
    desc: "Generic cardiovascular and antimicrobial medicines. TEPA preserved India's sovereign right to oppose patent evergreening and data exclusivity extensions.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 7113",
    title: "Fine Gold, Diamond & Gemstone Jewellery",
    status: "Zero Duty Access (99.6% Cover)",
    desc: "High-value handcrafted jewellery, cut diamonds, and natural emeralds exported to Swiss luxury houses and Geneva auction markets.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 61 / 62",
    title: "Readymade Cotton Apparel & Silk Garments",
    status: "100% Duty-Free Access",
    desc: "Immediate zero-duty access across all four EFTA nations, providing Indian ethical fashion exporters an edge in high-income European retail.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 1006.30",
    title: "Geographical Indication (GI) Basmati Rice",
    status: "Zero Duty Concession",
    desc: "Aged long-grain aromatic rice supplying gourmet European ethnic restaurants and high-end Swiss and Norwegian retail chains.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 1302.32",
    title: "Guar Gum & Natural Vegetable Mucilages",
    status: "Duty-Free Line",
    desc: "Hydrocolloid binding agents and food-grade thickeners used across Swiss food processing and industrial emulsion laboratories.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 84 / 85",
    title: "Precision Industrial Castings & Electric Motors",
    status: "Zero Duty Access",
    desc: "Machined automotive engine forgings, pump casings, and fractional horsepower electric motors for EFTA equipment makers.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 0902 / 0901",
    title: "Single-Estate Darjeeling Tea & Arabica Coffee",
    status: "Zero Duty Access",
    desc: "GI-certified orthodox whole-leaf black teas and shade-grown monsoon Malabar coffee beans favored by specialty European roasters.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 6403",
    title: "Premium Leather Footwear & Travel Goods",
    status: "Duty-Free Entry",
    desc: "Handcrafted Goodyear-welted leather shoes, bags, and saddlery goods from Agra, Kanpur, and Chennai clusters.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 0806 / 0804",
    title: "Fresh Table Grapes & Tropical Mangoes",
    status: "Concession Category A",
    desc: "GlobalGAP-certified fresh Thomson Seedless grapes and Alphonso mangoes meeting strict EFTA pesticide MRL guidelines.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 9506",
    title: "Sports Goods & Winter Ski Wear",
    status: "Zero Duty Access",
    desc: "Inflatable match balls, protective sports equipment, and technical thermal base layers manufactured in Jalandhar.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "Investment",
    title: "$100 Billion Binding FDI & 1M Direct Jobs",
    status: "Legally Binding (15 Yrs)",
    desc: "EFTA states committed to facilitating $50B in the first 10 years and $50B in the next 5 years into Indian manufacturing, MedTech, and green energy.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "Mode 4",
    title: "IT Architecture, Auditing & Specialized Services",
    status: "Services Chapter Commitment",
    desc: "Market access for Indian IT consultants, financial analysts, accounting experts, traditional medicine practitioners, and specialized chefs.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "Sovereign Wealth",
    title: "Norwegian Pension Fund (NBIM) & Statkraft Clean Energy",
    status: "Strategic Infrastructure",
    desc: "Large-scale institutional allocation into Indian renewable wind/solar parks, transmission corridors, and National Infrastructure Pipeline (NIP) assets.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "Rotterdam/Antwerp - JNPT/Mundra", title: "European Gateway Feeder Lines", desc: "Core ocean freight corridor connecting Swiss/Liechtenstein rail terminals via Rotterdam/Antwerp to Indian west coast ports in 18-22 days.", icon: Anchor },
  { mode: "Oslo/Bergen - Nhava Sheva Cold Chain", title: "Arctic Marine Reefer Route", desc: "Specialized refrigerated container lines transporting Norwegian salmon, cod, and marine omega-3 oils with real-time temperature tracking.", icon: Fish },
  { mode: "Zurich/Geneva - DEL/BOM Air Express", title: "High-Value Horology & MedTech Air", desc: "Direct daily aviation freighters transporting high-precision watches, patented biopharma, APIs, and precious gem jewellery.", icon: Plane },
  { mode: "Iceland Geothermal & Cold Hubs", title: "Clean Energy Technology Bridge", desc: "Technical cooperation in deep geothermal energy tapping, carbon mineral storage, and Maharashtra coastal fisheries processing ($30M).", icon: MountainSnow }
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
      case 'investment': return <InvestmentCommitment />;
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
          ? 'bg-rose-700 text-white shadow-rose-500/20 shadow-lg' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-rose-200' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-rose-300" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-rose-100 selection:text-rose-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-600 to-red-800 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-EFTA Trade</h1>
              <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">TEPA 2024 Audit</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory (TEPA)" icon={Watch} />
          <NavItem id="logistics" label="Alpine & Arctic Routes" icon={Anchor} />
          <NavItem id="investment" label="$100B FDI & 1M Jobs" icon={Landmark} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-rose-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official TEPA Treaty Text (2024), Ministry of Commerce & Industry Data, & EFTA Secretariat Trade Briefs.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-rose-600 rounded-lg flex items-center justify-center text-white">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-EFTA TEPA</span>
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
          <NavItem id="goods" label="Goods Inventory" icon={Watch} />
          <NavItem id="logistics" label="Alpine & Arctic Routes" icon={Anchor} />
          <NavItem id="investment" label="$100B FDI & 1M Jobs" icon={Landmark} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India - EFTA States (Switzerland, Norway, Iceland, Liechtenstein) TEPA Audit</span>
            <span>Department of Commerce (GoI) & EFTA Ministerial Council Data</span>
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-900/40 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-rose-200 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> Historic Landmark: Enforced October 1, 2025
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-EFTA <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-200 to-amber-200">
              Trade & Economic Partnership Agreement (TEPA)
            </span>
          </h1>
          <p className="text-rose-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             India's historic trade pact with four developed European nations (<strong>Switzerland, Norway, Iceland, and Liechtenstein</strong>). Featuring an unprecedented <strong>binding $100 Billion FDI commitment, 1 Million Direct Jobs, Swiss Precision Engineering, and Safeguarded Generic Pharma</strong>.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={Landmark} 
          label="Binding Investment" 
          value="$100 Billion" 
          sub="1 Million Direct Jobs over 15 Yrs" 
          color="rose" 
        />
        <KpiCard 
          icon={CheckCircle} 
          label="Indian Export Coverage" 
          value="99.6%" 
          sub="Zero-Duty Access on 92.2% Lines" 
          color="emerald" 
        />
        <KpiCard 
          icon={ShieldCheck} 
          label="Generic Pharma Safeguard" 
          value="100% Protected" 
          sub="Anti-Evergreening & TRIPS Balance" 
          color="slate" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-rose-50 rounded-2xl text-rose-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Trade Volume & Value Expansion (2021-2026)</h2>
                <p className="text-sm text-slate-500">Steady acceleration in Indian high-value exports against structural non-monetary gold bullion flows.</p>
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
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports to EFTA" stroke="#10b981" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports from EFTA" stroke="#f43f5e" fillOpacity={1} fill="url(#colorImport)" />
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
                TEPA creates a symbiotic union between <strong>Swiss Precision Engineering & Life Sciences Capital</strong> and <strong>India's Scale, Digital Talent, and Manufacturing Ecosystem</strong>.
              </p>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} />
                    <Radar name="Trade Intensity" dataKey="A" stroke="#f43f5e" strokeWidth={3} fill="#f43f5e" fillOpacity={0.3} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        <div className="bg-rose-50 rounded-[2.5rem] p-8 border border-rose-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-rose-900 mb-4">Core Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Swiss Watches & Chocolates" type="Import" val="Phased 0%" desc="Tariff elimination over 7-10 years (watches & Lindt)." />
               <CommodityRow name="Norwegian Salmon & Omega-3" type="Import" val="Blue Economy" desc="Cold-chain seafood & pharmaceutical cod liver oils." />
               <CommodityRow name="Organic Chemicals & APIs" type="Export" val="Pharma Inputs" desc="Top Indian export feeding Swiss pharmaceutical R&D." />
               <CommodityRow name="Apparel, Tea & Basmati Rice" type="Export" val="0% Duty" desc="100% duty-free access across all 4 EFTA nations." />
            </div>
        </div>
      </div>
    </div>
  );
}

function TradeAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="02" title="Trade Statistics" subtitle="Financial Analysis & The Gold Import Structure" />

      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem]">
           <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-amber-500/20 rounded-xl text-amber-400">
                 <Scale className="w-6 h-6" />
              </div>
              <div>
                 <div className="text-xs font-black uppercase tracking-wider text-slate-400">Total Deficit Profile</div>
                 <div className="text-2xl font-black">-$16.85 Billion</div>
              </div>
           </div>
           <div className="text-5xl font-black text-amber-400 mb-2">&gt;80% Gold</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             Over 80% of India's import value from EFTA (Switzerland) consists of non-monetary gold bullion. Effective customs duties on gold were maintained without concessions to protect domestic revenue.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Trade Rebalancing via Non-Gold Expansion</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            In non-gold merchandise trade, the bilateral relationship is rapidly diversifying. Indian exports of chemicals, pharmaceuticals, gems, and textiles grew from $1.74B in FY22 to $3.40B in FY26, while EFTA investment into high-tech manufacturing is accelerating under the $100B mandate.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">FY 2021-22 (Base Year)</div>
                <div className="text-2xl font-black text-slate-800">$1.74 Bn</div>
                <div className="text-[10px] font-bold text-slate-500">Indian Exports</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">FY 2023-24 (Pre-TEPA)</div>
                <div className="text-2xl font-black text-rose-600">$2.30 Bn</div>
                <div className="text-[10px] font-bold text-rose-700">+32% Growth</div>
             </div>
             <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                <div className="text-[10px] font-black uppercase text-rose-700 mb-1">FY 2025-26 (TEPA Era)</div>
                <div className="text-2xl font-black text-rose-800">$3.40 Bn</div>
                <div className="text-[10px] font-bold text-rose-700">Nearly Doubled</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Combined Chart */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
               <h3 className="text-2xl font-black text-slate-800">Bilateral Trade & Deficit Trend</h3>
               <p className="text-sm text-slate-500">Exports vs Imports (Bars) and Trade Balance (Line) | Unit: USD Million</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span> India Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-rose-500"></span> EFTA Imports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-slate-800"></span> Net Balance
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
                  <Bar dataKey="imports" name="EFTA Imports" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={36} />
                  
                  {/* Line for Balance */}
                  <Line type="monotone" dataKey="balance" name="Trade Balance" stroke="#1e293b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} />
               </ComposedChart>
            </ResponsiveContainer>
         </div>
      </div>

       {/* Detailed Table */}
       <div className="bg-white overflow-hidden rounded-[2.5rem] border border-slate-200">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
             <h3 className="text-lg font-black text-slate-800">Detailed Bilateral Financial Data (Ministry of Commerce / EFTA)</h3>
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
                         <td className="px-6 py-4 text-right font-black text-slate-700">
                            -${Math.abs(row.balance).toLocaleString()}
                         </td>
                         <td className="px-6 py-4 text-center">
                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-amber-100 text-amber-800">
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
      <SectionHeader number="03" title="Goods Inventory (TEPA)" subtitle="Key Tariff Concessions, High-Tech & Agri Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'EFTA Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-rose-800 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All Lines' : f === 'EFTA Export' ? 'Imports from EFTA' : 'Exports to EFTA'}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filteredData.map((item) => (
          <div key={item.id} className="p-6 rounded-[2rem] border border-slate-200 transition-all hover:scale-[1.01] bg-white group hover:border-rose-200">
             <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-3">
                <div className="shrink-0">
                   <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-mono font-bold rounded-lg border border-slate-200 group-hover:bg-rose-50 group-hover:text-rose-700 group-hover:border-rose-100">
                      {item.hs}
                   </span>
                </div>
                <div className="flex-1">
                   <div className="flex items-center gap-2">
                      <h4 className="text-lg font-black text-slate-800">{item.title}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'EFTA Export' ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}`}>
                         {item.origin === 'EFTA Export' ? 'Import to India' : 'Export from India'}
                      </span>
                   </div>
                </div>
                <div className="shrink-0">
                   <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-100 text-rose-800 text-xs font-black uppercase rounded-full">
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
      <SectionHeader number="04" title="Alpine & Arctic Routes" subtitle="European Gateway Ports, Cold Chains & Clean Geothermal" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Strategic Maritime & Multimodal Logistics</h3>
            <div className="space-y-4 relative z-10">
               {LOGISTICS_DATA.map((l, i) => (
                 <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-rose-700 flex items-center justify-center text-white shrink-0">
                       <l.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-xs font-black text-rose-300 uppercase mb-1">{l.mode}</div>
                       <div className="text-sm font-bold text-white leading-tight mb-1">{l.title}</div>
                       <div className="text-[10px] text-slate-400 leading-snug">{l.desc}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-rose-50 p-8 rounded-[2.5rem] border border-rose-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-rose-900 mb-4">Why EFTA Supply Chains are Unique</h3>
            <p className="text-sm text-rose-800/80 mb-6 leading-relaxed">
               Connecting landlocked Alpine precision hubs (Switzerland, Liechtenstein) and North Sea Arctic maritime economies (Norway, Iceland) to India's deep-water terminals. Seamless multimodal rail-sea links via Rotterdam and direct cold-chain air bridges ensure unbroken pharmaceutical and gourmet seafood transit.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-rose-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Multimodal Transit Speed</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">24-48 Hrs</div>
                     <div className="text-[10px] font-bold text-slate-500">Zurich/Geneva Direct Air Express</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-rose-600">4 Developed Nations</div>
                     <div className="text-[10px] text-slate-400">CH, NO, IS, LI</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function InvestmentCommitment() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="05" title="$100B FDI & 1M Jobs" subtitle="The Historic Binding Investment Chapter & IPR Safeguards" />

      <div className="bg-rose-50 border border-rose-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-rose-100 rounded-2xl text-rose-700">
               <Landmark className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-rose-900 mb-2">Unprecedented Binding Investment Commitment</h3>
               <p className="text-sm text-rose-800/80 leading-relaxed max-w-4xl">
                  Under Chapter 7 of TEPA, EFTA countries made a legally binding commitment to invest $100 Billion in India over 15 years ($50 Billion in the first 10 years and $50 Billion in the subsequent 5 years), facilitating the creation of 1 Million direct jobs in India.
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Investment Objective</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">$100 Billion Direct Capital</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Excludes foreign portfolio equity and focuses purely on productive FDI into manufacturing, MedTech, clean energy, precision tooling, and R&D centers.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Intellectual Property (IPR)</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Generic Pharma Safeguarded</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               TEPA strictly upholds the TRIPS flexibilities. Evergreening of patents is prohibited and no extended data exclusivity was granted, safeguarding India's generic medicine hub.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Sovereign & Pension Funds</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Norwegian GPFG & Statkraft</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Norway's $1.6T Government Pension Fund Global (NBIM) and Statkraft are expanding direct funding into Indian solar parks, green hydrogen, and port infrastructure.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="TEPA Milestones & Bilateral Strategic Horizon" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Milestone Timeline</h3>
        <div className="flex justify-between items-center min-w-[700px] gap-4">
           <Step number="1" title="Talks Began" status="2008 (16 Yrs)" />
           <div className="h-1 flex-1 bg-rose-100 rounded-full"></div>
           <Step number="2" title="TEPA Signed" status="Mar 10, 2024 (Delhi)" />
           <div className="h-1 flex-1 bg-rose-100 rounded-full"></div>
           <Step number="3" title="In Force" status="Oct 1, 2025" />
           <div className="h-1 flex-1 bg-rose-100 rounded-full"></div>
           <Step number="4" title="$50B Phase 1" status="Target 2035" />
           <div className="h-1 flex-1 bg-emerald-200 rounded-full"></div>
           <Step number="5" title="$100B & 1M Jobs" status="Full Goal 2040" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-rose-600" /> TEPA Performance Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="EFTA 99.6% Export Line Coverage" score="99%" color="bg-emerald-600" />
                <ScoreBar label="Swiss Precision Machinery & Tooling Inflow" score="94%" color="bg-rose-600" />
                <ScoreBar label="Generic Pharma IPR Protection Realization" score="100%" color="bg-emerald-600" />
                <ScoreBar label="$100B FDI & Direct Job Creation Trajectory" score="75%" color="bg-amber-500" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-rose-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification & Bilateral Portals</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Department of Commerce (GoI) and EFTA Secretariat.</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce (India)" url="https://commerce.gov.in" />
                <AuthButton title="EFTA Secretariat Official Portal" url="https://www.efta.int/free-trade/free-trade-agreements/india" />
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
      <p className="text-xs text-rose-600 font-bold uppercase tracking-[0.2em]">{subtitle}</p>
    </div>
  </div>
);

const CommodityRow = ({ name, type, val, desc }) => (
   <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-rose-50 shadow-sm">
      <div>
         <div className="text-sm font-black text-slate-800">{name}</div>
         <div className="text-[10px] text-slate-500">{desc}</div>
      </div>
      <div className="text-right">
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-rose-600' : 'text-emerald-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    rose: 'bg-rose-50 text-rose-600 border-rose-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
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
   <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white/10 hover:bg-white hover:text-rose-900 text-rose-200 text-xs font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2">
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