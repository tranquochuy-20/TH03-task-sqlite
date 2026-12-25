import * as SQLite from 'expo-sqlite';

let db = null;

export const initDatabase = async () => {
  try {
    db = await SQLite.openDatabaseAsync('tasks.db');

    await db.execAsync(`
      PRAGMA journal_mode = WAL;

      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('KET NOI SQLITE THANH CONG');
    return db;
  } catch (error) {
    console.log('Loi khoi tao SQLite:', error);
    throw error;
  }
};

export const getTasks = async (keyword = '') => {
  if (!db) throw new Error('Database chưa được khởi tạo');

  return await db.getAllAsync(
    `SELECT * FROM tasks
     WHERE title LIKE ?
     ORDER BY id DESC`,
    [`%${keyword}%`]
  );
};

export const insertTask = async (title) => {
  if (!db) throw new Error('Database chưa được khởi tạo');

  return await db.runAsync(
    'INSERT INTO tasks (title) VALUES (?)',
    [title]
  );
};

export const updateTask = async (id, title, completed) => {
  if (!db) throw new Error('Database chưa được khởi tạo');

  return await db.runAsync(
    `UPDATE tasks
     SET title = ?, completed = ?
     WHERE id = ?`,
    [title, completed ? 1 : 0, id]
  );
};

export const deleteTask = async (id) => {
  if (!db) {
    throw new Error('Database chưa được khởi tạo');
  }

  return await db.runAsync(
    'DELETE FROM tasks WHERE id = ?',
    [Number(id)]
  );
};