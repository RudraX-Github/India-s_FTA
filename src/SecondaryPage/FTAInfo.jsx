import React from 'react';
import { 
  Info, 
  CheckCircle, 
  AlertTriangle, 
  ArrowLeft, 
  ShoppingBag, 
  TrendingUp, 
  ShieldCheck, 
  Globe, 
  User,
  Zap,
  BookOpen
} from 'lucide-react';

const FTAInfo = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      {/* Navigation Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          <div className="text-slate-400 text-xs font-black uppercase tracking-widest">
            Education Portal
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 pt-12 space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-4">
          <div className="inline-flex p-3 bg-indigo-100 rounded-2xl text-indigo-600 mb-2">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            What is an <span className="text-indigo-600">FTA?</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Think of a Free Trade Agreement (FTA) as a "Friendship Pact" between two countries where they agree to lower the "entry fees" (taxes) for each other's goods.
          </p>
        </section>

        {/* The Basics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-indigo-600">
              <Globe className="w-5 h-5" /> The Goal
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Countries sign FTAs to make it easier and cheaper to swap products—like tea from Sri Lanka for cars from India—without being slowed down by high taxes.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-orange-500">
              <ShieldCheck className="w-5 h-5" /> The Safety Net
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Countries use "Negative Lists" to protect their own farmers and small businesses from being overwhelmed by too many cheap imports at once.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-emerald-500">
              <TrendingUp className="w-5 h-5" /> The Growth
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              By trading more, both countries hope to create more jobs, attract foreign investment, and keep their economies buzzing.
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
            <CheckCircle className="text-emerald-500 w-7 h-7" /> 
            How Do You Benefit?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
              <div className="flex items-center gap-3 mb-3">
                <ShoppingBag className="text-emerald-600 w-5 h-5" />
                <h3 className="font-bold text-emerald-900">For You (The Consumer)</h3>
              </div>
              <ul className="space-y-2 text-sm text-emerald-800/80 list-disc pl-5">
                <li><strong>Lower Prices:</strong> When taxes (tariffs) drop, products like electronics or clothes become cheaper.</li>
                <li><strong>More Variety:</strong> You get access to brands and foods from other countries that weren't there before.</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
              <div className="flex items-center gap-3 mb-3">
                <Zap className="text-blue-600 w-5 h-5" />
                <h3 className="font-bold text-blue-900">For Businesses</h3>
              </div>
              <ul className="space-y-2 text-sm text-blue-800/80 list-disc pl-5">
                <li><strong>Bigger Markets:</strong> A small business in Sri Lanka can suddenly sell to 1.4 billion people in India.</li>
                <li><strong>Cheaper Materials:</strong> Manufacturers can buy raw materials from the partner country without paying heavy duties.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Case Study: ISLFTA */}
        <section className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Globe className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight">Real World: The ISLFTA Pact</h2>
            </div>
            
            <p className="text-indigo-100 max-w-3xl leading-relaxed">
              The <strong>Indo-Sri Lanka Free Trade Agreement</strong> is special because it uses the "Big Brother" principle. Since India has a much larger economy, it agreed to lower its taxes <strong>faster and deeper</strong> than Sri Lanka did. This gives the smaller neighbor a fair head-start.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-white/10">
              <div>
                <h4 className="font-bold text-orange-400 mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> The "Negative List" Protection
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Both countries keep a list of items they WON'T lower taxes on. Sri Lanka protects its potatoes, onions, and meat. India protects items like rubber and certain plastics. This ensures local farmers don't lose their livelihoods.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-orange-400 mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4" /> The "35% Rule" (Origin)
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  To stop other countries from "cheating" and just passing goods through, a product must have at least <strong>35% of its value added</strong> in the country it's coming from. It must be genuinely made there!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Challenges Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
            <AlertTriangle className="text-orange-500 w-7 h-7" /> 
            The Trade-Offs (Challenges)
          </h2>
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden">
            <div className="p-6 md:p-8 space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600 shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Tougher Competition</h4>
                  <p className="text-sm text-slate-500">Local factories might struggle to compete with cheaper goods flooding in from the partner country.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Job Shifts</h4>
                  <p className="text-sm text-slate-500">While some sectors grow, others might shrink, meaning workers may need to learn new skills for different industries.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="bg-indigo-600 rounded-[2.5rem] p-8 md:p-12 text-center text-white space-y-6">
          <h2 className="text-2xl font-black uppercase tracking-widest">Key Takeaways</h2>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <div className="bg-white/10 px-6 py-4 rounded-2xl">
              <div className="text-2xl font-bold">More Variety</div>
              <div className="text-[10px] uppercase font-bold text-indigo-200">For Consumers</div>
            </div>
            <div className="bg-white/10 px-6 py-4 rounded-2xl">
              <div className="text-2xl font-bold">New Markets</div>
              <div className="text-[10px] uppercase font-bold text-indigo-200">For Businesses</div>
            </div>
            <div className="bg-white/10 px-6 py-4 rounded-2xl">
              <div className="text-2xl font-bold">Economic Growth</div>
              <div className="text-[10px] uppercase font-bold text-indigo-200">For The Nation</div>
            </div>
          </div>
          <p className="text-sm text-indigo-100 italic">
            "FTAs aren't just for big corporations—they affect everything from the price of your morning tea to the availability of the smartphone in your pocket."
          </p>
        </section>
      </main>

      <footer className="mt-20 py-10 border-t border-slate-200 text-center">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Economic Education Initiative • 2026 Indo-Lankan Trade Framework
        </p>
      </footer>
    </div>
  );
};

export default FTAInfo;