/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  School, 
  HelpCircle, 
  Bell, 
  UserCircle, 
  Users, 
  UserSquare, 
  ShieldCheck,
  IdCard,
  Lock,
  Rocket,
  Headphones,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { supabase } from './lib/supabase';
import { User } from '@supabase/supabase-js';

type Role = 'siswa' | 'umum' | 'guru_kantin' | 'admin';

const ASSETS = {
  book: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBn6ndmXbEmxdGoG2fTUAVmdZvn9RGK1oQIFPh5wcEgsh5zD9v9BHnKqUO5xmEtOYNc6IIdGKit9yyNTQXK1MLk8wzqOpBvTD4IiFqPkE9dkR9Ny0dfIHWLv6SrDZey-fPJCW3Z88MrkQreV39ppFm7Cpq6XeMcxvEXYimVl-4ldlcrK6uSrfCsQEClcE0ubNZSfP6Llzur_HrTB8KzMIOBk3tmWieQvyGgJrUJCE5K2512BH-uPsCZpB1hsdfPSKZVRiK18-MfGk26',
  pencil: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAID4XpAFEHB3O8bLV-4e6lTJSKJUHPKNBgsBtY8JfSJBwKsd1EeUaeBmUdLiVHFc6y1EgMnGWQJAAuOOICCdARLaLOs1sbpcp6p7bEWYejeq2mJuojGTgF3LPLoty1RUVZLjQv3Tgzcn6HIJHlgW9R-thjkmWYbNTfE9tAnrgD8St76bF1JT0U0CYjAceAmruD-If9AOpSM-zx4fuNEKne76ebNZBWi9YlmFURzPe0wyM-DAukDv33TzTnleF0qRuVsnaM-nd_B5wT',
  owl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAayj_fjbXD9cE1mvtImDMfmKy_neVVS4z1Zx4Yx43QY9ZJHZSCGXAFLn1HRIhoVd1PyDCB0ndLCc4kJTIEC_-rmV21KiA8uQJEBtyrGBOGi7kfHYNk0hKdvXh83Hl3EvE9e9T2aAxgcg8gRLpK3ltZd35oYtwrCs7Os9WbLEKmh2-udJXCRdosNG6MBXeqPKTw6gQzKGcADBMXUSqPfl9Ifl3SR_NIrXTIJ0SueUuAzDvyqJxH50212NM4-Bn9Sb7xFGCl0qQ1Vp5f',
  star: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1R9pHrkfXMRgEksO2WnPob4IK9bJU2YZWKq-Wd3HT-waK4KOizwFQ3fjAu9mb7xRCLDeHwz8tYooAzGV7Sm_OpcwaiDhedjpyOV74r1h_GhkgC8kdKIxlrmIQJQPKdqP-3K0PCOBM3gHP4SwPGmXFNYhKkK9s_9DbxQKjmOXMzr0_J_5IRFJaWcpGg9rvcCiOTRbd6JQKAazALx-nuZSgY0pe81ALYVBkpSYGyycqLOnWCqoam1WtZGWP-VQQhqHVYrC-xUM7GIwV',
  mascot: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOaiVlNUtafMqDJH_KDO5rmOmbz4nk03cIl3xsUkqijOk8_W9hU5npRtk6gKW6BwNyG93E81SYHJgLGY73ZsBFsdzQU83LYMCnjrCmL80UCnayv3yFB3he4ZoSoQyzlFI_pN-qA6mlgSufFxfZuSOfLvBcu3f696NYyeRApdyh9JHt0FG1rdmBc1ZbxD97y2dJGkzg251ZwiMQiRrSeQQOsSDeZwWf0kNdgvk-4kls1AvPGAu3rRsscDWBKpS9lh2SAUiNU53Smv5o'
};

import { seedDatabase } from './lib/seed';
import AdminDashboard from './components/AdminDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import ParentDashboard from './components/ParentDashboard';
import StudentDashboard from './components/StudentDashboard';

export default function App() {
  const [role, setRole] = useState<Role>('siswa');
  const [idValue, setIdValue] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [showDemoOptions, setShowDemoOptions] = useState(false);

  const handleSeed = async () => {
    setSeeding(true);
    setError(null);
    try {
      const results = await seedDatabase();
      setSuccess(`Akun simulasi dibuat! Coba login atau gunakan Mode Demo.`);
    } catch (err: any) {
      setError(`Gagal seeding: ${err.message}`);
    } finally {
      setSeeding(false);
    }
  };

  const enterDemoMode = (demoRole: Role) => {
    // Fake user for demo
    const demoUsers: Record<Role, any> = {
      siswa: { email: 'siswa@demo.com', user_metadata: { display_name: 'Budi (Demo)', role: 'siswa', grade: 4 } },
      umum: { email: 'orangtua@demo.com', user_metadata: { display_name: 'Wali Murid (Demo)', role: 'umum' } },
      guru_kantin: { email: 'guru@demo.com', user_metadata: { display_name: 'Ibu Guru (Demo)', role: 'guru_kantin' } },
      admin: { email: 'admin@demo.com', user_metadata: { display_name: 'Admin (Demo)', role: 'admin' } },
    };
    
    setUser(demoUsers[demoRole]);
    setSuccess(`Masuk sebagai ${demoRole.toUpperCase()} (Mode Demo)`);
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!idValue || !password) {
      setError('Harap masukkan ID dan Kata Sandi');
      return;
    }

    try {
      // In this demo, we assume the user's email is idValue@school.com
      const email = idValue.includes('@') ? idValue : `${idValue}@school.com`;
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      setSuccess('Berhasil masuk! Selamat belajar.');
    } catch (err: any) {
      console.error(err);
      if (err.message === 'Email not confirmed') {
        setError('Login diblokir: Email belum dikonfirmasi. Karena ini NIS sekolah (fake email), silakan klik "MODE DEMO" di bawah untuk langsung masuk tanpa login.');
      } else if (err.message === 'Invalid login credentials') {
        setError('ID atau Kata Sandi salah. Pastikan Anda sudah klik "Buat Akun Simulasi" jika baru pertama kali.');
      } else {
        setError(err.message || 'Gagal masuk. Periksa kembali ID dan NIS Anda.');
      }
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSuccess('Anda telah keluar.');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  // Show Admin Dashboard if user is admin
  if (user && user.user_metadata?.role === 'admin') {
    return <AdminDashboard user={user} onLogout={handleLogout} />;
  }

  // Show Teacher Dashboard if user is guru_kantin
  if (user && user.user_metadata?.role === 'guru_kantin') {
    return <TeacherDashboard user={user} onLogout={handleLogout} />;
  }

  // Show Parent/Public Dashboard if user is umum
  if (user && user.user_metadata?.role === 'umum') {
    return <ParentDashboard user={user} onLogout={handleLogout} />;
  }

  // Show Student Dashboard if user is siswa
  if (user && user.user_metadata?.role === 'siswa') {
    return <StudentDashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden selection:bg-secondary-container selection:text-black">
      {/* Header */}
      <header className="bg-white border-b-4 border-black neo-shadow sticky top-0 z-50 px-4 md:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-container rounded-lg border-2 border-black flex items-center justify-center neo-shadow">
            <School className="text-white w-6 h-6" />
          </div>
          <h1 className="text-lg md:text-xl font-black text-primary italic uppercase tracking-tight">
            SD NEGERI TEMPUREJO 1 <span className="hidden sm:inline">KOTA KEDIRI</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <button className="p-2 hover:bg-secondary-container rounded-lg transition-colors border-2 border-transparent hover:border-black">
            <HelpCircle className="w-6 h-6" />
          </button>
          <button className="p-2 hover:bg-secondary-container rounded-lg transition-colors border-2 border-transparent hover:border-black">
            <Bell className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-6 relative">
        {/* Floating Assets */}
        <motion.img 
          initial={{ rotate: 12 }}
          animate={{ y: [0, -15, 0], rotate: [12, 15, 12] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          src={ASSETS.book} 
          className="absolute top-20 left-10 w-16 h-16 opacity-80 hidden lg:block" 
          alt="Book"
        />
        <motion.img 
          initial={{ rotate: -12 }}
          animate={{ y: [0, 15, 0], rotate: [-12, -15, -12] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          src={ASSETS.pencil} 
          className="absolute bottom-20 left-20 w-16 h-16 opacity-80 hidden lg:block" 
          alt="Pencil"
        />
        <motion.img 
          initial={{ rotate: 15 }}
          animate={{ x: [0, 10, 0], rotate: [15, 25, 15] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          src={ASSETS.owl} 
          className="absolute top-40 right-20 w-24 h-24 opacity-80 hidden lg:block" 
          alt="Owl"
        />
        <motion.img 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          src={ASSETS.star} 
          className="absolute bottom-40 right-20 w-14 h-14 opacity-80 hidden lg:block" 
          alt="Star"
        />

        <div className="relative w-full max-w-xl">
          {/* Mascot Info Box */}
          <div className="absolute -top-20 -right-4 md:-right-8 flex flex-col items-center z-20">
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white border-2 border-black p-3 rounded-2xl neo-shadow relative mb-2"
            >
              <p className="font-bold text-xs md:text-sm">
                {user ? `Halo, ${user.user_metadata?.display_name || user.email?.split('@')[0]}!` : 'Pilih Peranmu!'}
              </p>
              <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b-2 border-r-2 border-black rotate-45" />
            </motion.div>
            <motion.img 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              src={ASSETS.mascot} 
              className="w-24 h-24 md:w-32 md:h-32 drop-shadow-2xl" 
              alt="Mascot"
            />
          </div>

          {/* Card Container */}
          <AnimatePresence mode="wait">
            {!user ? (
              <motion.div 
                key="login-card"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                className="bg-white border-[6px] border-secondary-container rounded-[40px] p-6 md:p-10 neo-shadow-lg relative z-10"
              >
                <div className="text-center mb-10">
                  <h2 className="text-4xl md:text-6xl font-black text-primary mb-3 -rotate-1 tracking-tighter">
                    Ayo Masuk!
                  </h2>
                  <p className="text-slate-500 font-medium md:text-xl">
                    Pilih akunmu dan mulai berpetualang
                  </p>
                </div>

                {/* Role Selection */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                  <RoleButton 
                    active={role === 'siswa'} 
                    onClick={() => setRole('siswa')}
                    icon={<UserCircle className="w-10 h-10" />}
                    label="SISWA"
                    color="bg-[#dde1ff]"
                  />
                  <RoleButton 
                    active={role === 'umum'} 
                    onClick={() => setRole('umum')}
                    icon={<Users className="w-10 h-10" />}
                    label="UMUM/WALI"
                    color="bg-[#ffdad7]"
                  />
                  <RoleButton 
                    active={role === 'guru_kantin'} 
                    onClick={() => setRole('guru_kantin')}
                    icon={<UserSquare className="w-10 h-10" />}
                    label="GURU/KANTIN"
                    color="bg-[#ffe07f]"
                  />
                  <RoleButton 
                    active={role === 'admin'} 
                    onClick={() => setRole('admin')}
                    icon={<ShieldCheck className="w-10 h-10" />}
                    label="ADMIN"
                    color="bg-[#e5e2e3]"
                  />
                </div>

                {/* Feedback Messages */}
                {error && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 bg-red-50 border-2 border-red-500 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold">
                    <AlertCircle className="shrink-0" /> {error}
                  </motion.div>
                )}
                {success && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 bg-green-50 border-2 border-green-500 rounded-2xl flex items-center gap-3 text-green-600 text-sm font-bold">
                    <CheckCircle2 className="shrink-0" /> {success}
                  </motion.div>
                )}

                {/* Seed Button Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <div className="bg-blue-50 border-2 border-primary rounded-[2rem] p-5 neo-shadow-sm flex flex-col items-center text-center gap-3">
                    <div className="flex flex-col gap-0.5">
                      <p className="text-[10px] font-black text-primary uppercase tracking-widest">Setup Database</p>
                      <p className="text-[9px] font-bold text-slate-500">Buat akun NIS (12345, dll)</p>
                    </div>
                    <button 
                      type="button"
                      onClick={handleSeed}
                      disabled={seeding}
                      className="w-full bg-primary text-white py-2.5 rounded-xl border-2 border-black neo-shadow-xs font-black text-[10px] hover:translate-y-[1px] hover:shadow-none disabled:opacity-50 transition-all uppercase"
                    >
                      {seeding ? 'Syncing...' : 'Buat Akun NIS'}
                    </button>
                  </div>

                  <div className="bg-yellow-50 border-2 border-[#fed000] rounded-[2rem] p-5 neo-shadow-sm flex flex-col items-center text-center gap-3">
                    <div className="flex flex-col gap-0.5">
                      <p className="text-[10px] font-black text-[#8a7100] uppercase tracking-widest">Mode Demo</p>
                      <p className="text-[9px] font-bold text-slate-500">Masuk instan (Tanpa Login)</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 w-full">
                      <button 
                        type="button"
                        onClick={() => enterDemoMode('siswa')}
                        className="bg-[#fed000] text-black py-2 rounded-xl border-2 border-black neo-shadow-xs font-black text-[9px] hover:translate-y-[1px] hover:shadow-none transition-all uppercase"
                      >
                        SISWA
                      </button>
                      <button 
                        type="button"
                        onClick={() => enterDemoMode('admin')}
                        className="bg-black text-white py-2 rounded-xl border-2 border-slate-700 neo-shadow-xs font-black text-[9px] hover:translate-y-[1px] hover:shadow-none transition-all uppercase"
                      >
                        ADMIN
                      </button>
                    </div>
                  </div>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="font-black text-sm md:text-lg ml-2 uppercase tracking-wide">
                      ID Pengguna / NIS
                    </label>
                    <div className="relative">
                      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-primary">
                        <IdCard className="w-7 h-7" />
                      </div>
                      <input 
                        type="text" 
                        value={idValue}
                        onChange={(e) => setIdValue(e.target.value)}
                        placeholder="Masukkan ID atau NIS"
                        className="w-full pl-16 pr-4 py-5 rounded-3xl border-4 border-black focus:ring-4 focus:ring-primary/10 outline-none neo-shadow transition-all font-bold text-lg"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-black text-sm md:text-lg ml-2 uppercase tracking-wide">
                      Kata Sandi
                    </label>
                    <div className="relative">
                      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-primary">
                        <Lock className="w-7 h-7" />
                      </div>
                      <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-16 pr-4 py-5 rounded-3xl border-4 border-black focus:ring-4 focus:ring-primary/10 outline-none neo-shadow transition-all font-bold text-lg"
                      />
                    </div>
                    <div className="flex justify-end pr-3">
                      <button type="button" className="text-sm md:text-base font-black text-red-600 hover:scale-105 transition-transform hover:underline">
                        Lupa Kata Sandi?
                      </button>
                    </div>
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98, translateY: 6, boxShadow: '0px 0px 0px 0px rgba(0,0,0,1)' }}
                    type="submit"
                    className="w-full bg-secondary-container py-5 rounded-3xl border-4 border-black font-black text-2xl md:text-3xl neo-shadow flex items-center justify-center gap-4 transition-all hover:bg-[#fed000] active:shadow-none"
                  >
                    Masuk Sekarang
                    <Rocket className="w-8 h-8 md:w-10 md:h-10" />
                  </motion.button>

                  <div className="pt-8 border-t-2 border-slate-100">
                    <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Cara Mencoba (Data Uji):</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-slate-50 p-2 rounded-xl border-2 border-black/5 text-center">
                        <p className="text-[10px] font-black text-primary">SISWA</p>
                        <p className="text-[10px] font-bold text-slate-400">ID: 12345</p>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-xl border-2 border-black/5 text-center">
                        <p className="text-[10px] font-black text-primary">ADMIN</p>
                        <p className="text-[10px] font-bold text-slate-400">ID: ADMIN01</p>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-xl border-2 border-black/5 text-center">
                        <p className="text-[10px] font-black text-primary">GURU</p>
                        <p className="text-[10px] font-bold text-slate-400">ID: GURU01</p>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-xl border-2 border-black/5 text-center">
                        <p className="text-[10px] font-black text-primary">UMUM</p>
                        <p className="text-[10px] font-bold text-slate-400">ID: WALI01</p>
                      </div>
                    </div>
                    <p className="text-center text-[10px] font-black text-red-500 mt-4 uppercase">Semua Kata Sandi: password123</p>
                    <p className="text-center text-[8px] font-bold text-slate-300 mt-1 uppercase italic">Pastikan sudah klik "Buat Akun Simulasi" di atas.</p>
                  </div>
                </form>

                <div className="mt-12 pt-8 border-t-4 border-dashed border-slate-200 text-center">
                  <p className="text-slate-500 font-black mb-4 tracking-tighter">Butuh bantuan?</p>
                  <motion.button 
                    whileHover={{ scale: 1.1, rotate: -2 }}
                    className="inline-flex items-center gap-2 bg-[#dde1ff] px-8 py-3 rounded-full border-2 border-black font-black text-sm neo-shadow transition-all hover:bg-secondary-container"
                  >
                    <Headphones className="w-5 h-5" />
                    TANYA PETUGAS
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="welcome-card"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white border-[6px] border-primary-container rounded-[40px] p-10 neo-shadow-lg text-center z-10"
              >
                <motion.div 
                  initial={{ rotate: -10 }}
                  animate={{ rotate: 10 }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                  className="w-24 h-24 bg-secondary-container rounded-full border-4 border-black flex items-center justify-center mx-auto mb-6 neo-shadow"
                >
                  <Rocket className="w-12 h-12" />
                </motion.div>
                <h2 className="text-4xl font-black text-primary mb-2">Selamat Datang!</h2>
                <p className="text-xl font-bold text-slate-500 mb-8">
                  {user.user_metadata?.display_name || user.email}
                </p>
                <div className="space-y-4">
                  <button className="w-full bg-primary-container text-white py-4 rounded-2xl border-4 border-black font-black text-xl neo-shadow hover:bg-primary transition-all">
                    Buka Dashboard
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="w-full bg-red-100 text-red-600 py-4 rounded-2xl border-4 border-black font-black text-xl neo-shadow hover:bg-red-200 transition-all"
                  >
                    Keluar Akun
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Dots */}
          <div className="flex justify-center gap-5 mt-10">
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="w-4 h-4 rounded-full bg-primary border-2 border-black" />
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2, delay: 0.3 }} className="w-4 h-4 rounded-full bg-secondary-container border-2 border-black" />
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2, delay: 0.6 }} className="w-4 h-4 rounded-full bg-red-600 border-2 border-black" />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-8 text-center bg-white border-t-4 border-black/5 flex flex-col items-center gap-4">
        <p className="text-slate-400 font-black text-xs md:text-sm uppercase tracking-[0.2em]">
          © 2024 SD NEGERI TEMPUREJO 1 <span className="mx-2">•</span> LITERASI DIGITAL ANAK BANGSA
        </p>
        {!user && (
          <button 
            onClick={handleSeed}
            disabled={seeding}
            className="text-[10px] font-bold text-slate-300 hover:text-primary transition-colors cursor-pointer"
          >
            {seeding ? 'Menyiapkan Data...' : 'Klik di sini untuk menyiapkan Database (Testing Only)'}
          </button>
        )}
      </footer>
    </div>
  );
}

function RoleButton({ active, onClick, icon, label, color }: { 
  active: boolean, 
  onClick: () => void, 
  icon: React.ReactNode, 
  label: string,
  color: string
}) {
  return (
    <motion.button 
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center p-4 md:p-5 rounded-[2rem] border-4 transition-all relative
        ${active ? `${color} border-black neo-shadow -translate-y-2 ring-4 ring-black/5` : 'bg-slate-50 border-transparent text-slate-400 grayscale hover:grayscale-0 hover:border-black/20'}
      `}
    >
      {active && (
        <motion.div layoutId="active-dot" className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 border-2 border-black rounded-full" />
      )}
      <div className={`mb-3 transition-transform ${active ? 'scale-110' : 'scale-100'}`}>{icon}</div>
      <span className="text-[10px] md:text-xs font-black tracking-tight leading-none text-center">{label}</span>
    </motion.button>
  );
}
