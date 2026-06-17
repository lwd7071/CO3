const find = async (db) => {
  const sql = 'SELECT * FROM about WHERE id = 1 LIMIT 1';
  const [rows] = await db.query(sql);
  return rows[0] || null;
};

const update = async (db, aboutData) => {
  const fields = [];
  const params = [];

  Object.keys(aboutData).forEach(key => {
    if (aboutData[key] !== undefined) {
      fields.push(`${key} = ?`);
      params.push(aboutData[key]);
    }
  });

  if (fields.length === 0) return 0;

  const sql = `UPDATE about SET ${fields.join(', ')} WHERE id = 1`;
  const [result] = await db.query(sql, params);
  return result.affectedRows;
};

module.exports = {
  find,
  update
};
