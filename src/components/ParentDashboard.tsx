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
  ChevronRight,
  Book,
  Star,
  Plus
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

const CategoryPill = ({ label, active, color }: { label: string, active?: boolean, color?: string }) => (
  <button className={`px-5 py-2 rounded-full border-2 border-black font-black text-xs neo-shadow-xs transition-all hover:translate-y-[1px] hover:shadow-none whitespace-nowrap ${
    active ? 'bg-secondary-container' : color || 'bg-white'
  }`}>
    {label}
  </button>
);

const BookCard = ({ title, author, tag, color, img }: { title: string, author: string, tag: string, color: string, img: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white border-4 border-black rounded-3xl overflow-hidden neo-shadow flex flex-col group cursor-pointer"
  >
    <div className={`h-48 ${color} border-b-2 border-black relative flex items-center justify-center p-4`}>
       <div className="absolute top-2 right-2 bg-secondary-container p-1 rounded-full border-2 border-black">
          <Star size={12} fill="currentColor" />
       </div>
       <div className="w-24 h-32 bg-white/20 backdrop-blur-sm border-2 border-black/10 rounded-lg flex items-center justify-center neo-shadow-sm">
          <Book size={40} className="text-white/40" />
       </div>
       <div className="absolute bottom-0 left-0 right-0 p-2 text-center bg-black/5 backdrop-blur-xs">
          <p className="text-[8px] font-black text-white uppercase truncate px-2">{img}</p>
       </div>
    </div>
    <div className="p-4 flex-grow flex flex-col">
       <h6 className="font-black text-sm mb-1 line-clamp-1">{title}</h6>
       <p className="text-[10px] font-bold text-slate-400 mb-4 tracking-tighter">By {author}</p>
       
       <div className="mt-auto flex justify-between items-center">
          <span className="text-[10px] font-black text-primary uppercase tracking-tight">{tag}</span>
          <button className="bg-primary-container p-1.5 rounded-lg border-2 border-black neo-shadow-xs text-white group-hover:bg-primary transition-colors">
            <BookOpen size={14} />
          </button>
       </div>
    </div>
  </motion.div>
);

export default function ParentDashboard({ user, onLogout }: { user: any, onLogout: () => void }) {
  const displayName = user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'Orang Tua';

  return (
    <div className="flex h-screen bg-[#f0f0f0] overflow-hidden p-4 md:p-6 gap-6">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col bg-white border-4 border-black rounded-[2rem] neo-shadow overflow-hidden shrink-0 hidden lg:flex">
        <div className="p-6 border-b-2 border-slate-100">
           <div className="bg-slate-50 border-2 border-black rounded-2xl p-4 neo-shadow-sm mb-4">
              <p className="text-sm font-black text-primary">Hi, {displayName}!</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase italic">Penjelajah Level 12</p>
           </div>
        </div>

        <div className="p-6 flex-grow flex flex-col gap-2">
          <nav className="flex flex-col gap-2">
            <SidebarItem icon={<BookOpen size={20} />} label="Perpustakaan" active />
            <SidebarItem icon={<CheckSquare size={20} />} label="Tugas Saya" />
            <SidebarItem icon={<Gem size={20} />} label="Toko Koin" />
            <SidebarItem icon={<Compass size={20} />} label="Misi" />
            <SidebarItem icon={<Trophy size={20} />} label="Galeri Prestasi" />
            <SidebarItem icon={<Settings size={20} />} label="Pengaturan" />
          </nav>
        </div>

        <div className="p-6 border-t-2 border-slate-100 flex flex-col gap-4">
          <button className="w-full bg-primary text-white py-3 rounded-xl border-2 border-black neo-shadow-sm font-black text-sm">
            Tukar Koin
          </button>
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
        {/* Header Navigation */}
        <header className="flex items-center justify-between bg-white border-4 border-black rounded-3xl px-6 py-2 neo-shadow shrink-0">
          <h2 className="text-xl font-black text-primary italic">SDN Tempurejo 1</h2>
          
          <nav className="hidden md:flex items-center gap-8">
            <button className="text-xs font-black text-primary border-b-2 border-primary">Perpustakaan</button>
            <button className="text-xs font-black text-slate-400 hover:text-primary">Misi</button>
            <button className="text-xs font-black text-slate-400 hover:text-primary">Galeri Prestasi</button>
          </nav>

          <div className="flex items-center gap-3">
             <button className="p-2 border-2 border-transparent hover:border-black rounded-lg transition-all"><Bell size={20} /></button>
             <button className="p-2 border-2 border-transparent hover:border-black rounded-lg transition-all"><Medal size={20} /></button>
             <div className="w-10 h-10 bg-slate-900 border-2 border-black rounded-full overflow-hidden neo-shadow-xs">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Felix`} alt="user" />
             </div>
          </div>
        </header>

        {/* Hero Section */}
        <div className="bg-secondary-container border-4 border-black rounded-[2.5rem] p-8 neo-shadow relative h-32 flex items-center overflow-hidden shrink-0">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-2xl border-2 border-black flex items-center justify-center neo-shadow-sm">
                 <Gem size={24} className="text-secondary-container" fill="currentColor" />
              </div>
              <div>
                 <h3 className="text-2xl font-black tracking-tight">Portal Orang Tua</h3>
                 <p className="text-xs font-bold text-black/40 uppercase">Pantau kemajuan anak Anda</p>
              </div>
           </div>
        </div>

        {/* Explore Categories */}
        <section className="shrink-0">
           <div className="flex justify-between items-center mb-4 px-2">
              <h4 className="font-black text-sm uppercase tracking-widest">Jelajahi Kategori</h4>
              <button className="text-xs font-bold text-primary hover:underline">Lihat Semua</button>
           </div>
           
           <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              <CategoryPill label="Petualangan" active />
              <CategoryPill label="Sains" color="bg-blue-100" />
              <CategoryPill label="Komik" color="bg-yellow-100" />
              <CategoryPill label="Sejarah" color="bg-red-500 text-white" />
              <CategoryPill label="Biografi" color="bg-slate-100" />
              <CategoryPill label="Matematika Seru" color="bg-cyan-100" />
           </div>
        </section>

        {/* Popular Right Now Grid */}
        <section className="flex flex-col gap-4">
           <h4 className="font-black text-sm uppercase tracking-widest px-2">Populer Saat Ini</h4>
           
           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              <BookCard 
                title="Galactic Adventures" 
                author="Prof. Starlight" 
                tag="Rilis Baru" 
                color="bg-[#001355]" 
                img="GALACTIC_COVER.PNG"
              />
              <BookCard 
                title="The Robot Gardener" 
                author="Sarah Willow" 
                tag="Pembaca Tingkat 2" 
                color="bg-[#004d40]" 
                img="BOT_GARDEN.JPG"
              />
              <BookCard 
                title="Math is Magic!" 
                author="Dr. Polygon" 
                tag="Pilihan Editor" 
                color="bg-[#ad031a]" 
                img="MATH_MAGIC.SVG"
              />
              <BookCard 
                title="Under the Oak Tree" 
                author="Forest Friends" 
                tag="Sains" 
                color="bg-[#1b1b1c]" 
                img="NATURE_SKETCH.SVG"
              />
           </div>
        </section>

        {/* Weekly Reading Goal */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 shrink-0">
           <div className="md:col-span-2 bg-white border-4 border-black rounded-[2.5rem] p-8 neo-shadow relative group">
              <div className="flex justify-between items-center mb-6">
                 <h4 className="font-black text-lg">Target Membaca Mingguan</h4>
                 <div className="bg-secondary-container border-2 border-black px-3 py-1 rounded-full text-[10px] font-black">4/5 Buku</div>
              </div>
              
              <div className="w-full bg-slate-100 h-6 border-2 border-black rounded-full overflow-hidden mb-2 relative">
                 <div className="bg-secondary-container h-full w-[80%] border-r-2 border-black" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] font-black uppercase text-black/40">Hampir sampai!</span>
                 </div>
              </div>
           </div>

           <div className="bg-primary-container border-4 border-black rounded-[2.5rem] p-8 neo-shadow flex items-center justify-between text-white relative overflow-hidden group">
              <div className="relative z-10 flex flex-col items-center flex-grow">
                 <div className="bg-white p-3 rounded-2xl border-2 border-black neo-shadow-sm -rotate-6 mb-2 text-primary">
                    <Medal size={24} />
                 </div>
                 <p className="font-black text-xs uppercase tracking-tighter">Lencana Kutu Buku</p>
              </div>
              
              <button className="absolute bottom-4 right-4 bg-red-500 p-2 rounded-full border-2 border-black neo-shadow-xs hover:scale-110 transition-transform">
                 <Plus size={20} strokeWidth={3} />
              </button>
              
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 -rotate-45 translate-x-12 -translate-y-12" />
           </div>
        </section>
      </main>
    </div>
  );
}
