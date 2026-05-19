import React, { useState, useEffect } from 'react';
import { Zap, Star, LayoutGrid, Bookmark, ChevronLeft, Share2, Info, Search } from 'lucide-react';

interface Article {
  title: string;
  summary: string;
  content: string;
  category: string;
  source: string;
}

const MOCK_DATA: Article[] = [
  { title: "The Future of Quantum Computing", summary: "Researchers have made a breakthrough in error correction, bringing us closer to practical quantum computers.", content: "Full content about quantum computing breakthroughs...", category: "News", source: "ScienceDaily" },
  { title: "5 Essential Pro-Tips for Android Developers", summary: "Improve your app performance and developer productivity with these battle-tested tips.", content: "Tip 1: Use ViewBinding...\nTip 2: Profile your apps...", category: "Tip", source: "DevCommunity" },
  { title: "Apple's Next-Gen Silicon: What to Expect", summary: "Anticipation builds as leaks suggest massive GPU improvements in the upcoming chipsets.", content: "A deep dive into the architecture changes expected in the next M-series chips.", category: "News", source: "TechPulse" },
  { title: "Mastering Regex in 5 Minutes", summary: "Regex doesn't have to be hard. Learn the patterns that solve 90% of your problems.", content: "Patterns: \\d, \\w, *, + and how to use them effectively.", category: "Tip", source: "CodeMaster" },
  { title: "Cybersecurity Trends for 2026", summary: "As AI-driven attacks increase, zero-trust architectures become the gold standard for enterprise security.", content: "Detailed analysis of zero-trust implementation...", category: "News", source: "SecurityWatch" },
  { title: "Why Rust is Taking Over System Dev", summary: "Memory safety without a garbage collector. We explore why major tech giants are rewriting critical infrastructure in Rust.", content: "Rust's ownership model is the key...", category: "Tip", source: "SystemCore" }
];

const BREAKING_NEWS = [
  { 
    title: "Alexander wears modified helmet in road races", 
    source: "CNN Indonesia", 
    time: "6 hours ago", 
    category: "Sports",
    image: "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "The Future of Space Travel: Mars Colonization", 
    source: "BBC Tech", 
    time: "2 hours ago", 
    category: "Science",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "AI-Driven Hardware is the New Gold Rush", 
    source: "The Verge", 
    time: "4 hours ago", 
    category: "Tech",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
  }
];

export default function App() {
  const [tab, setTab] = useState<'feed' | 'saved'>('feed');
  const [saved, setSaved] = useState<Article[]>([]);
  const [selected, setSelected] = useState<Article | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const data = localStorage.getItem('techpulse_saved');
    if (data) setSaved(JSON.parse(data));

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BREAKING_NEWS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const saveArticle = (a: Article) => {
    if (saved.some(s => s.title === a.title)) return;
    const newSaved = [...saved, a];
    setSaved(newSaved);
    localStorage.setItem('techpulse_saved', JSON.stringify(newSaved));
  };

  const currentList = tab === 'feed' ? MOCK_DATA : saved;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="phone-frame bg-white">
        {/* Status Bar */}
        <div className="status-bar">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-4 h-2 bg-black/20 rounded-full" />
            <div className="w-5 h-3 bg-black rounded-sm" />
          </div>
        </div>

        {/* Top Header */}
        <div className="px-6 py-4 flex items-center justify-between">
           <button className="p-2 -ml-2 rounded-full active:bg-gray-100">
             <div className="w-6 h-0.5 bg-black mb-1.5" />
             <div className="w-4 h-0.5 bg-black mb-1.5" />
             <div className="w-6 h-0.5 bg-black" />
           </button>
           <div className="flex gap-2">
             <button className="p-2 rounded-full active:bg-gray-100"><Search className="w-6 h-6" /></button>
             <button className="p-2 rounded-full active:bg-gray-100"><Star className="w-6 h-6" /></button>
           </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-24">
          
          {/* Breaking News Section */}
          <div className="px-6 mb-4 flex justify-between items-center">
            <h2 className="text-xl font-black text-gray-900 leading-none">Breaking News</h2>
            <button className="text-sm font-bold text-blue-500">View all</button>
          </div>

          <div className="px-6 mb-8 overflow-hidden">
            <div className="relative h-56 rounded-[32px] overflow-hidden group active:scale-[0.98] transition-transform">
               {BREAKING_NEWS.map((news, idx) => (
                 <div 
                   key={idx}
                   className={`absolute inset-0 transition-all duration-700 ease-in-out ${idx === activeSlide ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'}`}
                 >
                   <img referrerPolicy="no-referrer" src={news.image} className="w-full h-full object-cover" alt={news.title} />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                   <div className="absolute bottom-6 left-6 right-6">
                     <span className="bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-3 inline-block">{news.category}</span>
                     <p className="text-[11px] font-bold text-white/70 mb-1">{news.source} • {news.time}</p>
                     <h3 className="text-xl font-black text-white leading-tight">{news.title}</h3>
                   </div>
                 </div>
               ))}
               
               {/* Slider Dots */}
               <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                 {BREAKING_NEWS.map((_, i) => (
                   <div key={i} className={`h-1.5 rounded-full transition-all ${i === activeSlide ? 'w-4 bg-blue-500' : 'w-1.5 bg-white/50'}`} />
                 ))}
               </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="px-6 mb-4 flex justify-between items-center">
            <h2 className="text-xl font-black text-gray-900 leading-none">Recommendation</h2>
            <button className="text-sm font-bold text-blue-500">View all</button>
          </div>

          <div className="px-6 space-y-6">
             {currentList.map((a, i) => (
                <div key={i} onClick={() => setSelected(a)} className="flex gap-4 active:scale-[0.98] transition-transform">
                   <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={`https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&q=80&w=200`} className="w-full h-full object-cover bg-gray-100" />
                   </div>
                   <div className="flex-1 min-w-0 py-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">{a.category}</p>
                        <h4 className="text-sm font-black text-gray-900 leading-tight line-clamp-2">{a.title}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center">
                           <Info className="w-2 h-2 text-blue-500" />
                        </div>
                        <p className="text-[10px] font-bold text-gray-500">{a.source} • Feb 27, 2026</p>
                      </div>
                   </div>
                </div>
             ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="absolute bottom-6 left-6 right-6 h-16 bg-white/90 backdrop-blur-xl rounded-full shadow-2xl border border-black/5 px-8 flex justify-between items-center z-40">
          <button onClick={() => setTab('feed')} className={`flex items-center gap-3 px-4 py-2 rounded-full transition-all ${tab === 'feed' ? 'bg-blue-500 text-white shadow-lg shadow-blue-200' : 'text-gray-400'}`}>
            <LayoutGrid className="w-5 h-5" />
            {tab === 'feed' && <span className="text-xs font-black">Home</span>}
          </button>
          <button className="text-gray-400"><Search className="w-5 h-5" /></button>
          <button onClick={() => setTab('saved')} className={`flex items-center gap-3 px-4 py-2 rounded-full transition-all ${tab === 'saved' ? 'bg-blue-500 text-white shadow-lg shadow-blue-200' : 'text-gray-400'}`}>
            <Bookmark className="w-5 h-5" />
            {tab === 'saved' && <span className="text-xs font-black">Saved</span>}
          </button>
          <button className="text-gray-400"><Star className="w-5 h-5" /></button>
        </div>

        <div className="home-bar absolute bottom-1 left-1/2 -translate-x-1/2 z-50" />

        {/* Article Detail */}
        {selected && (
          <div className="absolute inset-0 bg-white z-[60] flex flex-col animate-in slide-in-from-bottom duration-300">
             <div className="relative h-[45%]">
                <img src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <button onClick={() => setSelected(null)} className="absolute top-12 left-6 p-3 bg-black/20 backdrop-blur-md rounded-full text-white active:scale-95 transition-all">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="absolute top-12 right-6 flex gap-2">
                   <button className="p-3 bg-black/20 backdrop-blur-md rounded-full text-white"><Bookmark className="w-5 h-5" /></button>
                   <button className="p-3 bg-black/20 backdrop-blur-md rounded-full text-white"><Share2 className="w-5 h-5" /></button>
                </div>
                <div className="absolute bottom-10 left-8 right-8">
                   <span className="bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">{selected.category}</span>
                   <h1 className="text-2xl font-black text-white leading-tight mb-4">{selected.title}</h1>
                   <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-white px-2 py-0.5 bg-white/20 rounded-md">Trending</span>
                      <span className="text-[10px] font-bold text-white/60">• 6 hours ago</span>
                   </div>
                </div>
             </div>

             <div className="flex-1 bg-white rounded-t-[40px] -mt-10 relative z-10 px-8 pt-8 overflow-y-auto">
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-black text-xs italic">CNN</div>
                   <div className="flex-1">
                      <h4 className="text-sm font-black text-gray-900 flex items-center gap-1.5">
                        CNN Indonesia <div className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center"><Zap className="w-2 h-2 text-white fill-current" /></div>
                      </h4>
                      <p className="text-[10px] font-bold text-gray-400">Verified Channel</p>
                   </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{selected.content}</p>
                <p className="text-gray-500 text-sm leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <div className="h-20" />
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
