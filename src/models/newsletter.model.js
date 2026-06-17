const findByEmail = async (db, email) => {
  const sql = 'SELECT * FROM newsletter WHERE email = ? LIMIT 1';
  const [rows] = await db.query(sql, [email]);
  return rows[0] || null;
};

const create = async (db, email) => {
  const sql = 'INSERT INTO newsletter (email) VALUES (?)';
  const [result] = await db.query(sql, [email]);
  return result.insertId;
};

const deleteByEmail = async (db, email) => {
  const sql = 'DELETE FROM newsletter WHERE email = ?';
  const [result] = await db.query(sql, [email]);
  return result.affectedRows;
};

const findMany = async (db) => {
  const sql = 'SELECT * FROM newsletter ORDER BY subscribed_at DESC';
  const [rows] = await db.query(sql);
  return rows;
};

module.exports = {
  findByEmail,
  create,
  deleteByEmail,
  findMany
};
