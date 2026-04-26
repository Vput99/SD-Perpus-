import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
  MessageCircle,
  RefreshCw,
  Database,
  X,
  ChevronRight
} from 'lucide-react';
import { fetchBooksFromSheet, listFoldersInDrive, listBooksInFolder, Book } from '../services/googleDriveService';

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
    Kelas {grade}
  </button>
);

const StoryCard = ({ title, author, rating, color, img, isNew, isFeatured }: { title: string, author: string, rating: number, color: string, img: string, isNew?: boolean, isFeatured?: boolean }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white border-4 border-black rounded-3xl overflow-hidden neo-shadow flex flex-col group cursor-pointer"
  >
    <div className={`h-48 ${color} border-b-2 border-black relative flex items-center justify-center p-4`}>
       {isNew && <div className="absolute top-2 right-2 bg-red-500 text-white text-[8px] px-2 py-1 rounded-full border-2 border-black font-black uppercase">BARU</div>}
       {isFeatured && <div className="absolute top-2 left-2 bg-secondary-container text-black text-[8px] px-2 py-1 rounded-full border-2 border-black font-black uppercase tracking-widest">UNGGULAN</div>}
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
       <p className="text-[10px] font-bold text-slate-400 mb-4">Oleh {author}</p>
       
       <div className="mt-auto flex justify-between items-center">
          <div className="flex items-center gap-1 text-[10px] font-black text-primary uppercase">
             <span className="text-secondary-container">★</span> {rating.toFixed(1)}
          </div>
          <button className="bg-primary text-white text-[10px] font-black px-4 py-1.5 rounded-lg border-2 border-black neo-shadow-xs hover:translate-y-[1px] transition-all">
            BACA
          </button>
       </div>
    </div>
  </motion.div>
);

export default function StudentDashboard({ user, onLogout }: { user: any, onLogout: () => void }) {
  const [activeGrade, setActiveGrade] = useState<number>(user?.user_metadata?.grade || 1);
  const [books, setBooks] = useState<Book[]>([
    { id: '1', title: 'The Dino Quest', author: 'Professor Rex', rating: 4.8, color: 'bg-[#2d4d29]', isNew: true },
    { id: '2', title: 'Galaxy Whiskers', author: 'Luna Starlight', rating: 5.0, color: 'bg-[#001355]', isFeatured: true },
    { id: '3', title: 'Blue Deep Magic', author: 'Captain Bubbles', rating: 4.5, color: 'bg-[#004d40]' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [sheetId, setSheetId] = useState(localStorage.getItem('google_folder_id') || '');
  const [availableSheets, setAvailableSheets] = useState<{id: string, name: string}[]>([]);

  const displayName = user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'Siswa';

  const handleSync = async () => {
    if (!sheetId) {
      setShowConfig(true);
      try {
        const folders = await listFoldersInDrive('perpustakaan digital');
        setAvailableSheets(folders);
      } catch (err) {
        console.error(err);
      }
      return;
    }

    setIsLoading(true);
    try {
      const liveBooks = await listBooksInFolder(sheetId);
      setBooks(liveBooks);
      localStorage.setItem('google_folder_id', sheetId);
    } catch (error: any) {
      alert(`Gagal sinkronasi: ${error.message}`);
      setShowConfig(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (sheetId) {
      handleSync();
    }
  }, []);

  return (
    <div className="flex h-screen bg-[#f0f0f0] overflow-hidden p-4 md:p-6 gap-6 relative">
      {/* Configuration Modal */}
      <AnimatePresence>
        {showConfig && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white border-4 border-black rounded-[2.5rem] p-8 max-w-md w-full neo-shadow relative"
            >
              <button 
                onClick={() => setShowConfig(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-black"
              >
                <X size={24} />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary p-3 rounded-2xl border-2 border-black text-white neo-shadow-xs">
                  <Database size={24} />
                </div>
                <div>
                  <h4 className="font-black text-xl">Integrasi Drive</h4>
                  <p className="text-xs font-bold text-slate-400">Pilih folder "perpustakaan digital" kamu</p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Folder ID</label>
                  <input 
                    type="text" 
                    value={sheetId}
                    onChange={(e) => setSheetId(e.target.value)}
                    placeholder="Masukkan ID Folder..."
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl py-3 px-4 font-bold focus:border-black outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Folder "perpustakaan digital":</label>
                  <div className="max-h-32 overflow-y-auto border-2 border-slate-100 rounded-xl bg-slate-50 p-2 flex flex-col gap-1">
                    {availableSheets.length > 0 ? (
                      availableSheets.map(s => (
                        <button 
                          key={s.id}
                          onClick={() => setSheetId(s.id)}
                          className={`text-left px-3 py-2 rounded-lg text-xs font-bold transition-all ${sheetId === s.id ? 'bg-primary text-white' : 'hover:bg-slate-100 text-slate-600'}`}
                        >
                          {s.name}
                        </button>
                      ))
                    ) : (
                      <p className="text-[10px] text-slate-400 text-center py-4 italic">Belum ada file ditemukan</p>
                    )}
                  </div>
                </div>

                <button 
                  onClick={handleSync}
                  className="w-full bg-primary text-white py-4 rounded-2xl border-2 border-black font-black text-sm neo-shadow-sm hover:translate-y-[2px] hover:shadow-none transition-all mt-4"
                >
                  Hubungkan & Sinkronkan
                </button>
              </div>

              <div className="mt-8 pt-6 border-t-2 border-dashed border-slate-100">
                <p className="text-[8px] font-black italic text-slate-400 text-center">
                  Sistem akan membaca semua file di dalam folder tersebut sebagai koleksi buku.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Sidebar */}
      <aside className="w-64 flex flex-col bg-white border-4 border-black rounded-[2rem] neo-shadow shrink-0 hidden lg:flex">
        <div className="p-6 border-b-2 border-slate-100 flex flex-col items-center">
          <div className="w-16 h-16 bg-slate-100 border-2 border-black rounded-full mb-3 flex items-center justify-center neo-shadow-sm overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
          </div>
          <p className="font-black text-primary text-sm mb-0.5">Hai, {displayName}!</p>
          <p className="text-[10px] font-bold text-slate-400 italic">Penjelajah Level 12</p>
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

        <div className="p-6 border-t-2 border-slate-100 flex flex-col gap-3">
          <button className="w-full bg-[#fbd000] text-black py-3 rounded-xl border-2 border-black neo-shadow-sm font-black text-sm">
            Tukar Koin
          </button>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-transparent text-red-500 font-bold text-sm hover:bg-red-50"
          >
            <LogOut size={20} />
            Keluar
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
              placeholder="Apa yang ingin kamu baca hari ini?" 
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
             <h3 className="text-lg font-black mb-1 uppercase">Siap untuk Berpetualang?</h3>
             <p className="text-xs font-bold text-white/70 mb-4 leading-relaxed max-w-sm">
                Kamu sudah membaca 4 buku minggu ini. Selesaikan 2 lagi untuk mendapatkan lencana "Kutu Buku"!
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
                <p className="text-xs font-black uppercase opacity-60">Koin Keberuntungan</p>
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
                    Cerita Wajib Baca
                 </h4>
                 <div className="flex items-center gap-4">
                    <button 
                      onClick={handleSync}
                      disabled={isLoading}
                      className={`text-[10px] font-black flex items-center gap-2 px-3 py-1.5 rounded-full border-2 border-black neo-shadow-xs transition-all ${isLoading ? 'bg-slate-100 text-slate-400' : 'bg-white text-primary hover:translate-y-[1px] hover:shadow-none'}`}
                    >
                      <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
                      SINKRON DRIVE
                    </button>
                    <button className="text-xs font-black text-primary hover:underline">Lihat Semua Cerita →</button>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {books.filter(b => b.grade === undefined || b.grade === activeGrade).length > 0 ? (
                    books
                      .filter(b => b.grade === undefined || b.grade === activeGrade)
                      .map(book => (
                        <StoryCard 
                          key={book.id}
                          title={book.title}
                          author={book.author}
                          rating={book.rating}
                          color={book.color}
                          img={book.id}
                          isNew={book.isNew}
                          isFeatured={book.isFeatured}
                        />
                      ))
                 ) : (
                    <div className="col-span-full py-20 bg-white border-4 border-black border-dashed rounded-[2.5rem] flex flex-col items-center justify-center text-slate-400">
                       <BookOpen size={48} className="mb-4 opacity-20" />
                       <p className="font-black text-sm uppercase tracking-widest">Belum ada buku untuk Kelas {activeGrade}</p>
                       <p className="text-xs font-bold italic">Tambahkan buku di Google Drive kamu!</p>
                    </div>
                 )}
              </div>
           </div>

           <div className="flex flex-col gap-6">
              {/* Admin Tasks */}
              <div className="bg-[#ffe07f] border-4 border-black rounded-[2.5rem] p-6 neo-shadow flex flex-col gap-4">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="bg-primary p-2 rounded-xl border-2 border-black text-white neo-shadow-sm">
                       <CheckSquare size={20} />
                    </div>
                    <h5 className="font-black text-lg">Tugas Admin</h5>
                 </div>

                 <div className="flex flex-col gap-3">
                    <div className="bg-white border-2 border-black rounded-2xl p-4 flex items-center justify-between group cursor-pointer hover:translate-x-1 transition-all">
                       <div className="flex items-center gap-3">
                          <div className="bg-red-50 p-2 rounded-lg border-2 border-black/10 text-red-500">
                             <Medal size={20} />
                          </div>
                          <div>
                             <p className="font-black text-sm">Kuis Mingguan #4</p>
                             <p className="text-[8px] font-black uppercase text-slate-400">BERAKHIR DALAM 2 HARI</p>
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
                             <p className="font-black text-sm">Ringkasan Cerita</p>
                             <p className="text-[8px] font-black uppercase text-secondary-container">DAPATKAN +50 KOIN</p>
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
                    <h5 className="font-black text-lg">Misi Saat Ini</h5>
                 </div>

                 <div className="bg-slate-50 border-2 border-black border-dashed rounded-2xl p-4 text-center">
                    <p className="font-black text-sm mb-1 uppercase tracking-tighter">Pejuang Akhir Pekan</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase italic">Baca 100 halaman sebelum hari Minggu</p>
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
