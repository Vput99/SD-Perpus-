import { motion } from 'motion/react';
import { 
  BookOpen, 
  CheckSquare, 
  Gem, 
  Compass, 
  Trophy, 
  Settings, 
  Search, 
  Bell, 
  Medal, 
  User, 
  Plus, 
  ChevronRight,
  LogOut,
  MessageCircle,
  X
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

export default function AdminDashboard({ user, onLogout }: { user: any, onLogout: () => void }) {
  const displayName = user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'Admin';

  return (
    <div className="flex h-screen bg-[#f0f0f0] overflow-hidden p-4 md:p-6 gap-6">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col bg-white border-4 border-black rounded-[2rem] neo-shadow overflow-hidden shrink-0 hidden lg:flex">
        <div className="p-6 border-b-2 border-slate-100">
          <h1 className="text-xl font-black text-primary leading-tight">
            SDN Tempurejo 1<br/>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Admin Dashboard</span>
          </h1>
        </div>

        <div className="p-6 flex-grow flex flex-col gap-2">
          {/* User Profile Hook */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border-2 border-black/5 mb-4">
            <div className="w-10 h-10 bg-primary-container rounded-full border-2 border-black flex items-center justify-center neo-shadow-sm shrink-0">
              <User className="text-white w-6 h-6" />
            </div>
            <div className="overflow-hidden">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Level 12 Explorer</p>
              <p className="text-sm font-black truncate text-primary">Hi, {displayName}!</p>
            </div>
          </div>

          <button className="w-full bg-red-500 text-white py-3 rounded-xl border-2 border-black neo-shadow-sm font-black text-sm mb-6 hover:translate-y-[2px] hover:shadow-none transition-all">
            Redeem Coins
          </button>

          <nav className="flex flex-col gap-2">
            <SidebarItem icon={<BookOpen size={20} />} label="Library" />
            <SidebarItem icon={<CheckSquare size={20} />} label="My Tasks" active />
            <SidebarItem icon={<Gem size={20} />} label="Coin Shop" />
            <SidebarItem icon={<Compass size={20} />} label="Quests" />
            <SidebarItem icon={<Trophy size={20} />} label="Hall of Fame" />
            <SidebarItem icon={<Settings size={20} />} label="Settings" />
          </nav>
        </div>

        <div className="p-6 border-t-2 border-slate-100">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-transparent text-red-500 font-bold text-sm hover:bg-red-50"
          >
            <LogOut size={20} />
            Logout Account
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col gap-6 overflow-y-auto pr-2">
        {/* Top Header Bar */}
        <header className="flex items-center justify-between bg-white border-4 border-black rounded-3xl px-6 py-3 neo-shadow shrink-0">
          <h2 className="text-xl font-black text-primary italic">SDN Tempurejo 1</h2>
          
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search students..." 
                className="bg-slate-50 border-2 border-slate-200 rounded-full py-2 pl-10 pr-4 text-sm font-bold focus:border-black outline-none transition-all w-64"
              />
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><Bell size={20} /></button>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><Medal size={20} /></button>
              <button className="p-2 bg-slate-100 rounded-full border-2 border-black"><User size={20} /></button>
            </div>
          </div>
        </header>

        {/* Welcome Section */}
        <div className="shrink-0">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Admin Command Center</h3>
          <p className="text-slate-500 font-medium">Let's manage the digital library ecosystem today!</p>
        </div>

        {/* Hero Stats Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 shrink-0">
          {/* Live Tasks Card */}
          <div className="xl:col-span-2 bg-white border-4 border-black rounded-[2.5rem] p-8 neo-shadow relative overflow-hidden group">
            <div className="inline-block bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full border-2 border-black mb-6">
              LIVE TASKS
            </div>
            <div className="flex justify-between items-start mb-8">
              <div>
                <h4 className="text-2xl font-black mb-1">Student Tasks Queue</h4>
                <p className="text-slate-500 font-bold text-sm">42 submissions waiting for review.</p>
              </div>
              <button className="bg-secondary-container text-black px-6 py-3 rounded-2xl border-2 border-black neo-shadow-sm font-black text-sm hover:translate-y-[2px] transition-all">
                Review All
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-50 border-2 border-black rounded-2xl p-4 neo-shadow-sm">
                <p className="text-[10px] font-black text-slate-400 uppercase truncate">Completed</p>
                <p className="text-2xl font-black">128</p>
              </div>
              <div className="bg-secondary-container border-2 border-black rounded-2xl p-4 neo-shadow-sm">
                <p className="text-[10px] font-black text-black/40 uppercase truncate">Pending</p>
                <p className="text-2xl font-black">42</p>
              </div>
              <div className="bg-red-100 border-2 border-black rounded-2xl p-4 neo-shadow-sm">
                <p className="text-[10px] font-black text-red-400 uppercase truncate">Overdue</p>
                <p className="text-2xl font-black">05</p>
              </div>
            </div>
          </div>

          {/* Total Coins Card */}
          <div className="bg-secondary-container border-4 border-black rounded-[2.5rem] p-8 neo-shadow relative overflow-hidden flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-white rounded-2xl border-2 border-black flex items-center justify-center neo-shadow-sm text-secondary-container">
                <Gem size={24} fill="currentColor" />
              </div>
              <div className="bg-white border-2 border-black px-2 py-1 rounded-full text-[10px] font-black neo-shadow-sm">
                +12% vs LW
              </div>
            </div>
            
            <div className="my-6">
              <p className="text-sm font-black text-black/40">Total Coins</p>
              <p className="text-5xl font-black tracking-tighter">124.5k</p>
              <p className="text-xs font-bold text-black/60">Distributed to students</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-slate-200 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-[10px] font-black text-black/60">Top Earners</p>
            </div>
          </div>
        </div>

        {/* Bottom Detailed Sections */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pb-6">
          {/* Recent Entry Logs */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center px-4">
              <h5 className="font-black text-sm uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Recent Entry Logs
              </h5>
              <button className="text-xs font-black text-primary hover:underline">View History</button>
            </div>
            
            <div className="flex flex-col gap-3">
              <LogItem 
                name="Budi Santoso" 
                detail="Class 4A" 
                action="Checked in • 08:15 AM"
                img="1"
              />
              <LogItem 
                name="Siti Aminah" 
                detail="Class 6B" 
                action='Borrowed "Harry Potter" • 08:32 AM'
                img="2"
              />
              <LogItem 
                name="Dimas Pratama" 
                detail="Class 3C" 
                action="Coin redemption • 09:05 AM"
                img="3"
              />
            </div>

            {/* Chatbot Bubble */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-4 bg-white border-4 border-black rounded-[2rem] p-4 neo-shadow flex items-center gap-4 relative"
            >
              <div className="w-12 h-12 bg-slate-900 rounded-full border-2 border-black neo-shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/bottts/svg?seed=library" alt="bot" className="w-10 h-10" />
              </div>
              <div className="flex-grow">
                <p className="text-[10px] font-black text-primary uppercase mb-0.5">Library Buddy Says:</p>
                <p className="text-xs font-bold text-slate-600 line-clamp-2">
                  "You've got 5 new book requests today. Ready to approve them?"
                </p>
              </div>
              <button className="text-slate-400 hover:text-black shrink-0"><X size={16} /></button>
            </motion.div>
          </div>

          {/* Active Assignments */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center px-4">
              <h5 className="font-black text-sm uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                Active Assignments
              </h5>
              <button className="bg-primary text-white text-[10px] font-black px-3 py-1.5 rounded-full border-2 border-black flex items-center gap-1 hover:scale-105 transition-all">
                <Plus size={14} /> NEW TASK
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div className="bg-white border-4 border-black rounded-3xl p-6 neo-shadow relative group">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <h6 className="font-black text-lg">Summer Reading Quest</h6>
                     <p className="text-[10px] font-bold text-slate-400">Ends in 3 days</p>
                   </div>
                   <div className="bg-blue-100 border-2 border-black px-2 py-0.5 rounded-full text-[10px] font-black">ACTIVE</div>
                 </div>
                 <div className="w-full bg-slate-100 h-4 border-2 border-black rounded-full overflow-hidden mb-2">
                    <div className="bg-orange-400 h-full w-[70%] border-r-2 border-black" />
                 </div>
                 <p className="text-[10px] font-black text-slate-500 uppercase">142/200 Students Participating</p>
              </div>

              <div className="bg-white border-4 border-black rounded-3xl p-6 neo-shadow relative group">
                <div className="flex justify-between items-start mb-4 font-bold">
                   <div>
                     <h6 className="font-black text-lg">Math Magician Challenge</h6>
                     <p className="text-[10px] font-bold text-slate-400">Starts Tomorrow</p>
                   </div>
                   <div className="bg-slate-100 border-2 border-black px-2 py-0.5 rounded-full text-[10px] font-black">UPCOMING</div>
                 </div>
                 <div className="w-full bg-slate-50 h-4 border-2 border-black rounded-full overflow-hidden mb-2">
                    <div className="bg-slate-200 h-full w-[0%]" />
                 </div>
                 <div className="flex justify-between items-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase">Registration Open</p>
                    <div className="bg-secondary-container p-2 rounded-lg border-2 border-black neo-shadow-sm -rotate-[15deg]">
                       <Medal size={16} />
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function LogItem({ name, detail, action, img }: { name: string, detail: string, action: string, img: string }) {
  return (
    <div className="bg-white border-4 border-black rounded-2xl p-4 flex items-center gap-4 hover:translate-x-2 transition-all cursor-pointer neo-shadow-sm group">
      <div className="w-12 h-12 rounded-xl bg-slate-100 border-2 border-black flex items-center justify-center shrink-0 neo-shadow-sm overflow-hidden">
        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${img}`} alt="avatar" />
      </div>
      <div className="flex-grow">
        <div className="flex items-center gap-2">
          <p className="font-black text-sm">{name}</p>
          <span className="text-[10px] font-bold text-slate-400">({detail})</span>
        </div>
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-wide">{action}</p>
      </div>
      <ChevronRight className="text-slate-300 group-hover:text-black transition-colors" />
    </div>
  );
}
