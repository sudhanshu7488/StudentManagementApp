import SQLite from 'react-native-sqlite-storage';
SQLite.enablePromise(true);
let db;
export const initDB = async () => {
  if (!db) {
    db = await SQLite.openDatabase({
      name: 'StudentDB.db',
      location: 'default',
    });
    console.log('DB opened successfully');
    await createTable();
  }
  return db;
};
const createTable = async () => {
  if (!db) return;
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS details (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      enrollmentno INTEGER UNIQUE,
      firstname TEXT
    );
  `);
  console.log('Table created or already exists');
};
export const insertStudent = async (enrollmentno, firstname) => {
  const dbInstance = await initDB();
  await dbInstance.executeSql(
    'INSERT INTO details (enrollmentno, firstname) VALUES (?, ?);',
    [enrollmentno, firstname],
  );
  console.log('Student inserted');
};
export const getAllStudents = async () => {
  const dbInstance = await initDB();
  const [results] = await dbInstance.executeSql('SELECT * FROM details;');
  const items = [];
  for (let i = 0; i < results.rows.length; i++) {
    items.push(results.rows.item(i));
  }
  console.log('ID | Enrollment No | First Name');
  console.log('-------------------------------');
  items.forEach(({id, enrollmentno, firstname}) => {
    console.log(`${id}  | ${enrollmentno}        | ${firstname}`);
  });
  return items;
};
export const deleteStudentFromDB = async id => {
  const dbInstance = await initDB();
  await dbInstance.executeSql('DELETE FROM details WHERE id = ?;', [id]);
  console.log(`Student with ID ${id} deleted from DB`);
};
