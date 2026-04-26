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
  X,
  ExternalLink,
  Printer,
  ShoppingBag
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

export default function TeacherDashboard({ user, onLogout }: { user: any, onLogout: () => void }) {
  const displayName = user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'Guru';

  return (
    <div className="flex h-screen bg-[#f0f0f0] overflow-hidden p-4 md:p-6 gap-6">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col bg-white border-4 border-black rounded-[2rem] neo-shadow overflow-hidden shrink-0 hidden lg:flex">
        <div className="p-6 border-b-2 border-slate-100">
          <h1 className="text-xl font-black text-primary leading-tight">
            SDN Tempurejo 1<br/>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 italic">Penjelajah Level 12</span>
          </h1>
        </div>

        <div className="p-6 flex-grow flex flex-col gap-2">
          {/* User Profile Hook */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border-2 border-black/5 mb-4">
            <div className="w-10 h-10 bg-[#004d40] rounded-full border-2 border-black flex items-center justify-center neo-shadow-sm shrink-0 overflow-hidden">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-black truncate text-primary">Hi, Buddy!</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Penjelajah Level 12</p>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            <SidebarItem icon={<BookOpen size={20} />} label="Perpustakaan" />
            <SidebarItem icon={<CheckSquare size={20} />} label="Tugas Saya" active />
            <SidebarItem icon={<Gem size={20} />} label="Toko Koin" />
            <SidebarItem icon={<Compass size={20} />} label="Misi" />
            <SidebarItem icon={<Trophy size={20} />} label="Galeri Prestasi" />
            <SidebarItem icon={<Settings size={20} />} label="Pengaturan" />
          </nav>
        </div>

        <div className="p-6 border-t-2 border-slate-100">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-transparent text-red-500 font-bold text-sm hover:bg-red-50"
          >
            <LogOut size={20} />
            Keluar Akun
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col gap-6 overflow-y-auto pr-2">
        {/* Top Header Bar */}
        <header className="flex items-center justify-between bg-white border-4 border-black rounded-3xl px-6 py-2 neo-shadow shrink-0">
          <h2 className="text-xl font-black text-primary italic">SDN Tempurejo 1</h2>
          
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex items-center gap-6">
              <button className="text-xs font-black text-primary border-b-2 border-primary">Perpustakaan</button>
              <button className="text-xs font-black text-slate-400 hover:text-primary">Tugas Saya</button>
              <button className="text-xs font-black text-slate-400 hover:text-primary">Toko Koin</button>
            </nav>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><Bell size={18} /></button>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><Medal size={18} /></button>
              <button className="p-2 bg-slate-100 rounded-full border-2 border-black"><User size={18} /></button>
            </div>
          </div>
        </header>

        {/* Hero Section: Teacher Mission Control */}
        <div className="bg-primary border-4 border-black rounded-[2.5rem] p-8 neo-shadow relative overflow-hidden flex items-center justify-between min-h-[220px]">
          <div className="relative z-10 max-w-md">
             <h3 className="text-white text-4xl font-black mb-2 leading-tight">
               Pusat Kendali<br/>Misi Guru 🚀
             </h3>
             <p className="text-white/80 font-bold text-sm mb-6">
               Kelola penjelajah kelas Anda, lacak perjalanan membaca mereka, dan beri hadiah atas kecemerlangan mereka!
             </p>
             <div className="flex gap-3">
                <div className="bg-[#ffe07f] border-2 border-black px-4 py-1.5 rounded-full font-black text-xs neo-shadow-sm self-start">Kelas 4B</div>
                <div className="bg-white border-2 border-black px-4 py-1.5 rounded-full font-black text-xs neo-shadow-sm self-start">32 Penjelajah</div>
             </div>
          </div>
          
          {/* Teacher Illustration Illustration */}
          <div className="absolute right-12 bottom-0 top-0 w-64 flex items-end justify-center">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher&mood[]=happy" 
              alt="Teacher" 
              className="w-full h-[90%] object-contain" 
            />
          </div>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 shrink-0">
          
          {/* Explorer Progress List */}
          <div className="lg:col-span-2 bg-white border-4 border-black rounded-[2.5rem] p-6 neo-shadow flex flex-col gap-6">
            <div className="flex justify-between items-center px-2">
              <h4 className="font-black text-lg flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Kemajuan Penjelajah
              </h4>
              <button className="bg-white border-2 border-black px-4 py-1.5 rounded-xl text-xs font-black neo-shadow-sm flex items-center gap-2 hover:translate-y-[2px] transition-all">
                Lihat Semua <ChevronRight size={14} />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <ProgressItem 
                name="Budi Santoso" 
                progress={85} 
                coins={120} 
                color="bg-orange-400"
                img="11" 
              />
              <ProgressItem 
                name="Siti Aminah" 
                progress={60} 
                coins={85} 
                color="bg-[#ffe07f]"
                img="12" 
              />
              <ProgressItem 
                name="Andi Pratama" 
                progress={45} 
                coins={42} 
                color="bg-slate-300"
                img="13" 
              />
            </div>
          </div>

          {/* Canteen Shop Section */}
          <div className="bg-[#ffe07f] border-4 border-black rounded-[2.5rem] p-6 neo-shadow flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white border-2 border-black rounded-xl neo-shadow-sm">
                <ShoppingBag size={20} />
              </div>
              <h4 className="font-black text-xl">Kantin Sekolah</h4>
            </div>

            <p className="text-[10px] font-black uppercase text-black/60 tracking-wider">Tersedia untuk Penukaran Kelas 4B:</p>

            <div className="flex flex-col gap-3">
              <ShopItem icon="🥛" label="Kotak Susu" price={20} />
              <ShopItem icon="🥨" label="Camilan Sehat" price={15} />
              <ShopItem icon="📓" label="Buku Catatan Baru" price={50} />
            </div>

            <div className="mt-auto pt-6 border-t-2 border-black/10">
               <div className="bg-white/50 border-2 border-black border-dashed rounded-2xl p-4 flex justify-between items-center">
                  <p className="text-xs font-black uppercase">Total Koin Kelas:</p>
                  <div className="flex items-center gap-1">
                    <span className="font-black text-lg">1,450</span>
                    <Gem size={14} className="text-primary" fill="currentColor" />
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Hall of Achievement Section */}
        <div className="bg-[#ffdad7] border-4 border-black rounded-[2.5rem] p-8 neo-shadow flex items-center justify-between shrink-0 mb-6 relative overflow-hidden">
           <div className="relative z-10">
              <h4 className="font-black text-2xl mb-1 flex items-center gap-2">
                <Medal className="text-red-500" />
                Galeri Pencapaian
              </h4>
              <p className="text-xs font-bold text-black/60 uppercase">Siap mencetak dan memberikan sertifikat!</p>
           </div>
           
           <div className="flex gap-4 relative z-10">
              <button className="bg-white border-2 border-black px-6 py-2.5 rounded-xl font-black text-xs neo-shadow-sm flex items-center gap-2 hover:translate-y-[2px] transition-all">
                <ExternalLink size={14} /> Ekspor Nilai
              </button>
              <button className="bg-primary text-white border-2 border-black px-6 py-2.5 rounded-xl font-black text-xs neo-shadow-sm flex items-center gap-2 hover:translate-y-[2px] transition-all">
                <Printer size={14} /> Cetak Semua
              </button>
           </div>

           {/* Floating Plus Button fixed to section if needed, but in mockup it's bottom right of screen effectively */}
        </div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-10 right-10 w-16 h-16 bg-primary-container text-white rounded-full border-4 border-black neo-shadow flex items-center justify-center hover:scale-110 transition-all z-50">
        <Plus size={32} strokeWidth={4} />
      </button>
    </div>
  );
}

function ProgressItem({ name, progress, coins, color, img }: { name: string, progress: number, coins: number, color: string, img: string }) {
  return (
    <div className="bg-white border-4 border-black rounded-2xl p-3 flex items-center gap-4 hover:translate-x-2 transition-all cursor-pointer neo-shadow-sm group">
      <div className="w-12 h-12 rounded-xl bg-slate-50 border-2 border-black flex items-center justify-center shrink-0 neo-shadow-sm overflow-hidden">
        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${img}`} alt="avatar" />
      </div>
      <div className="flex-grow">
        <div className="flex justify-between items-center mb-2">
          <p className="font-black text-sm">{name}</p>
          <div className="flex items-center gap-3">
             <span className="text-[10px] font-black text-primary uppercase">{progress}% Selesai</span>
             <div className="flex items-center gap-1">
               <span className="font-black text-sm">{coins}</span>
               <p className="text-[8px] font-black text-slate-400 uppercase">Koin</p>
             </div>
          </div>
        </div>
        <div className="w-full h-3 bg-slate-100 border-2 border-black rounded-full overflow-hidden">
          <div className={`${color} h-full border-r-2 border-black`} style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

function ShopItem({ icon, label, price }: { icon: string, label: string, price: number }) {
  return (
    <div className="bg-white border-4 border-black rounded-2xl p-3 flex items-center gap-3 hover:scale-[1.02] transition-all neo-shadow-sm group">
      <div className="text-2xl">{icon}</div>
      <div className="flex-grow">
        <p className="font-black text-xs">{label}</p>
        <p className="text-[10px] font-bold text-slate-400">{price} Koin</p>
      </div>
      <button className="bg-primary text-white text-[10px] font-black px-3 py-1.5 rounded-lg border-2 border-black neo-shadow-xs hover:translate-y-[1px] transition-all uppercase">
        Tambah
      </button>
    </div>
  );
}
