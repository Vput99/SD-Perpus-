declare const google: any;

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
const SCOPES = 'https://www.googleapis.com/auth/drive.readonly https://www.googleapis.com/auth/spreadsheets.readonly';

let cachedToken: string | null = null;
let tokenExpiry: number = 0;

export interface Book {
  id: string;
  title: string;
  author: string;
  rating: number;
  color: string;
  description?: string;
  grade?: number;
  isNew?: boolean;
  isFeatured?: boolean;
}

export const getAccessToken = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Check cache
    if (cachedToken && Date.now() < tokenExpiry) {
      return resolve(cachedToken);
    }

    if (!CLIENT_ID) {
      return reject(new Error('Google Client ID is missing. Please set VITE_GOOGLE_CLIENT_ID in your environment.'));
    }

    try {
      const client = google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: SCOPES,
        callback: (response: any) => {
          if (response.access_token) {
            cachedToken = response.access_token;
            // Token usually expires in 3600 seconds, setting expiry to 50 mins from now to be safe
            tokenExpiry = Date.now() + 50 * 60 * 1000; 
            resolve(response.access_token);
          } else {
            reject(new Error('Failed to get access token: ' + (response.error || 'Unknown error')));
          }
        },
      });
      client.requestAccessToken();
    } catch (error) {
      reject(error);
    }
  });
};

export const fetchBooksFromSheet = async (spreadsheetId: string): Promise<Book[]> => {
  const token = await getAccessToken();
  const range = 'Sheet1!A2:H'; // Assuming Sheet1 and headers in row 1

  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`,
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Failed to fetch sheet data: ${error.error?.message || response.statusText}`);
  }

  const data = await response.json();
  const rows = data.values || [];

  return rows.map((row: any[], index: number) => ({
    id: `row-${index}`,
    title: row[0] || 'Unknown Title',
    author: row[1] || 'Unknown Author',
    rating: parseFloat(row[2]) || 0,
    color: row[3] || 'bg-slate-500',
    description: row[4] || '',
    grade: parseInt(row[5]) || 1,
    isNew: row[6] === 'TRUE' || row[6] === 'true',
    isFeatured: row[7] === 'TRUE' || row[7] === 'true',
  }));
};

export const listFoldersInDrive = async (folderName: string): Promise<any[]> => {
  const token = await getAccessToken();
  const query = `mimeType='application/vnd.google-apps.folder' and name='${folderName}' and trashed=false`;
  
  const response = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&fields=files(id,name)`,
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  if (!response.ok) {
    throw new Error('Gagal mencari folder di Drive');
  }

  const data = await response.json();
  return data.files || [];
};

export const listBooksInFolder = async (folderId: string): Promise<Book[]> => {
  const token = await getAccessToken();
  const query = `'${folderId}' in parents and trashed=false`;
  
  const response = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&fields=files(id,name,mimeType,description)`,
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  if (!response.ok) {
    throw new Error('Gagal mengambil daftar buku dari folder');
  }

  const data = await response.json();
  const files = data.files || [];

  return files.map((file: any) => ({
    id: file.id,
    title: file.name,
    author: 'Penulis Anonim', // Drive doesn't store author in metadata easily
    rating: 4.5, // Default rating for now
    color: 'bg-primary', // Default color
    description: file.description || '',
    grade: 1, // Default grade
    isNew: false,
    isFeatured: false,
  }));
};
