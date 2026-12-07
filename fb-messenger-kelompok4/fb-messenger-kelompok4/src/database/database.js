import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'messenger.db';

let dbPromise = null;

// ========================================
// MEMBUKA DATABASE + MEMBUAT TABEL
// ========================================
const openAndPrepare = async () => {
  try {
    console.log('🚀 INIT SQLITE DATABASE');

    const db = await SQLite.openDatabaseAsync(DATABASE_NAME);

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS chat (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nama TEXT NOT NULL,
        pesan TEXT NOT NULL,
        waktu TEXT NOT NULL,
        status TEXT NOT NULL
      );
    `);

    // Data awal (hanya jika tabel masih kosong)
    const row = await db.getFirstAsync('SELECT COUNT(*) AS total FROM chat');

    if (row.total === 0) {
      const seed = [
        ['Gudang Komputer Pekalongan', 'Anda: Maaf kak itu udah sama monitor', '12 Sep', 'offline'],
        ['Kelompok Presentasi', 'Besok kumpul jam 8 ya', '10 Des', 'online'],
        ['Dosen Pemrograman Mobile', 'Pesan dan telepon diamankan dengan enkripsi', '8 Des', 'offline'],
        ['Teman Kost', 'Jadi makan malam di luar?', '7 Des', 'online'],
        ['Ibu', 'Jangan lupa makan, Nak', '6 Des', 'online'],
      ];

      for (const s of seed) {
        await db.runAsync(
          'INSERT INTO chat (nama, pesan, waktu, status) VALUES (?, ?, ?, ?)',
          s
        );
      }
      console.log('🌱 Data awal dimasukkan');
    }

    console.log('✅ Database & tabel chat siap');
    return db;
  } catch (error) {
    dbPromise = null;
    console.log('❌ INIT DATABASE ERROR:', error);
    throw error;
  }
};

const getDB = () => {
  if (!dbPromise) {
    dbPromise = openAndPrepare();
  }
  return dbPromise;
};

export const initDatabase = getDB;

// ========================================
// READ
// ========================================
export const getChats = async () => {
  const db = await getDB();
  const data = await db.getAllAsync(
    'SELECT id, nama, pesan, waktu, status FROM chat ORDER BY id DESC'
  );
  console.log('📚 Jumlah data:', data.length);
  return data;
};

// ========================================
// CREATE
// ========================================
export const insertChat = async (nama, pesan, waktu, status) => {
  const db = await getDB();
  const result = await db.runAsync(
    'INSERT INTO chat (nama, pesan, waktu, status) VALUES (?, ?, ?, ?)',
    [nama.trim(), pesan.trim(), waktu.trim(), status]
  );
  console.log('✅ INSERT BERHASIL, ID:', result.lastInsertRowId);
  return result;
};

// ========================================
// UPDATE
// ========================================
export const updateChat = async (id, nama, pesan, waktu, status) => {
  const db = await getDB();
  const result = await db.runAsync(
    'UPDATE chat SET nama = ?, pesan = ?, waktu = ?, status = ? WHERE id = ?',
    [nama.trim(), pesan.trim(), waktu.trim(), status, id]
  );
  console.log('✅ UPDATE BERHASIL:', result.changes, 'data');
  return result;
};

// ========================================
// DELETE
// ========================================
export const deleteChat = async (id) => {
  const db = await getDB();
  const result = await db.runAsync('DELETE FROM chat WHERE id = ?', [id]);
  console.log('🗑 DELETE BERHASIL:', result.changes, 'data');
  return result;
};