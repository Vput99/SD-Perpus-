import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  CheckSquare, 
  Gem, 
  Compass, 
  Trophy, 
  Settings, 
  Bell, 
  Medal, 
  User, 
  LogOut,
  Search,
  CheckCircle,
  Clock,
  ArrowRight,
  MessageCircle
} from 'lucide-react';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const SidebarItem = ({ icon, label, active }: SidebarItemProps) => (
  <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all font-bold text-sm ${
    active 
    ? 'bg-secondary-container border-black neo-shadow-sm' 
    : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-black'
  }`}>
    <span className={active ? 'text-black' : 'text-slate-400'}>{icon}</span>
    {label}
  </button>
);

const GradeButton = ({ grade, active, onClick }: { grade: number, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`px-6 py-2 rounded-xl border-2 border-black font-black text-xs neo-shadow-xs transition-all hover:translate-y-[1px] hover:shadow-none whitespace-nowrap ${
      active ? 'bg-secondary-container' : 'bg-white text-slate-400'
    }`}
  >
    Grade {grade}
  </button>
);

const StoryCard = ({ title, author, rating, color, img, isNew, isFeatured }: { title: string, author: string, rating: number, color: string, img: string, isNew?: boolean, isFeatured?: boolean }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white border-4 border-black rounded-3xl overflow-hidden neo-shadow flex flex-col group cursor-pointer"
  >
    <div className={`h-48 ${color} border-b-2 border-black relative flex items-center justify-center p-4`}>
       {isNew && <div className="absolute top-2 right-2 bg-red-500 text-white text-[8px] px-2 py-1 rounded-full border-2 border-black font-black uppercase">NEW</div>}
       {isFeatured && <div className="absolute top-2 left-2 bg-secondary-container text-black text-[8px] px-2 py-1 rounded-full border-2 border-black font-black uppercase tracking-widest">FEATURED</div>}
       <div className="w-20 h-28 bg-white/20 backdrop-blur-sm border-2 border-black/10 rounded-lg flex items-center justify-center neo-shadow-sm">
          <BookOpen size={32} className="text-white/40" />
       </div>
       <div className="absolute bottom-2 left-4 text-white text-[8px] font-black uppercase flex items-center gap-1">
          <img src="https://api.dicebear.com/7.x/identicon/svg?seed=school" className="w-3 h-3 rounded-full" alt="avatar" />
          SDN Tempurejo 1
       </div>
    </div>
    <div className="p-4 flex-grow flex flex-col">
       <h6 className="font-black text-sm mb-1 line-clamp-1">{title}</h6>
       <p className="text-[10px] font-bold text-slate-400 mb-4">By {author}</p>
       
       <div className="mt-auto flex justify-between items-center">
          <div className="flex items-center gap-1 text-[10px] font-black text-primary uppercase">
             <span className="text-secondary-container">★</span> {rating.toFixed(1)}
          </div>
          <button className="bg-primary text-white text-[10px] font-black px-4 py-1.5 rounded-lg border-2 border-black neo-shadow-xs hover:translate-y-[1px] transition-all">
            READ
          </button>
       </div>
    </div>
  </motion.div>
);

export default function StudentDashboard({ user, onLogout }: { user: any, onLogout: () => void }) {
  const [activeGrade, setActiveGrade] = useState<number>(user?.user_metadata?.grade || 1);
  const displayName = user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'Siswa';

  return (
    <div className="flex h-screen bg-[#f0f0f0] overflow-hidden p-4 md:p-6 gap-6">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col bg-white border-4 border-black rounded-[2rem] neo-shadow shrink-0 hidden lg:flex">
        <div className="p-6 border-b-2 border-slate-100 flex flex-col items-center">
          <div className="w-16 h-16 bg-slate-100 border-2 border-black rounded-full mb-3 flex items-center justify-center neo-shadow-sm overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
          </div>
          <p className="font-black text-primary text-sm mb-0.5">Hi, {displayName}!</p>
          <p className="text-[10px] font-bold text-slate-400 italic">Level 12 Explorer</p>
        </div>

        <div className="p-6 flex-grow flex flex-col gap-2">
          <nav className="flex flex-col gap-2">
            <SidebarItem icon={<BookOpen size={20} />} label="Library" active />
            <SidebarItem icon={<CheckSquare size={20} />} label="My Tasks" />
            <SidebarItem icon={<Gem size={20} />} label="Coin Shop" />
            <SidebarItem icon={<Compass size={20} />} label="Quests" />
            <SidebarItem icon={<Trophy size={20} />} label="Hall of Fame" />
            <SidebarItem icon={<Settings size={20} />} label="Settings" />
          </nav>
        </div>

        <div className="p-6 border-t-2 border-slate-100 flex flex-col gap-3">
          <button className="w-full bg-[#fbd000] text-black py-3 rounded-xl border-2 border-black neo-shadow-sm font-black text-sm">
            Redeem Coins
          </button>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-transparent text-red-500 font-bold text-sm hover:bg-red-50"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col gap-6 overflow-y-auto pr-2 pb-6">
        {/* Header Bar */}
        <header className="flex items-center justify-between bg-white border-4 border-black rounded-3xl px-6 py-2 neo-shadow shrink-0">
          <h2 className="text-xl font-black text-primary italic">SDN Tempurejo 1</h2>
          
          <div className="flex-grow max-w-lg mx-8 relative hidden md:block">
             <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
             <input 
              type="text" 
              placeholder="What do you want to read today?" 
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-full py-2 pl-4 pr-12 text-sm font-bold focus:border-black outline-none transition-all"
             />
          </div>

          <div className="flex items-center gap-2">
             <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><Bell size={18} /></button>
             <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><Medal size={18} /></button>
             <div className="p-1 px-2 border-2 border-black rounded-full flex items-center gap-2 bg-slate-50">
                <User size={16} />
                <div className="w-6 h-6 bg-primary rounded-full border-2 border-black" />
             </div>
          </div>
        </header>

        {/* Hero Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 shrink-0">
          <div className="xl:col-span-2 bg-primary border-4 border-black rounded-[2.5rem] p-8 neo-shadow relative h-[200px] flex flex-col justify-center text-white overflow-hidden">
             <h3 className="text-lg font-black mb-1 uppercase">Ready for an Adventure?</h3>
             <p className="text-xs font-bold text-white/70 mb-4 leading-relaxed max-w-sm">
                You've read 4 books this week. Complete 2 more to earn the "Bookworm" badge!
             </p>
             
             <div className="w-[80%] max-w-md bg-white/20 h-4 border-2 border-black rounded-full overflow-hidden mb-2 relative backdrop-blur-sm">
                <div className="bg-[#fbd000] h-full w-[66%] border-r-2 border-black" />
                <span className="absolute right-2 top-0 text-[8px] font-black uppercase text-white/60">66%</span>
             </div>
             
             <div className="absolute right-12 top-10 text-white/10 -rotate-[15deg]">
                 <BookOpen size={120} strokeWidth={1} />
             </div>
          </div>

          <div className="bg-[#ad031a] border-4 border-black rounded-[2.5rem] p-8 neo-shadow flex flex-col justify-center text-white relative">
             <div className="bg-white/20 p-2 rounded-2xl border-2 border-black absolute top-6 left-6">
                <Gem size={24} fill="currentColor" className="text-white" />
             </div>
             <div className="absolute top-6 right-8 bg-black/10 border-2 border-black px-3 py-1 rounded-full text-[10px] font-black uppercase">TOP 5%</div>
             
             <div className="mt-8">
                <p className="text-5xl font-black tracking-tighter">1,240</p>
                <p className="text-xs font-black uppercase opacity-60">Lucky Coins</p>
             </div>
          </div>
        </div>

        {/* Grade Selection */}
        <section className="shrink-0">
           <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {[1, 2, 3, 4, 5, 6].map(g => (
                <GradeButton key={g} grade={g} active={activeGrade === g} onClick={() => setActiveGrade(g)} />
              ))}
           </div>
        </section>

        {/* Content Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
           <div className="xl:col-span-2 flex flex-col gap-6">
              <div className="flex justify-between items-center px-2">
                 <h4 className="font-black text-sm uppercase tracking-widest flex items-center gap-2">
                    <BookOpen size={16} className="text-primary" />
                    Must-Read Stories
                 </h4>
                 <button className="text-xs font-black text-primary hover:underline">See All Stories →</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <StoryCard 
                   title="The Dino Quest" 
                   author="Professor Rex" 
                   rating={4.8} 
                   color="bg-[#2d4d29]" 
                   img="DINO" 
                   isNew 
                 />
                 <StoryCard 
                   title="Galaxy Whiskers" 
                   author="Luna Starlight" 
                   rating={5.0} 
                   color="bg-[#001355]" 
                   img="GALAXY" 
                   isFeatured 
                 />
                 <StoryCard 
                   title="Blue Deep Magic" 
                   author="Captain Bubbles" 
                   rating={4.5} 
                   color="bg-[#004d40]" 
                   img="OCEAN" 
                 />
              </div>
           </div>

           <div className="flex flex-col gap-6">
              {/* Admin Tasks */}
              <div className="bg-[#ffe07f] border-4 border-black rounded-[2.5rem] p-6 neo-shadow flex flex-col gap-4">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="bg-primary p-2 rounded-xl border-2 border-black text-white neo-shadow-sm">
                       <CheckSquare size={20} />
                    </div>
                    <h5 className="font-black text-lg">Admin Tasks</h5>
                 </div>

                 <div className="flex flex-col gap-3">
                    <div className="bg-white border-2 border-black rounded-2xl p-4 flex items-center justify-between group cursor-pointer hover:translate-x-1 transition-all">
                       <div className="flex items-center gap-3">
                          <div className="bg-red-50 p-2 rounded-lg border-2 border-black/10 text-red-500">
                             <Medal size={20} />
                          </div>
                          <div>
                             <p className="font-black text-sm">Weekly Quiz #4</p>
                             <p className="text-[8px] font-black uppercase text-slate-400">EXPIRES IN 2 DAYS</p>
                          </div>
                       </div>
                       <ChevronRight className="text-slate-300 group-hover:text-black" />
                    </div>

                    <div className="bg-white border-2 border-black rounded-2xl p-4 flex items-center justify-between group cursor-pointer hover:translate-x-1 transition-all">
                       <div className="flex items-center gap-3">
                          <div className="bg-blue-50 p-2 rounded-lg border-2 border-black/10 text-blue-500">
                             <MessageCircle size={20} />
                          </div>
                          <div>
                             <p className="font-black text-sm">Story Summary</p>
                             <p className="text-[8px] font-black uppercase text-secondary-container">EARN +50 COINS</p>
                          </div>
                       </div>
                       <ChevronRight className="text-slate-300 group-hover:text-black" />
                    </div>
                 </div>
              </div>

              {/* Current Quest */}
              <div className="bg-white border-4 border-black rounded-[2.5rem] p-6 neo-shadow flex flex-col gap-4">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="bg-[#fbd000] p-2 rounded-xl border-2 border-black text-black neo-shadow-sm">
                       <Compass size={20} />
                    </div>
                    <h5 className="font-black text-lg">Current Quest</h5>
                 </div>

                 <div className="bg-slate-50 border-2 border-black border-dashed rounded-2xl p-4 text-center">
                    <p className="font-black text-sm mb-1 uppercase tracking-tighter">Weekend Warrior</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase italic">Read 100 pages before Sunday</p>
                 </div>
              </div>
           </div>
        </div>
      </main>

      {/* Floating Action FAB */}
      <button className="fixed bottom-10 right-10 w-16 h-16 bg-red-500 text-white rounded-full border-4 border-black neo-shadow flex items-center justify-center hover:scale-110 transition-all z-50">
        <MessageCircle size={32} fill="currentColor" className="text-white" />
      </button>
    </div>
  );
}
