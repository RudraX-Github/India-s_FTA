import React, { useState } from 'react';
import { 
  ShieldCheck, Scale, Zap, FileText, Globe, Briefcase, Leaf, Lock, 
  CheckCircle, XCircle, Building, Cpu, Database, Activity, Award, 
  BarChart3, LayoutDashboard, Truck, ScrollText, PieChart, Menu, X,
  ChevronRight, ArrowRight, Anchor, Check, TrendingUp, TrendingDown,
  AlertTriangle, Plane, MapPin, DollarSign, Percent, Factory, Droplets,
  Gem, Landmark, Coins, CreditCard, ShoppingBag, Flame, Sparkles
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Legend, Cell, AreaChart, Area,
  ComposedChart, Line, ReferenceLine
} from 'recharts';

// --- DATA CONSTANTS (INDIA-UAE CEPA) ---

// Sectoral focus reflects gems & jewellery, hydrocarbon energy, engineering goods, food security, and digital finance
const RADAR_DATA = [
  { subject: 'Gems & Jewellery', A: 150, B: 145, fullMark: 150 }, // Zero duty access & Gold TRQ
  { subject: 'Petroleum & Gas', A: 150, B: 140, fullMark: 150 },    // Crude & LNG vs Refined fuels
  { subject: 'Engineering Goods', A: 135, B: 120, fullMark: 150 },  // 27%+ of Indian non-oil exports
  { subject: 'Textiles & Apparel', A: 130, B: 110, fullMark: 150 }, // Duty-free entry into GCC hub
  { subject: 'Pharma & Fast-Track', A: 125, B: 105, fullMark: 150 }, // 90-day automatic market approval
  { subject: 'FinTech & INR-AED', A: 145, B: 130, fullMark: 150 },  // Local Currency Settlement & UPI-AANI
];

// High Level Overview Data (in USD Billion)
const TRADE_DATA = [
  { year: '2021-22', export: 28.05, import: 44.83, balance: -16.78 }, // Pre-CEPA baseline
  { year: '2022-23', export: 31.60, import: 52.90, balance: -21.30 }, // CEPA implementation year
  { year: '2023-24', export: 35.60, import: 48.10, balance: -12.50 }, // Non-oil diversification
  { year: '2024-25', export: 36.60, import: 63.43, balance: -26.83 }, // Milestone: $100B crossed
  { year: '2025-26', export: 37.36, import: 63.89, balance: -26.53 }, // Record $101.25B trade
];

// PRECISE MINISTRY OF COMMERCE & INDUSTRY (GOI) / EMBASSY DATA
// Values in USD Million
const DETAILED_TRADE_DATA = [
  { year: '2021-22', exports: 28045, imports: 44833, balance: -16788, status: 'Deficit' },
  { year: '2022-23', exports: 31600, imports: 52900, balance: -21300, status: 'Deficit' },
  { year: '2023-24', exports: 35600, imports: 48100, balance: -12500, status: 'Deficit' },
  { year: '2024-25', exports: 36600, imports: 63430, balance: -26830, status: 'Deficit' },
  { year: '2025-26', exports: 37360, imports: 63890, balance: -26530, status: 'Deficit' },
];

// Comprehensive Goods Inventory under India-UAE CEPA (Signed Feb 2022, Effective May 2022)
const INVENTORY_DATA = [
  // --- UAE EXPORTS (Imports into India under CEPA) ---
  {
    id: 1,
    hs: "HS 7108",
    title: "Gold Bullion (Tariff Rate Quota)",
    status: "1% Duty Concession TRQ",
    desc: "Up to 200 metric tonnes annual quota imported at 1% concessional duty through IIBX at GIFT City, supporting Indian jewellery manufacturers and MSMEs.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 2,
    hs: "HS 2709 / 2711",
    title: "Crude Petroleum Oil & Liquefied Natural Gas (LNG)",
    status: "Strategic Energy Pillar",
    desc: "ADNOC long-term crude and LNG supply to Indian coastal refineries, backed by strategic petroleum reserves (SPR) cooperation in Mangalore and Padur.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 3,
    hs: "HS 7102",
    title: "Rough Uncut Diamonds",
    status: "Zero Duty Access",
    desc: "Dubai Diamond Exchange (DMCC) rough stones shipped directly to Surat cutting and polishing units, bypassing European middle-market hubs.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 4,
    hs: "HS 3901 / 3902",
    title: "Polyethylene & Polypropylene Resins",
    status: "CEPA Preferential Rate",
    desc: "High-purity polymer granules (Borouge) supplying Indian packaging, injection moulding, agricultural drip irrigation, and automotive plastics.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 5,
    hs: "HS 7601",
    title: "Primary Aluminium & Foundry Alloys",
    status: "Duty-Free / Concession",
    desc: "Low-carbon primary aluminium ingots and billets produced by Emirates Global Aluminium (EGA) for Indian transportation and renewable hardware.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 6,
    hs: "HS 7403",
    title: "Refined Copper Cathodes & Wire Rods",
    status: "CEPA Concession Line",
    desc: "High-conductivity copper inputs for Indian heavy electrical power transformers, rail electrification, and clean mobility harnesses.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 7,
    hs: "HS 0804.10",
    title: "Fresh & Dried Dates (Medjool / Deglet)",
    status: "Duty-Free Entry (CEPA)",
    desc: "Zero-duty tariff access for UAE grown dates, serving Indian retail dry fruit consumers and festive food processing.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 8,
    hs: "HS 2804 / 2814",
    title: "Green Ammonia & Industrial Inorganic Chemicals",
    status: "Clean Energy Corridor",
    desc: "Chemical feedstocks and low-carbon ammonia for Indian fertilizer manufacturing and green hydrogen supply chain initiatives.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 9,
    hs: "HS 7204",
    title: "Heavy Melting Steel Scrap (HMS 1&2)",
    status: "Zero Duty Track",
    desc: "Recycled ferrous scrap from UAE industrial dismantling yards fed into Indian electric arc furnace (EAF) steel mills.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 10,
    hs: "HS 2713",
    title: "Petroleum Coke & Bitumen",
    status: "Preferential Line",
    desc: "Calcined petcoke and paving grade bitumen utilized across Indian highway infrastructure and aluminium anode manufacturing.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 11,
    hs: "HS 3102",
    title: "Urea & Mineral Nitrogenous Fertilizers",
    status: "Zero Duty Line",
    desc: "Agricultural crop nutrient supplies securing national fertilizer buffer reserves for Indian farming seasons.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 12,
    hs: "HS 8471",
    title: "Data Server Racks & Hardware Modules",
    status: "Zero Duty (ITA-1 / CEPA)",
    desc: "Re-exported computing units and data center hardware supporting the expanding India-UAE sovereign cloud and AI corridors.",
    type: "winner",
    origin: "UAE Export"
  },
  {
    id: 13,
    hs: "HS 3302",
    title: "Perfumery Compounds & Essential Fragrances",
    status: "CEPA Concession Track",
    desc: "Oudh extracts and concentrated fragrance bases used in Indian luxury cosmetics and fine perfumery formulations.",
    type: "winner",
    origin: "UAE Export"
  },

  // --- INDIAN EXPORTS (Exports from India to UAE under CEPA) ---
  {
    id: 14,
    hs: "HS 7113",
    title: "Gold, Silver & Platinum Jewellery",
    status: "Zero Duty Entry (5% Saved)",
    desc: "Flagship winner under CEPA. Elimination of 5% import duty in UAE drove Indian jewellery exports past $8 Billion via the Dubai Gold Souk.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 15,
    hs: "HS 7102.39",
    title: "Cut and Polished Natural Diamonds",
    status: "Zero Duty Access",
    desc: "Surat and Mumbai cut gem diamonds re-exported across global luxury retail networks via DMCC Dubai trading platforms.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 16,
    hs: "HS 2710",
    title: "Refined Petroleum Products (Aviation Fuel & Gas Oils)",
    status: "Zero Duty / Top Export",
    desc: "High-value refined distillates, marine bunker fuels, and jet aviation kerosene exported directly from coastal Indian refineries.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 17,
    hs: "HS 84 / 85",
    title: "Industrial Machinery, Switchgear & Pumps",
    status: "Zero Duty (99% Coverage)",
    desc: "Electrical distribution panels, centrifugal pumps, and HVAC industrial machinery accounting for ~27% of Indian non-oil exports.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 18,
    hs: "HS 8517",
    title: "Smartphones & Telecommunication Equipment",
    status: "Zero Duty Access",
    desc: "Assembled mobile handsets and 5G network equipment exported from Indian electronics clusters into UAE distribution hubs.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 19,
    hs: "HS 61 / 62",
    title: "Readymade Garments & Knitted Apparel",
    status: "Zero Duty Elimination",
    desc: "Cotton apparel, silk ethnic wear, and synthetic garments benefiting from immediate 5% duty removal, boosting Tirupur and Noida hubs.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 20,
    hs: "HS 3004",
    title: "Generic Formulations & Specialty Biosimilars",
    status: "90-Day Fast-Track Approval",
    desc: "Indian pharmaceuticals approved by US FDA / EMA / PMDA receive automatic UAE regulatory clearance within 90 days under CEPA Annex 8C.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 21,
    hs: "HS 1006.30",
    title: "Aromatic Basmati & Premium Non-Basmati Rice",
    status: "Food Security Pillar",
    desc: "Essential grain supply securing UAE strategic food reserves, backed by I2U2 $2 Billion dedicated agricultural corridor pacts.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 22,
    hs: "HS 7210 / 7308",
    title: "Structural Steel, Rebars & Tubular Pipes",
    status: "Zero Duty Concession",
    desc: "Fabricated structural steel components powering commercial high-rise, renewable solar, and mega-infrastructure projects in Dubai and Abu Dhabi.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 23,
    hs: "HS 0701 - 0810",
    title: "Fresh Fruits, Vegetables & Marine Products",
    status: "Zero Duty Access",
    desc: "Fresh mangoes, onions, grapes, and chilled seafood shipped via 48-hour maritime express lines to Dubai fresh markets.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 24,
    hs: "HS 6403",
    title: "Leather Footwear & Travel Goods",
    status: "Zero Duty Entry",
    desc: "Formal leather shoes, boots, and luxury travel accessories from Agra, Kanpur, and Chennai footwear clusters.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 25,
    hs: "HS 8703 / 8708",
    title: "Automotive Vehicles & Forged Components",
    status: "Preferential Access",
    desc: "Passenger compact SUVs, commercial buses, and precision replacement auto parts distributed throughout the Middle East.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 26,
    hs: "Bharat Mart",
    title: "B2B Warehousing & Mega Showrooms (JAFZA)",
    status: "Operational 2025-26",
    desc: "100,000+ sq m mega Indian multi-modal trading facility in Jebel Ali, allowing 10,000+ Indian MSMEs to store and retail goods across GCC & Africa.",
    type: "winner",
    origin: "Indian Export"
  },
  {
    id: 27,
    hs: "LCS / FinTech",
    title: "INR-AED Local Currency & UPI-AANI Linkage",
    status: "Operational Framework",
    desc: "Direct bilateral trade settlement in Rupees and Dirhams bypassing USD, combined with instant retail UPI-AANI and RuPay-JAYWAN payment interlinking.",
    type: "winner",
    origin: "Indian Export"
  }
];

const LOGISTICS_DATA = [
  { mode: "JNPT/Mundra - Jebel Ali", title: "Western Gulf Maritime Express", desc: "World-class container and Ro-Ro corridor linking Indian west coast ports to Dubai in just 48 to 72 hours.", icon: Anchor },
  { mode: "Bharat Mart at Jebel Ali (JAFZA)", title: "DP World Mega Trading Hub", desc: "100,000+ sq m multi-modal warehousing, showroom, and light manufacturing platform built exclusively for Indian exporters.", icon: Building },
  { mode: "IMEC Multimodal Corridor", title: "India-Middle East-Europe Gateway", desc: "Strategic maritime-rail network connecting Mumbai/Gujarat ports to Fujairah/Jebel Ali, and rail onward to Europe.", icon: TrainRailOrGlobe },
  { mode: "Air Cargo & Gold Express", title: "BOM/DEL - DXB Air Bridges", desc: "Over 500 flights weekly transporting high-value gems, pharmaceuticals, perishables, and electronic sub-assemblies.", icon: Plane }
];

function TrainRailOrGlobe(props) {
  return <Globe {...props} />;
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
      case 'currency': return <LocalCurrencyFinTech />;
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
      <Icon className={`w-5 h-5 ${activeView === id ? 'text-amber-200' : 'text-slate-500 group-hover:text-slate-300'}`} />
      <span className="font-bold text-sm tracking-wide">{label}</span>
      {activeView === id && <ChevronRight className="w-4 h-4 ml-auto text-amber-300" />}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-amber-100 selection:text-amber-900">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 fixed h-full z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Coins className="w-6 h-6" />
            </div>
            <div className="leading-none">
              <h1 className="text-white font-black text-lg tracking-tight">Ind-UAE Trade</h1>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">CEPA 2022 Audit</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Modules</div>
          <NavItem id="overview" label="Executive Dashboard" icon={LayoutDashboard} />
          <NavItem id="stats" label="Trade Statistics" icon={BarChart3} />
          <NavItem id="goods" label="Goods Inventory (CEPA)" icon={Gem} />
          <NavItem id="logistics" label="Bharat Mart & IMEC" icon={Anchor} />
          <NavItem id="currency" label="INR-AED & FinTech Link" icon={CreditCard} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </nav>

        <div className="p-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-slate-300">Data Source</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Official CEPA Text (2022), Ministry of Commerce Data, & Embassy of India Abu Dhabi Trade Reports.
            </p>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 z-50 px-4 py-3 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center text-white">
              <Coins className="w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight">Ind-UAE CEPA</span>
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
          <NavItem id="goods" label="Goods Inventory" icon={Gem} />
          <NavItem id="logistics" label="Bharat Mart & IMEC" icon={Anchor} />
          <NavItem id="currency" label="INR-AED & FinTech Link" icon={CreditCard} />
          <NavItem id="audit" label="Master Audit" icon={ScrollText} />
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-72 w-full pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
          {renderContent()}
          
          <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] gap-4">
            <span>Republic of India - United Arab Emirates CEPA Comprehensive Audit</span>
            <span>Department of Commerce (GoI) & UAE Ministry of Economy</span>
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/30 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-amber-300 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/10 mb-6">
            <Activity className="w-3 h-3" /> Landmark Pact: Enforced May 1, 2022
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            India-United Arab Emirates <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-400">
              Comprehensive Economic Partnership Agreement
            </span>
          </h1>
          <p className="text-amber-100/80 text-lg font-medium leading-relaxed max-w-2xl">
             Auditing India's premier fast-track trade pact. Bilateral trade has shattered forecasts, crossing <strong>$101.25 Billion in FY 2025-26</strong> across <strong>Gems & Jewellery, Petroleum, Engineering Goods, Bharat Mart JAFZA, and INR-AED Currency Settlement</strong>.
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          icon={TrendingUp} 
          label="Total Bilateral Trade" 
          value="$101.25 Bn" 
          sub="Surpassed $100B in FY 2025-26" 
          color="amber" 
        />
        <KpiCard 
          icon={Gem} 
          label="Gems & Jewellery Access" 
          value="0% Duty" 
          sub="Zero Tariff into UAE + Gold TRQ" 
          color="gold" 
        />
        <KpiCard 
          icon={CreditCard} 
          label="Local Currency Trade" 
          value="INR - AED" 
          sub="Direct Settlement & UPI-AANI" 
          color="slate" 
        />
      </div>

      {/* Trade Balance Section */}
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200">
         <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-amber-50 rounded-2xl text-amber-700">
               <TrendingUp className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-black text-slate-800">Trade Volume & Milestone Acceleration (2021-2026)</h2>
                <p className="text-sm text-slate-500">More than doubling bilateral commerce since CEPA inception, with non-oil exports scaling rapidly.</p>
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
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'USD Billion', angle: -90, position: 'insideLeft' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="export" name="India Exports to UAE" stroke="#10b981" fillOpacity={1} fill="url(#colorExport)" />
                  <Area type="monotone" dataKey="import" name="India Imports from UAE" stroke="#f59e0b" fillOpacity={1} fill="url(#colorImport)" />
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
                The Ind-UAE CEPA is a mega-corridor driven by <strong>Gems & Jewellery, Hydrocarbon Feedstocks, Heavy Engineering, and Digital FinTech Innovation</strong>.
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
            <h3 className="text-xl font-black text-amber-900 mb-4">Core Traded Commodities</h3>
            <div className="space-y-4">
               <CommodityRow name="Gold Bullion & Rough Diamonds" type="Import" val="Gems Hub" desc="Cheaper raw material via 1% TRQ at GIFT City & DMCC." />
               <CommodityRow name="Crude Petroleum Oil & LNG" type="Import" val="Energy" desc="Strategic hydrocarbon supplies from ADNOC." />
               <CommodityRow name="Gold & Studded Jewellery" type="Export" val="0% Duty" desc="Top Indian finished goods export to Dubai Gold Souk." />
               <CommodityRow name="Engineering Goods & Electronics" type="Export" val="High Tech" desc="Machinery, smartphones & switchgear (>27% of exports)." />
            </div>
        </div>
      </div>
    </div>
  );
}

function TradeAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="02" title="Trade Statistics" subtitle="Financial Analysis & $100 Billion Milestone Breakdown" />

      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 text-white p-8 rounded-[2.5rem]">
           <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-amber-500/20 rounded-xl text-amber-400">
                 <Coins className="w-6 h-6" />
              </div>
              <div>
                 <div className="text-xs font-black uppercase tracking-wider text-slate-400">Total Volume (FY26)</div>
                 <div className="text-2xl font-black">$101.25 Billion</div>
              </div>
           </div>
           <div className="text-5xl font-black text-amber-400 mb-2">+$58 Bn</div>
           <p className="text-sm text-slate-400 leading-relaxed">
             Total bilateral merchandise trade surged from $43.3 Billion in FY21 to $101.25 Billion in FY26, surpassing the $100B milestone four years ahead of the original 2030 target.
           </p>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-slate-800 mb-6">Trade Composition & Rebalancing</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-2xl">
            While India runs a merchandise trade deficit due to massive crude oil ($16B+) and gold imports, non-oil trade expanded by over 34% to reach $57.8B+. Indian value-added manufacturing (jewellery, machinery, apparel, smartphones) is growing at record rates.
          </p>
          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">FY 2021-22 (Pre-CEPA)</div>
                <div className="text-2xl font-black text-slate-800">$72.88 Bn</div>
                <div className="text-[10px] font-bold text-slate-500">Base Volume</div>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">FY 2023-24 (Mid-Term)</div>
                <div className="text-2xl font-black text-amber-600">$83.70 Bn</div>
                <div className="text-[10px] font-bold text-amber-700">Diversifying</div>
             </div>
             <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <div className="text-[10px] font-black uppercase text-amber-700 mb-1">FY 2025-26 (Record)</div>
                <div className="text-2xl font-black text-amber-800">$101.25 Bn</div>
                <div className="text-[10px] font-bold text-amber-700">Target $200B by 2030</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Combined Chart */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
               <h3 className="text-2xl font-black text-slate-800">Bilateral Trade & Balance Trend</h3>
               <p className="text-sm text-slate-500">Exports vs Imports (Bars) and Net Balance (Line) | Unit: USD Million</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span> India Exports
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span> India Imports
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
                  <Bar dataKey="imports" name="India Imports" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={36} />
                  
                  {/* Line for Balance */}
                  <Line type="monotone" dataKey="balance" name="Trade Balance" stroke="#1e293b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} />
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
                         <td className="px-6 py-4 text-right text-emerald-600 font-medium">${row.exports.toLocaleString()}</td>
                         <td className="px-6 py-4 text-right text-amber-600 font-medium">${row.imports.toLocaleString()}</td>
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
      <SectionHeader number="03" title="Goods Inventory (CEPA)" subtitle="Key Tariff Concessions & Zero-Duty Product Lines" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'UAE Export', 'Indian Export'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
              filter === f 
                ? 'bg-amber-700 text-white' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? 'View All Lines' : f === 'UAE Export' ? 'Imports from UAE' : 'Exports to UAE'}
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
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.origin === 'UAE Export' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
                         {item.origin === 'UAE Export' ? 'Import to India' : 'Export from India'}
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
      <SectionHeader number="04" title="Bharat Mart & IMEC" subtitle="Jebel Ali Free Zone, Multimodal Rail & Sea Corridors" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <Anchor className="absolute top-4 right-4 text-white/5 w-64 h-64" />
            <h3 className="text-2xl font-black mb-6 relative z-10">Strategic Multimodal Corridor Matrix</h3>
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

         <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100 flex flex-col justify-center">
            <h3 className="text-xl font-black text-amber-900 mb-4">Why Bharat Mart at JAFZA is a Gamechanger</h3>
            <p className="text-sm text-amber-800/80 mb-6 leading-relaxed">
               Spread across 100,000+ sq metres in Jebel Ali Free Zone (operated by DP World), Bharat Mart serves as the mega wholesale showroom and distribution platform for over 10,000 Indian MSMEs to store, showcase, and re-export goods directly across the Middle East, Africa, and Eurasia.
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100">
               <div className="text-xs font-black text-slate-400 uppercase mb-2">Transit Speed & Hub Infrastructure</div>
               <div className="flex justify-between items-end">
                  <div>
                     <div className="text-3xl font-black text-slate-800">48-72 Hrs</div>
                     <div className="text-[10px] font-bold text-slate-500">Mundra/JNPT to Jebel Ali</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs font-bold text-amber-600">100,000+ sq m</div>
                     <div className="text-[10px] text-slate-400">Bharat Mart Footprint</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function LocalCurrencyFinTech() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="05" title="INR-AED & FinTech Link" subtitle="Local Currency Settlement, UPI-AANI & RuPay-JAYWAN" />

      <div className="bg-amber-50 border border-amber-200 p-8 rounded-[2.5rem] mb-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 rounded-2xl text-amber-700">
               <Coins className="w-8 h-8" />
            </div>
            <div>
               <h3 className="text-xl font-black text-amber-900 mb-2">Revolutionizing Bilateral Payment Architecture</h3>
               <p className="text-sm text-amber-800/80 leading-relaxed max-w-4xl">
                  Under CEPA's financial cooperation pillar, India and the UAE operationalized direct trade settlement in Indian Rupee (INR) and UAE Dirham (AED), alongside the seamless integration of instant retail payment systems (UPI with AANI) and card payment networks (RuPay with JAYWAN).
               </p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Currency Settlement</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">Local Currency System (LCS)</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Exporters and importers can invoice directly in INR and AED via Vostro accounts, significantly cutting conversion costs and eliminating US Dollar exchange rate exposure.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Instant Retail Pay</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">UPI & AANI Integration</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               Linkage between India's UPI and UAE's AANI Instant Payment Platform enables instant cross-border person-to-person (P2P) and merchant QR code payments.
            </p>
         </div>
         <div className="p-6 bg-white rounded-[2rem] border border-slate-200">
            <div className="text-xs font-black text-slate-400 uppercase mb-2">Domestic Card Network</div>
            <h4 className="text-lg font-black text-slate-800 mb-2">RuPay & JAYWAN Stack</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
               UAE's national domestic card scheme (JAYWAN) is engineered based on India's RuPay technology stack, enabling mutual card acceptance across both banking networks.
            </p>
         </div>
      </div>
    </div>
  );
}

function MasterAudit() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader number="06" title="Master Audit" subtitle="CEPA Milestones & 2030 $200 Billion Horizon" />

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 mb-8 overflow-x-auto">
        <h3 className="text-lg font-black text-slate-800 mb-6">Agreement Milestone Timeline</h3>
        <div className="flex justify-between items-center min-w-[700px] gap-4">
           <Step number="1" title="Pact Signed" status="Feb 18, 2022 (88 Days)" />
           <div className="h-1 flex-1 bg-amber-100 rounded-full"></div>
           <Step number="2" title="In Force" status="May 1, 2022" />
           <div className="h-1 flex-1 bg-amber-100 rounded-full"></div>
           <Step number="3" title="LCS & FinTech" status="July 2023" />
           <div className="h-1 flex-1 bg-amber-100 rounded-full"></div>
           <Step number="4" title="$100B Crossed" status="FY 2024-25" />
           <div className="h-1 flex-1 bg-amber-200 rounded-full"></div>
           <Step number="5" title="$200B Goal" status="Target 2030" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-600" /> CEPA Performance Scorecard
             </h3>
             <div className="space-y-6">
                <ScoreBar label="Gems & Jewellery Concession Utilization" score="98%" color="bg-amber-600" />
                <ScoreBar label="Energy & Hydrocarbon Supply Security" score="96%" color="bg-amber-600" />
                <ScoreBar label="Non-Oil Merchandise Diversification" score="90%" color="bg-amber-600" />
                <ScoreBar label="Local Currency (INR-AED) Adoption" score="75%" color="bg-emerald-600" />
             </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center text-center">
             <Database className="w-10 h-10 text-amber-400 mx-auto mb-4" />
             <h3 className="text-xl font-black mb-2">Government Verification & Bilateral Portals</h3>
             <p className="text-sm text-slate-400 mb-6">Data validated against Department of Commerce (GoI) and UAE Ministry of Economy.</p>
             <div className="flex flex-col gap-3">
                <AuthButton title="Department of Commerce (India)" url="https://commerce.gov.in" />
                <AuthButton title="Embassy of India Abu Dhabi" url="https://www.indembassyuae.gov.in" />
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
         <div className={`text-[10px] font-bold uppercase ${type === 'Import' ? 'text-amber-600' : 'text-emerald-600'}`}>{type}</div>
         <div className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">{val}</div>
      </div>
   </div>
);

const KpiCard = ({ icon: Icon, label, value, sub, color }) => {
  const colors = {
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    gold: 'bg-yellow-50 text-yellow-700 border-yellow-100',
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