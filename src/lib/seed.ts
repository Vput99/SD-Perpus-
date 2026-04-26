import { supabase } from './supabase';

const TEST_USERS = [
  { id: '12345', password: 'password123', role: 'siswa', name: 'Budi Siswa', grade: 4 },
  { id: 'SISWA01', password: 'password123', role: 'siswa', name: 'Siti Siswa', grade: 1 },
  { id: 'GURU01', password: 'password123', role: 'guru_kantin', name: 'Ibu Guru Ani' },
  { id: 'ADMIN01', password: 'password123', role: 'admin', name: 'Pak Admin' },
  { id: 'WALI01', password: 'password123', role: 'umum', name: 'Orang Tua Budi' },
];

export async function seedDatabase() {
  const results = [];
  for (const user of TEST_USERS) {
    try {
      const email = `${user.id}@school.com`;
      
      // Attempt to sign up the user
      const { data, error } = await supabase.auth.signUp({
        email,
        password: user.password,
        options: {
          data: {
            display_name: user.name,
            role: user.role,
            nis: user.id,
            grade: (user as any).grade
          }
        }
      });

      if (error) throw error;

      results.push(`Sukses: ${user.name} (${user.id})`);
    } catch (error: any) {
      results.push(`Info ${user.id}: ${error.message}`);
    }
  }
  return results;
}
